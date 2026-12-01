import type { PathParams } from '../types/route.types';

export function buildPath<TPath extends string>(
  template: TPath,
  ...args: keyof PathParams<TPath> extends never ? [] : [params: PathParams<TPath>]
): string {
  const params = args[0] as Record<string, string | number> | undefined;
  if (!params) return template;

  return template.replace(/:([a-zA-Z0-9_]+)/g, (_, key: string) => {
    const value = params[key];
    if (value === undefined || value === null) {
      throw new Error(`Missing route parameter ":${key}" for template "${template}"`);
    }
    return encodeURIComponent(String(value));
  });
}
