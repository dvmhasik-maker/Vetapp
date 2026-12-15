import React from 'react';
import type { CatAnalysis } from '../types';
import SourceTag from './SourceTag';
import { useTr } from '../../ui';

const KIND_LABEL = { ate: 'ATE', chf: 'CHF', sudden: '급사' };

/** 위험 인자 + 권고 사항 */
const RiskPanel: React.FC<{ a: CatAnalysis }> = ({ a }) => {
  const tr = useTr();
  return (
  // 이미지 저장(html2canvas) 시 제외
  <div className="cat-two" data-html2canvas-ignore="true">
    <div className="cat-panel">
      <h4>{tr('위험 인자')} <span className="cat-count">{a.riskFactors.length}</span></h4>
      {a.ateHighRisk && (
        <div className="cat-alert danger">{tr('혈전색전증(ATE) 고위험 — 항혈전 요법 권장')}</div>
      )}
      {a.riskFactors.length === 0 ? (
        <p className="cat-empty">{tr('입력된 값에서 확인된 위험 인자가 없습니다. 미측정 항목은 평가되지 않았습니다.')}</p>
      ) : (
        <ul className="cat-risk-list">
          {a.riskFactors.map(r => (
            <li key={r.id}>
              <span className={`cat-kind kind-${r.kind}`}>{tr(KIND_LABEL[r.kind])}</span>
              <div>
                <strong>{r.label}</strong> <SourceTag source={r.source} />
                <div className="cat-risk-detail">{r.detail}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>

    <div className="cat-panel">
      <h4>{tr('권고 사항')}</h4>
      {a.stage.advice.length === 0 ? (
        <p className="cat-empty">{tr('현재 병기에서 특별한 치료 권고가 없습니다.')}</p>
      ) : (
        <ul className="cat-advice-list">
          {a.stage.advice.map((t, i) => <li key={i}>{t}</li>)}
        </ul>
      )}
      <p className="cat-small">{tr('용량은 ACVIM 2020 원문 기준입니다. 최종 처방은 수의사가 판단해야 합니다.')}</p>
    </div>
  </div>
  );
};

export default RiskPanel;
