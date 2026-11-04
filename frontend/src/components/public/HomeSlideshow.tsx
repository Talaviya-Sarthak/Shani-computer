import React, { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { api } from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';

interface HomeSlide {
  id: string;
  titleEn?: string;
  titleGu?: string;
  subtitleEn?: string;
  subtitleGu?: string;
  imageUrl: string;
  linkUrl?: string;
  linkTextEn?: string;
  linkTextGu?: string;
}

export const HomeSlideshow: React.FC = () => {
  const { language } = useLanguage();
  const [slides, setSlides] = useState<HomeSlide[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const res = await api.get('/website/home-slides');
        if (res.data.success) setSlides(res.data.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchSlides();
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  if (loading) return null;
  if (slides.length === 0) return null;

  const current = slides[currentSlide];

  const title = language === 'gu' ? current.titleGu || current.titleEn : current.titleEn || current.titleGu;
  const subtitle = language === 'gu' ? current.subtitleGu || current.subtitleEn : current.subtitleEn || current.subtitleGu;
  const linkText = language === 'gu' ? current.linkTextGu || current.linkTextEn : current.linkTextEn || current.linkTextGu;

  return (
    <div className="relative aspect-[16/7] min-h-56 w-full overflow-hidden rounded-2xl bg-slate-900 shadow-lg sm:min-h-72">
      <img src={current.imageUrl} alt={title || 'Shani Computer'} className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-8">
        {title && <h2 className="mb-2 max-w-2xl text-xl font-black sm:text-3xl">{title}</h2>}
        {subtitle && <p className="mb-4 max-w-2xl text-sm text-slate-200 sm:text-base">{subtitle}</p>}
        {current.linkUrl && (
          <a href={current.linkUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors">
            <span>{linkText || (language === 'gu' ? 'વધુ જાણો' : 'Learn More')}</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        )}
      </div>
      {slides.length > 1 && (
        <div className="absolute bottom-4 right-4 flex space-x-2">
          {slides.map((_, idx) => (
            <button key={idx} onClick={() => setCurrentSlide(idx)}
              className={`w-2 h-2 rounded-full transition-colors ${idx === currentSlide ? 'bg-white' : 'bg-white/50'}`} />
          ))}
        </div>
      )}
    </div>
  );
};