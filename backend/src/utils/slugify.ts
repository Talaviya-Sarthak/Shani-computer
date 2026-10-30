export function createSlug(text: string): string {
  if (!text) return `item-${Date.now()}`;
  
  const base = text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // remove special non-word characters
    .replace(/[\s_-]+/g, '-') // collapse whitespace and underscores to -
    .replace(/^-+|-+$/g, ''); // trim leading/trailing dashes

  return base ? `${base}-${Math.random().toString(36).substring(2, 6)}` : `slug-${Date.now()}`;
}

