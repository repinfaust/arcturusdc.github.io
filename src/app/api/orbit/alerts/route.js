/**
 * Orbit API: Alerts
 * GET /api/orbit/alerts - Get alerts for a user
 */

import { NextResponse } from 'next/server';
import { getUserAlerts } from '@/lib/orbit/db-admin';
import { verifySession } from '@/lib/orbit/auth';
import { isOrbitOwner, OWNER_ONLY } from '@/lib/orbit/owner';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    // Verify session
    const session = await verifySession(request);
    if (!isOrbitOwner(session)) return NextResponse.json(OWNER_ONLY, { status: 403 });

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'userId is required' }, { status: 400 });
    }

    const alerts = await getUserAlerts(userId);
    return NextResponse.json({ alerts });
  } catch (error) {
    console.error('Error fetching alerts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch alerts' },
      { status: 500 }
    );
  }
}

