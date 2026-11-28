import React from 'react';
import { Link } from 'react-router-dom';
import type { FastingPlan } from '../types';

const FastingPanel: React.FC<{ plan: FastingPlan }> = ({ plan }) => (
  <div className="pa-panel">
    <h4>금식 · 수액</h4>
    <div className="pa-fast-cat">{plan.category}</div>
    <div className="pa-fast-grid">
      <div><span>물</span><strong>{plan.water}</strong></div>
      <div><span>음식</span><strong>{plan.food}</strong></div>
    </div>
    {plan.feeding && <div className="pa-fast-feed">{plan.feeding}</div>}
    <ul className="pa-fast-notes">{plan.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
    <p className="pa-small">AAHA 2020 마취 가이드라인 금식표 기준</p>
    <Link to="/fluid-therapy" className="pa-link" data-html2canvas-ignore="true">
      💧 수액 속도는 수액 계산기에서 계산하기 →
    </Link>
  </div>
);

export default FastingPanel;
