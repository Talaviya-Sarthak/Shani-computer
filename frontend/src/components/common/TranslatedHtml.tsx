import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { Loader2 } from 'lucide-react';

interface TranslatedHtmlProps {
  html: string;
  className?: string;
}

// In-memory client cache to avoid repeated requests during navigation
const clientCache = new Map<string, string>();

export const TranslatedHtml: React.FC<TranslatedHtmlProps> = ({ html, className = '' }) => {
  const { language } = useLanguage();
  const [content, setContent] = useState<string>(html || '');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!html) {
      setContent('');
      return;
    }

    // Gujarati -> direct display without any network overhead
    if (language === 'gu') {
      setContent(html);
      setLoading(false);
      return;
    }

    // English -> translate from Gujarati
    const cacheKey = `gu:en:${html}`;
    if (clientCache.has(cacheKey)) {
      setContent(clientCache.get(cacheKey)!);
      setLoading(false);
      return;
    }

    let isMounted = true;
    setLoading(true);

    api
      .post('/translate', {
        text: html,
        from: 'gu',
        to: 'en',
      })
      .then((res) => {
        if (isMounted) {
          const translated = res.data?.data?.translated || html;
          clientCache.set(cacheKey, translated);
          setContent(translated);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.warn('[TranslatedHtml] Translation error, falling back to original:', err);
        if (isMounted) {
          setContent(html);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [html, language]);

  return (
    <div className="relative">
      {loading && (
        <div className="flex items-center gap-2 text-xs text-brand-600 mb-2 py-1 px-2 bg-brand-50 rounded w-fit">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>Translating content to English...</span>
        </div>
      )}
      <div
        className={`prose max-w-none text-gray-800 break-words ${className}`}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
};

