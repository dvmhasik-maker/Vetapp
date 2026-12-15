import React from 'react';
import type { AdjustmentGroup, LabFinding, RecommendedTest } from '../types';
import { useTr } from '../ui';

export const LabPanel: React.FC<{ labs: LabFinding[] }> = ({ labs }) => {
  const tr = useTr();
  return (
  <div className="pa-panel">
    <h4>{tr('검사 · 활력 이상')}</h4>
    {labs.length === 0 ? (
      <p className="pa-empty">{tr('입력한 값 중 참고범위를 벗어난 항목이 없습니다.')}</p>
    ) : (
      <ul className="pa-lab-list">
        {labs.map(l => (
          <li key={l.id}>
            <div className="pa-lab-top">
              <strong>{l.label}</strong>
              <span className={`pa-lab-val ${l.status}`}>{l.value} {l.unit} {l.status === 'hi' ? '▲' : '▼'}</span>
              <span className="pa-lab-ref">{tr('참고')} {l.range[0]}–{l.range[1]}</span>
            </div>
            {l.concern && <div className="pa-lab-concern">{l.concern}</div>}
          </li>
        ))}
      </ul>
    )}
    <p className="pa-small">{tr('참고범위는 일반값이며 검사기관마다 다를 수 있습니다.')}</p>
  </div>
  );
};

export const AdjustmentPanel: React.FC<{ groups: AdjustmentGroup[] }> = ({ groups }) => {
  const tr = useTr();
  return (
  <div className="pa-panel">
    <h4>{tr('프로토콜 조정')}</h4>
    {groups.length === 0 ? (
      <p className="pa-empty">{tr('특별한 조정 사항이 없습니다. 표준 프로토콜과 모니터링을 적용합니다.')}</p>
    ) : (
      <div className="pa-adj-grid">
        {groups.map(g => (
          <div className="pa-adj" key={g.id}>
            <div className="pa-adj-title">{g.title}</div>
            <ul>{g.items.map((t, i) => <li key={i}>{t}</li>)}</ul>
          </div>
        ))}
      </div>
    )}
  </div>
  );
};

export const TestPanel: React.FC<{ tests: RecommendedTest[] }> = ({ tests }) => {
  const tr = useTr();
  return (
  <div className="pa-panel">
    <h4>{tr('권장 검사')}</h4>
    <ul className="pa-test-list">
      {tests.map(t => (
        <li key={t.test}>
          <span className="pa-check" aria-hidden="true" />
          <div><strong>{t.test}</strong><span className="pa-test-reason">{t.reason}</span></div>
        </li>
      ))}
    </ul>
  </div>
  );
};
