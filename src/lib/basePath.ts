export const BASE_PATH = "/play/path";

export function withBasePath(path: string): string {
  if (!path) return BASE_PATH;
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (clean.startsWith(BASE_PATH + "/") || clean === BASE_PATH) return clean;
  return `${BASE_PATH}${clean}`;
}
