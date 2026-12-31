/**
 * Resolve static asset paths safely across local dev and GitHub Pages subpaths.
 */
export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}
