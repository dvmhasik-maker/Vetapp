import React from 'react';
import { Camera } from 'lucide-react';
import type { AsaGrade, PaResult } from '../types';
import AsaCard from './AsaCard';
import { AdjustmentPanel, LabPanel, TestPanel } from './FindingsPanels';
import FastingPanel from './FastingPanel';
import DrugTable from './DrugTable';
import PaResultStyles from './styles';

interface Props {
  result: PaResult;
  resultRef: React.RefObject<HTMLDivElement>;
  override: AsaGrade | null;
  setOverride: (g: AsaGrade | null) => void;
  saveImg: () => void;
}

const PaResultView: React.FC<Props> = ({ result, resultRef, override, setOverride, saveImg }) => (
  <>
    <div className="tool-card-container pa-result" ref={resultRef}>
      <div className="tool-card-title">📋 마취 전 평가 리포트</div>

      <div className="pa-patient">
        <span>이름 <strong>{result.name || '-'}</strong></span>
        <span>{result.species === 'dog' ? '강아지' : '고양이'} · {result.breed || '품종 -'}</span>
        <span>나이 {result.ageLabel}</span>
        <span>체중 {result.weight} kg</span>
        <span className="pa-date">평가일 {result.date}</span>
      </div>
      {result.tags.length > 0 && (
        <div className="pa-tags">{result.tags.map(t => <span key={t} className="pa-tag">{t}</span>)}</div>
      )}

      <AsaCard asa={result.asa} override={override} setOverride={setOverride} />

      <div className="pa-two">
        <LabPanel labs={result.labs} />
        <FastingPanel plan={result.fasting} />
      </div>
      <AdjustmentPanel groups={result.adjustments} />
      <TestPanel tests={result.tests} />
      <DrugTable drugs={result.drugs} defib={result.defib} weight={result.weight} />

      <p className="pa-disclaimer">※ 본 평가는 참고용이며, 최종 마취 계획은 수의사의 판단에 따라 결정되어야 합니다.</p>
      <PaResultStyles />
    </div>

    <div className="action-area-common">
      <button className="btn-secondary-action" onClick={saveImg}>
        <Camera size={20} /> 평가 리포트 이미지 저장
      </button>
    </div>
  </>
);

export default PaResultView;
