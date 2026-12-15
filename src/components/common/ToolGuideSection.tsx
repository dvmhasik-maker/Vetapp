import React from 'react';
import { BookOpen, BadgeCheck } from 'lucide-react';
import { useLang } from '../../i18n/lang';

interface ToolGuideSectionProps {
  children: React.ReactNode;
  reviewedDate: string;
}

const ToolGuideSection: React.FC<ToolGuideSectionProps> = ({ children, reviewedDate }) => {
  const en = useLang() === 'en';
  return (
  <div className="tool-card-container tool-guide-section">
    <div className="tool-card-title">
      <BookOpen size={16} style={{ verticalAlign: '-3px', marginRight: '6px' }} />
      {en ? 'Clinical Guide' : '임상 가이드'}
    </div>
    {children}
    <div className="guide-reviewer-credit">
      <BadgeCheck size={14} />
      <span>{en ? 'Last reviewed' : '최종 검토일'} {reviewedDate}</span>
    </div>
    <style>{`
      .guide-reviewer-credit {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 1.5rem;
        padding-top: 1rem;
        border-top: 1px solid #e2e8f0;
        font-size: 0.78rem;
        color: #94a3b8;
      }
      .guide-reviewer-credit svg {
        color: #3b82f6;
        flex-shrink: 0;
      }
    `}</style>
  </div>
  );
};

export default ToolGuideSection;
