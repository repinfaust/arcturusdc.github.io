/**
 * Orbit owner check (D-SITE-046)
 * The evidence routes and the whole v1 sandbox are owner-only (D-SITE-126). A signed-in session alone is not enough:
 * verifySession accepts any account that can sign in to STEa.
 */

export const ORBIT_OWNER_EMAIL = 'repinfaust@gmail.com';

export function isOrbitOwner(session) {
  if (!session?.authenticated || !session.user) return false;
  const email = typeof session.user.email === 'string' ? session.user.email.trim().toLowerCase() : '';
  return session.user.emailVerified === true && email === ORBIT_OWNER_EMAIL;
}

/** The whole 403 body for anyone else on the sandbox API (D-SITE-126). Says nothing about why. */
export const OWNER_ONLY = { error: 'Not available' };

/** The sandbox's one fictional demo subject. */
export const SANDBOX_USER_ID = 'user_12345';

// Sandbox organisations cannot target private records, including in an owner session.
export function canWriteUserRecords(session, org, userId) {
  return typeof userId === 'string' && !!userId && isOrbitOwner(session) &&
    (!org?.isSandbox || userId === SANDBOX_USER_ID);
}
