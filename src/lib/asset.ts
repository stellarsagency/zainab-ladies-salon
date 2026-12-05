/**
 * Resolve a file in /public against Vite's configured base.
 * Local dev/preview uses `/`, GitHub Pages uses `/<repo-name>/`.
 */
export function asset(path: string) {
  const clean = path.replace(/^\/+/, '')
  return `${import.meta.env.BASE_URL}${clean}`
}
