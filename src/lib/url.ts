/**
 * Validates that a dynamic external URL uses an explicit http: or https: scheme.
 * Prevents javascript:, data:, or malformed URLs from entering anchor hrefs.
 */
export function isSafeHttpUrl(url: string | null | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}
