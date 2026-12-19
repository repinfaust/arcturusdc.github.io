/**
 * Orbit API: simulated verifier
 * POST /api/orbit/verify/external - Orbit re-checks its own HMAC signature with its own secret.
 * No external party is involved (D-SITE-102).
 */

import { eventSecret } from '@/lib/orbit/orgKeys';
import { NextResponse } from 'next/server';
import { getOrg } from '@/lib/orbit/db-admin';
import { verifyEventSignature, hashEvent } from '@/lib/orbit/signatures';
import { verifySession } from '@/lib/orbit/auth';
import crypto from 'crypto';
import { SIMULATED_VERIFIER_LABEL } from '@/lib/orbit/claims';

export async function POST(request) {
  try {
    // Verify session
    const session = await verifySession(request);
    if (!session.authenticated) {
      return NextResponse.json(
        { error: session.error || 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { event } = body;

    if (!event) {
      return NextResponse.json(
        { error: 'event is required' },
        { status: 400 }
      );
    }

    if (!event.orgId) {
      return NextResponse.json(
        { error: 'orgId is required in event' },
        { status: 400 }
      );
    }

    // Get organization to retrieve signing secret
    const org = await getOrg(event.orgId);
    if (!org) {
      return NextResponse.json(
        { error: 'Organization not found' },
        { status: 404 }
      );
    }

    const verifierName = SIMULATED_VERIFIER_LABEL;
    const verifiedAt = new Date().toISOString();

    // Verify event signature
    const signatureValid = verifyEventSignature(event, eventSecret(org, event));

    // Verify hash chain (if applicable)
    let eventHashValid = null;
    if (event.previousEventHash && event.eventHash) {
      const computedHash = hashEvent(event);
      eventHashValid = computedHash === event.eventHash;
    }

    // Overall verification result
    const verified = signatureValid && eventHashValid !== false;

    const responseData = {
      eventId: event.eventId,
      verifiedAt,
      signatureValid,
      eventHashValid,
      verifierName,
    };
    const responseHash = crypto.createHash('sha256')
      .update(JSON.stringify(responseData))
      .digest('hex');

    return NextResponse.json({
      success: true,
      simulated: true,
      external: false,
      verified,
      linksChecked: false,
      verifierName,
      verifiedAt,
      signatureValid,
      eventHashValid,
      responseHash,
      metadata: {
        eventId: event.eventId,
        orgId: event.orgId,
        eventType: event.eventType,
      },
    });
  } catch (error) {
    console.error('Error in simulated verification:', error);
    return NextResponse.json(
      { error: 'Simulated verification failed' },
      { status: 500 }
    );
  }
}

