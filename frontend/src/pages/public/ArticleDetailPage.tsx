import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { User, Calendar, Eye, ArrowLeft, Share2 } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { api } from '../../services/api';
import { Article } from '../../types';
import { FallbackNotice } from '../../components/common/FallbackNotice';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t, getField } = useLanguage();

  const [article, setArticle] = useState<Article | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/articles/${slug}`);
        if (res.data.success) {
          setArticle(res.data.data.article);
          setRelatedArticles(res.data.data.relatedArticles || []);
        }
      } catch (err) {
        console.error('Error fetching article:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [slug]);

  if (loading) {
    return <div className="max-w-4xl mx-auto px-4 py-16 text-center text-slate-500">{t('common.search')}...</div>;
  }

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">{t('common.no_records')}</h2>
        <Link to="/articles" className="text-blue-600 font-bold inline-flex items-center space-x-1">
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'gu' ? 'પરત જાઓ' : 'Back to Articles'}</span>
        </Link>
      </div>
    );
  }

  const hasTargetLangContent =
    language === 'gu'
      ? !!article.contentGu && article.contentGu.trim() !== ''
      : !!article.contentEn && article.contentEn.trim() !== '';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link
        to="/articles"
        className="inline-flex items-center space-x-1.5 text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{language === 'gu' ? 'તમામ લેખો' : 'All Articles'}</span>
      </Link>

      <article className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-md space-y-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center space-x-1 font-semibold text-slate-700">
              <User className="w-4 h-4 text-indigo-600" />
              <span>{article.authorName}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{new Date(article.publishedAt).toLocaleDateString('en-GB')}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>{article.viewCount} views</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
            {getField(article, 'title')}
          </h1>

          <p className="text-slate-600 text-base leading-relaxed italic border-l-4 border-indigo-500 pl-4 py-1 bg-indigo-50/30 rounded-r-xl">
            {getField(article, 'summary')}
          </p>
        </div>

        <FallbackNotice hasTargetLanguage={hasTargetLangContent} />

        <div className="pt-4 border-t border-slate-100 text-slate-800 text-base leading-relaxed whitespace-pre-line space-y-4">
          {getField(article, 'content')}
        </div>

        <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              `${getField(article, 'title')} - Read on Shani Computer: ${window.location.href}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>{language === 'gu' ? 'લેખ શેર કરો' : 'Share Article'}</span>
          </a>
        </div>
      </article>
    </div>
  );
};

