import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { useLang, toLangPath } from '../../i18n/lang';
import LangSwitch from './LangSwitch';

/** 상단 "대시보드" 버튼 + 언어 전환 (번역본이 있는 페이지에서만 전환 링크 표시) */
const ToolNav: React.FC = () => {
  const lang = useLang();
  return (
    <div className="tool-nav" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
      <Link to={toLangPath('/', lang)} className="back-btn-prominent">
        <ChevronLeft size={18} /> {lang === 'en' ? 'Dashboard' : '대시보드'}
      </Link>
      <LangSwitch />
    </div>
  );
};

export default ToolNav;
