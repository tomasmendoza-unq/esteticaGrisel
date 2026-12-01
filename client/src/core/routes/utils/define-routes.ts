import type { RouteData } from '../types/route.types';

export function defineRoutes<TRole extends string = string>(
  routes: RouteData<TRole>[]
): RouteData<TRole>[] {
  return routes;
}
