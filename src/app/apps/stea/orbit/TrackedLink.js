'use client';

import { trackClick } from '@/lib/analytics';

// GA events go through the site's consent-gated gtag (src/app/layout.js); nothing else is sent.
export function trackOrbit(item_name, link_url) {
  trackClick({ item_name, component_name: 'orbit_credit', location: 'orbit', ...(link_url ? { link_url } : {}) });
}

export default function TrackedLink({ href, event, children, ...rest }) {
  return <a href={href} onClick={() => trackOrbit(event, href.split('?')[0])} {...rest}>{children}</a>;
}
