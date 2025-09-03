/**
 * canParse
 *
 * @param url url
 * @param baseUrl baseUrl
 * @returns boolean
 */
export const canParse = (url: string | URL, baseUrl?: string | undefined): boolean | null => {
  let isParse: boolean | null = null;
  if ('canParse' in URL && typeof URL.canParse === 'function') {
    isParse = URL.canParse(url, baseUrl);
  }
  if (isParse === false) {
    console.warn('URL cannot be parsed!');
  }
  if (isParse === null) {
    console.warn('URL.canParse not supported!');
  }

  return isParse;
};
