// Only these UI destinations may survive the sign-in round trip.
export const DASHBOARD_PATH = '/apps/stea/dialled-mtb/dashboard';
export const DASHBOARD_HEADER = 'x-stea-dialled-dashboard';

export function dashboardTab(tab) {
  return ['engagement', 'riders', 'journeys'].includes(tab) ? tab : 'exec';
}

export function dashboardPath(tab) {
  const safeTab = dashboardTab(tab);
  return safeTab === 'exec' ? DASHBOARD_PATH : DASHBOARD_PATH + '?tab=' + safeTab;
}
