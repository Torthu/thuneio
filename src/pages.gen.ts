// deno-fmt-ignore-file
// biome-ignore-all format: generated types do not need formatting
// prettier-ignore
import type { PathsForPages } from 'waku/router';

// prettier-ignore
type Page =
| { path: '/404'; render: 'static' }
| { path: '/cv'; render: 'static' }
| { path: '/'; render: 'static' }
| { path: '/scribbles/age-verification'; render: 'static' }
| { path: '/scribbles/composable-react-components'; render: 'static' }
| { path: '/scribbles/designsystems'; render: 'static' }
| { path: '/scribbles/digital-uavhengighet-hva-med-appene'; render: 'static' }
| { path: '/scribbles/engineering-in-the-age-of-ai'; render: 'static' }
| { path: '/scribbles'; render: 'static' }
| { path: '/scribbles/jank-ops'; render: 'static' }
| { path: '/scribbles/the-great-tech-breakup'; render: 'static' }
| { path: '/scribbles/ui-libraries'; render: 'static' };

// prettier-ignore
type Layout =
| { path: '/' }
| { path: '/scribbles' };

// prettier-ignore
declare module 'waku/router' {
  interface RouteConfig {
    paths: PathsForPages<Page>;
  }
  interface CreatePagesConfig {
    pages: Page;
    layouts: Layout;
  }
}
