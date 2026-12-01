export { useRouteMeta } from './hooks/use-route-meta';
export type {
  BreadcrumbItem,
  CustomIndexRouteData,
  CustomNonIndexRouteData,
  PathParams,
  RouteData,
  RouteHandle,
} from './types/route.types';
export { buildPath } from './utils/build-path';
export { defineRoutes } from './utils/define-routes';
export { resolveBreadcrumbs, resolvePageTitle } from './utils/resolve-matches';
