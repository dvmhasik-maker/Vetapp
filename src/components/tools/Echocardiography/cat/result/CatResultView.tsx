import React from 'react';
import type { CatAnalysis } from '../types';
import DiagnosisSummary from './DiagnosisSummary';
import RiskPanel from './RiskPanel';
import PhenocopyPanel from './PhenocopyPanel';
import MeasurementTable from './MeasurementTable';
import CatResultStyles from './styles';
import FelineCmGuideline from '../guideline/FelineCmGuideline';

const CatResultView: React.FC<{ analysis: CatAnalysis }> = ({ analysis }) => (
  <div className="cat-result">
    <DiagnosisSummary a={analysis} />
    <RiskPanel a={analysis} />
    <PhenocopyPanel items={analysis.phenocopies} />
    <MeasurementTable rows={analysis.measurements} />
    <FelineCmGuideline />
    <p className="cat-small cat-legend">
      <span className="cat-src cat-src-consensus">ACVIM</span> ACVIM 2020 원문 수치 ·{' '}
      <span className="cat-src cat-src-lit">관례값</span> 원문은 정성적 표현만 제시하여 문헌 관례값 적용
    </p>
    <CatResultStyles />
  </div>
);

export default CatResultView;
