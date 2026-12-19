/**
 * Orbit API: Ledger Events
 * POST /api/orbit/events - Create a ledger event
 * GET /api/orbit/events - Query ledger events
 */

import { NextResponse } from 'next/server';
import { addLedgerEvent, getUserEvents, getOrg, updateConsentState, getLatestEvent } from '@/lib/orbit/db-admin';
import { EVENT_SCHEMA, validateEvent, generateEventId } from '@/lib/orbit/eventTypes';
import { signEvent, hashEvent } from '@/lib/orbit/signatures';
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

    // Never sign caller-supplied chain fields, untyped objects or nested metadata in v1.
    const required = Object.hasOwn(EVENT_SCHEMA, body.eventType) && EVENT_SCHEMA[body.eventType].required;
    const fields = required && ['eventType', ...required, ...(body.eventType === 'DATA_SHARED' ? ['purpose'] : [])];
    const validToken = value => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,120}$/.test(value);
    if (!fields || Object.keys(body).some(k => !fields.includes(k)) ||
        !Object.entries(body).every(([key, value]) => key === 'scopes'
          ? Array.isArray(value) && value.length && value.length <= 32 && value.every(validToken)
          : validToken(value)) ||
        (body.eventType === 'CONSENT_GRANTED' && body.consentStatus !== 'GRANTED') ||
        (body.eventType === 'CONSENT_REVOKED' && body.consentStatus !== 'REVOKED')) {
      return NextResponse.json({ error: 'Invalid declaration fields' }, { status: 400 });
    }

    // Validate event
    const validation = validateEvent(body);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    // Ensure orgId matches authenticated org
    if (body.orgId !== org.orgId) {
      return NextResponse.json(
        { error: 'orgId in body must match authenticated org' },
        { status: 403 }
      );
    }

    // Generate event ID and add metadata
    const event = {
      ...body,
      eventId: body.eventId || generateEventId(),
      signingKeyId: org.signingKeyId,
    };

    // Sign the event
    event.signature = signEvent(event, org.signingSecret);

    const previous = await getLatestEvent(body.userId, org.orgId);
    if (previous?.eventHash) event.previousEventHash = previous.eventHash;
    event.blockIndex = (previous?.blockIndex || 0) + 1;
    event.eventHash = hashEvent(event);
    const docId = await addLedgerEvent(event);
    try {
      if (body.eventType === 'CONSENT_GRANTED' || body.eventType === 'CONSENT_REVOKED') {
        await updateConsentState(body.userId, body.orgId, body.consentScope, body.consentStatus);
      }
      const { checkEventPolicies } = await import('@/lib/orbit/policyEngine');
      await checkEventPolicies(event);
    } catch (error) {
      console.error('Orbit post-write check failed', error?.code || error?.name);
      return NextResponse.json({ error: 'Event saved, checks incomplete. Review before retrying.',
        eventId: event.eventId, checks: 'incomplete' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      event: {
        id: docId,
        eventId: event.eventId,
        eventType: event.eventType,
      },
    });
  } catch (error) {
    console.error('Error creating event:', error);
    return NextResponse.json(
      { error: 'Failed to create event' },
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
    const userId = searchParams.get('userId');
    const orgId = searchParams.get('orgId');
    const eventType = searchParams.get('eventType');

    if (!userId) {
      return NextResponse.json({ error: 'userId is required' }, { status: 400 });
    }

    if (!canReadUserRecords(session, userId)) {
      return NextResponse.json({ error: 'Not permitted to read this user' }, { status: 403 });
    }

    const events = await getUserEvents(userId, { orgId, eventType });
    return NextResponse.json({ events });
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}

