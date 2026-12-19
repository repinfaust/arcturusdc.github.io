/**
 * Orbit API: Snapshot Management
 * POST /api/orbit/snapshots - Create or update a snapshot
 * GET /api/orbit/snapshots - Get snapshot by pointer or latest for user/org
 */

import { randomUUID } from 'crypto';
import { NextResponse } from 'next/server';
import { createSnapshot, getSnapshot, getLatestSnapshot, addLedgerEvent, getOrg } from '@/lib/orbit/db-admin';
import { hashSnapshot, signEvent } from '@/lib/orbit/signatures';
import { generateEventId } from '@/lib/orbit/eventTypes';
import { verifySession } from '@/lib/orbit/auth';
import { canReadUserRecords, canWriteUserRecords } from '@/lib/orbit/owner';
import { authenticateOrg } from '@/lib/orbit/orgAuth';

export const dynamic = 'force-dynamic';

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
    const { userId, scopes } = body;
    if (org.isSandbox && body.data !== undefined) {
      return NextResponse.json({ error: 'Sandbox profiles use fixed fictional data only' }, { status: 400 });
    }
    const data = org.isSandbox ? { name: 'Example User', creditScore: 712 } : body.data;
    if (!Array.isArray(scopes) || !scopes.length || scopes.length > 32 ||
        !scopes.every(value => typeof value === 'string' && /^[a-z0-9_]{1,64}$/.test(value))) {
      return NextResponse.json({ error: 'Invalid snapshot scopes' }, { status: 400 });
    }

    if (!userId || !data || !scopes) {
      return NextResponse.json(
        { error: 'userId, data, and scopes are required' },
        { status: 400 }
      );
    }

    // Get latest snapshot to determine version
    const latest = await getLatestSnapshot(userId, org.orgId);
    const version = latest ? latest.version + 1 : 1;
    const snapshotId = `${org.orgId}_v${version}_${randomUUID()}`;

    // Compute hash
    const snapshotHash = hashSnapshot(data);

    // Create snapshot
    const snapshotData = {
      snapshotId,
      userId,
      orgId: org.orgId,
      version,
      snapshotHash,
      data,
      createdBy: org.orgId,
    };

    const docId = await createSnapshot(snapshotData);

    // Create ledger event
    const eventType = version === 1 ? 'PROFILE_REGISTERED' : 'PROFILE_UPDATED';
    const event = {
      eventId: generateEventId(),
      eventType,
      userId,
      orgId: org.orgId,
      snapshotPointer: snapshotId,
      snapshotHash,
      hashAlgorithm: 'SHA-256',
      scopes: Array.isArray(scopes) ? scopes : [scopes],
      signingKeyId: org.signingKeyId,
    };

    event.signature = signEvent(event, org.signingSecret);
    await addLedgerEvent(event);

    return NextResponse.json({
      success: true,
      snapshot: {
        id: docId,
        snapshotId,
        version,
        snapshotHash,
      },
    });
  } catch (error) {
    console.error('Error creating snapshot:', error);
    return NextResponse.json(
      { error: 'Failed to create snapshot' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    // Verify session
    const session = await verifySession(request);
    if (!session.authenticated) {
      return NextResponse.json(
        { error: session.error || 'Authentication required' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const snapshotPointer = searchParams.get('snapshotPointer');
    const userId = searchParams.get('userId');
    const orgId = searchParams.get('orgId');

    if (snapshotPointer) {
      const snapshot = await getSnapshot(snapshotPointer);
      // Not found and not permitted look the same, so a pointer can't be probed (D-SITE-050).
      if (!snapshot || !canReadUserRecords(session, snapshot.userId)) {
        return NextResponse.json({ error: 'Snapshot not found' }, { status: 404 });
      }
      return NextResponse.json({ snapshot });
    }

    if (userId && orgId) {
      if (!canReadUserRecords(session, userId)) {
        return NextResponse.json({ error: 'Not permitted to read this user' }, { status: 403 });
      }
      const snapshot = await getLatestSnapshot(userId, orgId);
      if (!snapshot) {
        return NextResponse.json({ error: 'Snapshot not found' }, { status: 404 });
      }
      return NextResponse.json({ snapshot });
    }

    return NextResponse.json(
      { error: 'Either snapshotPointer or (userId and orgId) required' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error fetching snapshot:', error);
    return NextResponse.json(
      { error: 'Failed to fetch snapshot' },
      { status: 500 }
    );
  }
}

