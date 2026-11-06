import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { getAssetUrl } from '../../utils/assetUrl';

interface HomeSlide {
  id: string;
  imageUrl: string;
}

export const HomeSlideshow: React.FC = () => {
  const [slides, setSlides] = useState<HomeSlide[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch only image URLs
  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const res = await api.get('/website/home-slides');
        if (res.data.success) {
          // Keep only id and imageUrl for simplicity
          const data = res.data.data
            .filter((s: { id?: string; imageUrl?: string }) => Boolean(s.id && s.imageUrl))
            .map((s: { id: string; imageUrl: string }) => ({ id: s.id, imageUrl: s.imageUrl }));
          setSlides(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSlides();
  }, []);

  // Auto‑slide one by one every 5 seconds
  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  if (loading) return null;
  if (slides.length === 0) return null;

  const current = slides[currentSlide] || slides[0];

  return (
    <div className="relative aspect-[16/7] min-h-56 w-full overflow-hidden rounded-2xl bg-slate-900 shadow-lg sm:min-h-72">
      {slides.map((slide, index) => (
        <img
          key={slide.id}
          src={getAssetUrl(slide.imageUrl)}
          alt=""
          aria-hidden={index !== currentSlide}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  );
};