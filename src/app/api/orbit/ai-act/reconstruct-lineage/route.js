import { reconstructLineageFromLogs } from '@/lib/orbit/lineage';
import { NextResponse } from 'next/server';
import { verifySession } from '@/lib/orbit/auth';
import { getFirebaseAdmin } from '@/lib/firebaseAdmin';

const COLLECTIONS = {
  AI_ACT_LOGS: 'orbit_ai_act_logs',
  AI_ACT_LINEAGE: 'orbit_ai_act_lineage',
};

// Sanitize Firestore data to prevent circular structure errors
function sanitizeFirestoreData(data) {
  if (!data) return data;

  // Convert to plain object and handle timestamps
  const sanitized = JSON.parse(JSON.stringify(data, (key, value) => {
    // Convert Firestore timestamps to ISO strings
    if (value && typeof value === 'object') {
      if (value._seconds !== undefined && value._nanoseconds !== undefined) {
        return new Date(value._seconds * 1000).toISOString();
      }
      if (value.toDate && typeof value.toDate === 'function') {
        return value.toDate().toISOString();
      }
      if (value.toMillis && typeof value.toMillis === 'function') {
        return new Date(value.toMillis()).toISOString();
      }
    }
    return value;
  }));

  return sanitized;
}

export async function POST(request) {
  try {
    const session = await verifySession(request, 'ai-act');
    if (!session.authenticated) {
      return NextResponse.json(
        { error: session.error || 'Authentication required' },
        { status: session?.status || 401 }
      );
    }

    const { db, FieldValue } = getFirebaseAdmin();
    const logsRef = db.collection(COLLECTIONS.AI_ACT_LOGS);
    
    // Get all ingested logs for this user
    let logs;
    try {
      const logsSnapshot = await logsRef
        .where('uploadedBy', '==', session.user.uid)
        .orderBy('uploadedAt', 'desc')
        .get();

      logs = logsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...sanitizeFirestoreData(doc.data()),
      }));
    } catch (error) {
      // If orderBy fails (no index), fetch without ordering and sort in memory
      console.warn('OrderBy failed, sorting in memory:', error.message);
      const logsSnapshot = await logsRef
        .where('uploadedBy', '==', session.user.uid)
        .get();

      logs = logsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...sanitizeFirestoreData(doc.data()),
      }));
      
      // Sort by uploadedAt descending in memory
      logs.sort((a, b) => {
        const aTime = a.uploadedAt?.toMillis?.() || a.uploadedAt?._seconds * 1000 || new Date(a.uploadedAt || 0).getTime() || 0;
        const bTime = b.uploadedAt?.toMillis?.() || b.uploadedAt?._seconds * 1000 || new Date(b.uploadedAt || 0).getTime() || 0;
        return bTime - aTime;
      });
    }

    if (!logs.some(log => log.entries?.length)) {
      return NextResponse.json({ error: 'No evidence available. Upload synthetic logs first.' }, { status: 422 });
    }

    // Reconstruct lineage
    const lineage = reconstructLineageFromLogs(logs);

    // Store lineage
    const lineageRef = db.collection(COLLECTIONS.AI_ACT_LINEAGE);
    await lineageRef.add({
      userId: session.user.uid,
      lineage,
      createdAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({
      success: true,
      lineage,
    });
  } catch (error) {
    console.error('Error reconstructing lineage:', error);
    return NextResponse.json(
      { error: 'Failed to reconstruct lineage' },
      { status: 500 }
    );
  }
}

