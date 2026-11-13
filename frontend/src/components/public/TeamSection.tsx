import React, { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';

interface TeamMember {
  id: string;
  nameEn: string;
  nameGu: string;
  positionEn: string;
  positionGu: string;
  bioEn?: string;
  bioGu?: string;
  imageUrl?: string;
  phone?: string;
  email?: string;
}

export const TeamSection: React.FC = () => {
  const { language } = useLanguage();
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await api.get('/website/team-members');
        if (res.data.success) setMembers(res.data.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchMembers();
  }, []);

  if (loading) return null;
  if (members.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {members.map((member) => (
        <article key={member.id} className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
          <div className="aspect-[4/3] w-full bg-slate-100">
            {member.imageUrl ? (
              <img src={member.imageUrl} alt={language === 'gu' ? member.nameGu : member.nameEn} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 text-4xl font-black text-blue-400">
                {(language === 'gu' ? member.nameGu : member.nameEn).charAt(0)}
              </div>
            )}
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-bold text-slate-900">{language === 'gu' ? member.nameGu : member.nameEn}</h3>
            <p className="mt-1 text-sm font-medium text-blue-600">{language === 'gu' ? member.positionGu : member.positionEn}</p>
            {(member.bioEn || member.bioGu) && (
              <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-600">
                {language === 'gu' ? member.bioGu || member.bioEn : member.bioEn || member.bioGu}
              </p>
            )}
            {(member.phone || member.email) && (
              <div className="mt-auto space-y-1 border-t border-slate-100 pt-4 text-xs text-slate-500">
                {member.phone && <p>{member.phone}</p>}
                {member.email && <p className="truncate">{member.email}</p>}
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
};