import type { NonIndexRouteObject, IndexRouteObject } from 'react-router';

export interface RouteHandle<TRole extends string = string> {
  breadcrumb?: string;
  pageTitle?: string;
  hideBreadcrumb?: boolean;
  allowedRoles?: TRole[];
  icon?: string;
}

export interface CustomIndexRouteData<TRole extends string = string>
  extends Omit<IndexRouteObject, 'handle' | 'children'> {
  index: true;
  handle?: RouteHandle<TRole>;
  children?: never;
}

export interface CustomNonIndexRouteData<TRole extends string = string>
  extends Omit<NonIndexRouteObject, 'handle' | 'children'> {
  index?: false;
  handle?: RouteHandle<TRole>;
  children?: RouteData<TRole>[];
}

export type RouteData<TRole extends string = string> =
  | CustomIndexRouteData<TRole>
  | CustomNonIndexRouteData<TRole>;

export interface BreadcrumbItem {
  path: string;
  label: string;
}

type ExtractParamNames<TPath extends string> =
  TPath extends `${string}:${infer TParam}/${infer TRest}`
    ? TParam | ExtractParamNames<`/${TRest}`>
    : TPath extends `${string}:${infer TParam}`
      ? TParam
      : never;

export type PathParams<TPath extends string> = [ExtractParamNames<TPath>] extends [never]
  ? Record<string, never>
  : Record<ExtractParamNames<TPath>, string | number>;
