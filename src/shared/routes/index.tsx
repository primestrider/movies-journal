import type { RouteObject } from "react-router"

import { UtilsPagePath } from "../models"

/**
 * Shared routes. The pages render inside `AppLayout` (header, nav, footer); the 404 page stays
 * outside it so a wrong URL shows a bare page.
 */
const utilRoutes: RouteObject[] = [
  {
    lazy: async () => ({ Component: (await import("@/shared/layouts/AppLayout")).default }),
    children: [
      {
        path: UtilsPagePath.LANDING_PAGE,
        lazy: async () => ({ Component: (await import("@/shared/views/LandingPageView")).default }),
      },
      {
        path: UtilsPagePath.DISCOVER,
        lazy: async () => ({ Component: (await import("@/shared/views/DiscoverView")).default }),
      },
      {
        path: UtilsPagePath.JOURNAL,
        lazy: async () => ({ Component: (await import("@/shared/views/JournalView")).default }),
      },
    ],
  },
  {
    path: UtilsPagePath.PAGE_NOT_FOUND,
    lazy: async () => ({ Component: (await import("@/shared/views/PageNotFound")).default }),
  },
]

export default utilRoutes
