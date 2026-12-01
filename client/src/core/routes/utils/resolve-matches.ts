import type { UIMatch } from 'react-router';
import type { BreadcrumbItem, RouteHandle } from '../types/route.types';

export function resolveBreadcrumbs(
  matches: UIMatch<unknown, RouteHandle | undefined>[]
): BreadcrumbItem[] {
  return matches
    .filter((match) => Boolean(match.handle?.breadcrumb) && !match.handle?.hideBreadcrumb)
    .map((match) => ({
      path: match.pathname,
      label: match.handle!.breadcrumb!,
    }));
}

export function resolvePageTitle(
  matches: UIMatch<unknown, RouteHandle | undefined>[],
  fallbackTitle = ''
): string {
  for (let i = matches.length - 1; i >= 0; i--) {
    const title = matches[i].handle?.pageTitle ?? matches[i].handle?.breadcrumb;
    if (title) return title;
  }
  return fallbackTitle;
}
