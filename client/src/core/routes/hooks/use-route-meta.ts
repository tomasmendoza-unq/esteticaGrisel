import { useMemo } from 'react';
import { useMatches, type UIMatch } from 'react-router';
import type { RouteHandle } from '../types/route.types';
import { resolveBreadcrumbs, resolvePageTitle } from '../utils/resolve-matches';

export function useRouteMeta<TRole extends string = string>(defaultTitle = 'Estética Grisel') {
  const matches = useMatches() as UIMatch<unknown, RouteHandle<TRole> | undefined>[];

  return useMemo(() => {
    const breadcrumbs = resolveBreadcrumbs(matches);
    const pageTitle = resolvePageTitle(matches, defaultTitle);
    const activeHandle = matches[matches.length - 1]?.handle;

    return {
      breadcrumbs,
      pageTitle,
      activeHandle,
    };
  }, [matches, defaultTitle]);
}
