/**
 * Orbit API: Verification Routing
 * POST /api/orbit/verification/request - Request a verification
 */

import { NextResponse } from 'next/server';
import { addLedgerEvent, getOrg } from '@/lib/orbit/db-admin';
import { signEvent } from '@/lib/orbit/signatures';
import { generateEventId } from '@/lib/orbit/eventTypes';
import { verifySession } from '@/lib/orbit/auth';
import { canWriteUserRecords } from '@/lib/orbit/owner';
import { authenticateOrg, activeKey } from '@/lib/orbit/orgAuth';

// Mock verifier (PoC)
async function mockVerifier(claimId, userId) {
  // Simulate verification delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Mock responses based on claim type
  const mockResults = {
    verified_address: 'approved',
    verified_kyc: 'approved',
    verified_identity: 'approved',
  };

  return mockResults[claimId] || 'pending';
}

export async function POST(request) {
  try {
    // Verify user session first
    const session = await verifySession(request, 'orbit');
    if (!session.authenticated) {
      return NextResponse.json(
        { error: session.error || 'Authentication required' },
        { status: session?.status || 401 }
      );
    }

    // Authenticate org
    const auth = await authenticateOrg(request, getOrg);
    if (!auth.authenticated) {
      return NextResponse.json({ error: auth.error }, { status: 401 });
    }

    const body = await request.json();
    const { org } = auth;
    if (!canWriteUserRecords(session, org, body.userId)) {
      return NextResponse.json({ error: 'User outside authorised scope' }, { status: 403 });
    }
    const { userId, claimId, requiredScope, purpose } = body;

    if (typeof claimId !== 'string' || !/^[a-z0-9_]{1,64}$/.test(claimId) ||
        (purpose !== undefined && (typeof purpose !== 'string' || !/^[a-z0-9_]{1,64}$/.test(purpose)))) {
      return NextResponse.json(
        { error: 'userId and claimId are required' },
        { status: 400 }
      );
    }

    // Resolve verifier (PoC: hardcoded to experian for most claims)
    const verifierOrgId = 'experian'; // In production, lookup from verification_routes config
    const verifierOrg = await getOrg(verifierOrgId);
    if (!verifierOrg || !activeKey(verifierOrg)) {
      return NextResponse.json(
        { error: `Demo verifier unavailable. Check its credentials.` },
        { status: 404 }
      );
    }

    // Create VERIFICATION_REQUESTED event
    const requestEvent = {
      eventId: generateEventId(),
      eventType: 'VERIFICATION_REQUESTED',
      userId,
      orgId: org.orgId,
      recipientOrgId: verifierOrgId,
      verificationClaim: claimId,
      purpose: purpose || 'general',
      signingKeyId: org.signingKeyId,
    };

    requestEvent.signature = signEvent(requestEvent, org.signingSecret);
    
    // Get previous event for hash chain
    {
      const { getLatestEvent } = await import('@/lib/orbit/db-admin');
      const { hashEvent } = await import('@/lib/orbit/signatures');
      const previousEvent = await getLatestEvent(userId, org.orgId);
      if (previousEvent && previousEvent.eventHash) {
        requestEvent.previousEventHash = previousEvent.eventHash;
        requestEvent.blockIndex = (previousEvent.blockIndex || 0) + 1;
      } else {
        requestEvent.blockIndex = 1;
      }
      const computedHash = hashEvent(requestEvent);
      if (computedHash) {
        requestEvent.eventHash = computedHash;
      }
    }
    
    await addLedgerEvent(requestEvent);

    // Call verifier (mock for PoC)
    const verificationResult = await mockVerifier(claimId, userId);

    // Create VERIFICATION_RESPONDED event
    const responseEvent = {
      eventId: generateEventId(),
      eventType: 'VERIFICATION_RESPONDED',
      userId,
      orgId: verifierOrgId,
      recipientOrgId: org.orgId,
      verificationClaim: claimId,
      verificationResult,
      signingKeyId: verifierOrg.signingKeyId,
    };

    responseEvent.signature = signEvent(responseEvent, verifierOrg.signingSecret);
    
    // Get previous event for hash chain
    {
      const { getLatestEvent } = await import('@/lib/orbit/db-admin');
      const { hashEvent } = await import('@/lib/orbit/signatures');
      const previousEvent = await getLatestEvent(userId, verifierOrgId);
      if (previousEvent && previousEvent.eventHash) {
        responseEvent.previousEventHash = previousEvent.eventHash;
        responseEvent.blockIndex = (previousEvent.blockIndex || 0) + 1;
      } else {
        responseEvent.blockIndex = 1;
      }
      const computedHash = hashEvent(responseEvent);
      if (computedHash) {
        responseEvent.eventHash = computedHash;
      }
    }
    
    await addLedgerEvent(responseEvent);

    return NextResponse.json({
      success: true,
      result: verificationResult,
      requestEventId: requestEvent.eventId,
      responseEventId: responseEvent.eventId,
    });
  } catch (error) {
    console.error('Error processing verification:', error);
    return NextResponse.json(
      { error: 'Failed to process verification' },
      { status: 500 }
    );
  }
}

