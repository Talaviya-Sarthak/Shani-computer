const configuredApiUrl = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

export const getAssetUrl = (value?: string | null): string => {
  if (!value) return '';
  if (/^(https?:|data:|blob:)/i.test(value)) return value;

  const path = value.startsWith('/') ? value : `/${value}`;
  if (!configuredApiUrl) return path;

  const apiOrigin = configuredApiUrl.replace(/\/api\/?$/, '');
  return `${apiOrigin}${path}`;
};
