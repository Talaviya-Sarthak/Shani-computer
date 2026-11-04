import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ExternalLink } from 'lucide-react';
import { api } from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';

interface Scholarship {
  id: string;
  titleEn: string;
  titleGu: string;
  providerEn: string;
  providerGu: string;
  descriptionEn: string;
  descriptionGu: string;
  amountEn?: string;
  amountGu?: string;
  deadlineDate?: string;
  applyUrl?: string;
  isFeatured: boolean;
}

export const ScholarshipSection: React.FC = () => {
  const { language } = useLanguage();
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScholarships = async () => {
      try {
        const res = await api.get('/website/scholarships?isFeatured=true&limit=4');
        if (res.data.success) setScholarships(res.data.data.items);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchScholarships();
  }, []);

  if (loading) return null;
  if (scholarships.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {scholarships.map((scholarship) => (
        <div key={scholarship.id} className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <div>
              {scholarship.isFeatured && <Star className="w-4 h-4 text-amber-500 mb-1" />}
              <h3 className="font-bold text-slate-900">{language === 'gu' ? scholarship.titleGu : scholarship.titleEn}</h3>
              <p className="text-sm text-slate-500">{language === 'gu' ? scholarship.providerGu : scholarship.providerEn}</p>
            </div>
            {scholarship.amountEn && (
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                {language === 'gu' ? scholarship.amountGu : scholarship.amountEn}
              </span>
            )}
          </div>
          <p className="text-sm text-slate-600 mb-4 line-clamp-2">
            {language === 'gu' ? scholarship.descriptionGu : scholarship.descriptionEn}
          </p>
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            {scholarship.deadlineDate && (
              <span className="text-xs text-slate-500">
                Deadline: {new Date(scholarship.deadlineDate).toLocaleDateString()}
              </span>
            )}
            <a href={scholarship.applyUrl || '#'} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 text-xs font-bold text-blue-600 hover:text-blue-800">
              <span>Apply Now</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};