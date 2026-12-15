import React from 'react';
import { Link } from 'react-router-dom';
import type { FastingPlan } from '../types';
import { useTr } from '../ui';
import { toLangPath, useLang } from '../../../../i18n/lang';

const FastingPanel: React.FC<{ plan: FastingPlan }> = ({ plan }) => {
  const tr = useTr();
  const lang = useLang();
  return (
  <div className="pa-panel">
    <h4>{tr('금식 · 수액')}</h4>
    <div className="pa-fast-cat">{plan.category}</div>
    <div className="pa-fast-grid">
      <div><span>{tr('물')}</span><strong>{plan.water}</strong></div>
      <div><span>{tr('음식')}</span><strong>{plan.food}</strong></div>
    </div>
    {plan.feeding && <div className="pa-fast-feed">{plan.feeding}</div>}
    <ul className="pa-fast-notes">{plan.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
    <p className="pa-small">{tr('AAHA 2020 마취 가이드라인 금식표 기준')}</p>
    <Link to={toLangPath('/fluid-therapy', lang)} className="pa-link" data-html2canvas-ignore="true">
      {tr('💧 수액 속도는 수액 계산기에서 계산하기 →')}
    </Link>
  </div>
  );
};

export default FastingPanel;
