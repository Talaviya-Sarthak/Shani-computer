import { useCallback, useRef } from 'react';

const TRANSLIT_URL =
  'https://inputtools.google.com/request?text={TEXT}&itc=gu-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8';

export function useGujaratiTranslit() {
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const transliterate = useCallback(
    (text: string, onResult: (gujarati: string) => void) => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      if (!text.trim()) return;

      debounceRef.current = setTimeout(async () => {
        try {
          // Split into words and transliterate each word
          const words = text.trim().split(/\s+/);
          const results: string[] = [];

          for (const word of words) {
            const url = TRANSLIT_URL.replace('{TEXT}', encodeURIComponent(word));
            const res = await fetch(url);
            const data = await res.json();
            // Response: ["SUCCESS", [[ word, [transliterated, ...] ]]]
            if (data[0] === 'SUCCESS' && data[1]?.[0]?.[1]?.[0]) {
              results.push(data[1][0][1][0]);
            } else {
              results.push(word);
            }
          }

          onResult(results.join(' '));
        } catch {
          // silently fail — admin can type manually
        }
      }, 1000);
    },
    []
  );

  return { transliterate };
}
