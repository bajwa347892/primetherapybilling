// The page the visitor first landed on, recorded as soon as the site's code starts in the browser.
// Imported by MotionProvider (loaded on every page), so it is recorded even when the landing page itself
// has no Reveal animations. Reveal uses it: the landing page's first screen is served already shown,
// pages opened afterwards through site links animate in as usual.
const landingPath = typeof window === "undefined" ? null : window.location.pathname;

// `pathname` is the route being drawn (from usePathname): during a link change the new page is drawn
// before the address bar updates, so the router's value is used rather than window.location.
export const isLandingPage = (pathname: string | null) => typeof window === "undefined" || pathname === landingPath;
