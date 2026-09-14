import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SubSectionProps {
  title: string;
  side?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

const SubSection: React.FC<SubSectionProps> = ({ title, side, defaultOpen, children }) => (
  <details className="acvim-sub" open={defaultOpen}>
    <summary className="acvim-sub-summary">
      <span className="acvim-sub-title">
        {title}
        {side && <span className="acvim-sub-side">{side}</span>}
      </span>
      <ChevronDown size={16} className="acvim-sub-chevron" />
    </summary>
    <div className="acvim-sub-body">{children}</div>
  </details>
);

export default SubSection;
