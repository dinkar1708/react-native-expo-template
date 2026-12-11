/** Only web pages can be opened. Other schemes (file:, javascript:) are rejected. */
export function isAllowedWebUrl(url: string | undefined): url is string {
  if (!url) return false;
  try {
    const { protocol } = new URL(url);
    return protocol === 'https:' || protocol === 'http:';
  } catch {
    return false;
  }
}
