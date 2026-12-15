import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe } from 'lucide-react';
import { basePath, hasEnglish, isNativeApp, langFromPath, toLangPath } from '../../i18n/lang';

/** 한국어 ↔ 영어 전환 링크 — 번역본이 있는 페이지에서만, 앱 안에서는 표시하지 않음 */
const LangSwitch: React.FC<{ className?: string }> = ({ className }) => {
  const { pathname, search } = useLocation();
  if (isNativeApp() || !hasEnglish(pathname)) return null;
  const lang = langFromPath(pathname);
  const target = lang === 'en' ? 'ko' : 'en';

  return (
    <>
    <Link to={toLangPath(basePath(pathname), target) + search} className={`lang-switch ${className ?? ''}`}
      hrefLang={target} lang={target}>
      <Globe size={14} /> {target === 'en' ? 'English' : '한국어'}
    </Link>
      <style>{`
        .lang-switch {
          display: inline-flex; align-items: center; gap: 5px; padding: 6px 12px; border-radius: 999px;
          border: 1px solid #cbd5e1; background: #fff; color: #334155; font-size: 0.8rem; font-weight: 700;
          text-decoration: none; transition: all 0.15s;
        }
        .lang-switch:hover { border-color: #3b82f6; color: #1d4ed8; }
      `}</style>
    </>
  );
};

export default LangSwitch;
