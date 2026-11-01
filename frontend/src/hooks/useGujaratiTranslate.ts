import { useCallback, useRef } from 'react';

export function useGujaratiTranslate() {
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const translate = useCallback((text: string, onResult: (gujarati: string) => void) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!text.trim()) return;

    debounceRef.current = setTimeout(async () => {
      try {
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=gu&dt=t&q=${encodeURIComponent(text)}`;
        const res = await fetch(url);
        const data = await res.json();
        // Response: [ [ ["translated", "original"], ... ], ... ]
        const translated = data[0]?.map((chunk: any) => chunk[0]).join('') || '';
        if (translated) onResult(translated);
      } catch {
        // silently fail
      }
    }, 1000);
  }, []);

  return { translate };
}
