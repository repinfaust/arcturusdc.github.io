/**
 * The one source for app listings and counts (D-SITE-109). Membership comes from each app's
 * `status` in src/data/apps.json; `hidden: true` leaves an app out of every list and count without
 * deleting its record. DISPLAY_ORDER sets display order only (newest first); an app it doesn't name
 * is still listed, after the named ones, in apps.json order.
 */

export const DISPLAY_ORDER = [
  'rivet', 'sidestand', 'dialled-mtb', 'rehabpath', 'sprocket', 'unload', 'mandrake', 'toume', 'adhd-acclaim', 'benzel',
  'apex-state', 'assumezero', 'hol-yoga', 'syncfit', 'thereabouts', 'returno-companion',
];

function ordered(list) {
  const rank = (id) => {
    const i = DISPLAY_ORDER.indexOf(id);
    return i === -1 ? DISPLAY_ORDER.length : i;
  };
  return list.map((app, i) => [app, i]).sort(([a, i], [b, j]) => rank(a.id) - rank(b.id) || i - j).map(([app]) => app);
}

export function catalogueFrom(apps) {
  const visible = apps.filter((app) => !app.hidden);
  const live = ordered(visible.filter((app) => app.status === 'live'));
  const development = ordered(visible.filter((app) => app.status !== 'live'));
  return { live, development, total: live.length + development.length };
}
