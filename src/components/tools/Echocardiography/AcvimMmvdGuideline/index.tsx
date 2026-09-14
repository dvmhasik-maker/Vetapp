import React from 'react';
import { BookMarked, ChevronDown } from 'lucide-react';
import AcvimMmvdGuidelineStyles from './styles';
import SubSection from './SubSection';
import StagingOverview from './StagingOverview';
import StageB2Criteria from './StageB2Criteria';
import StageABTreatment from './StageABTreatment';
import StageCDiagnosis from './StageCDiagnosis';
import StageCAcute from './StageCAcute';
import StageCChronic from './StageCChronic';
import StageDTreatment from './StageDTreatment';
import DrugMatrix from './DrugMatrix';

const AcvimMmvdGuideline: React.FC = () => (
  <details className="acvim-mmvd" data-html2canvas-ignore="true">
    <summary className="acvim-mmvd-summary">
      <span className="acvim-mmvd-summary-left">
        <BookMarked size={16} />
        ACVIM 2019 MMVD 합의 가이드라인
      </span>
      <ChevronDown size={18} className="acvim-mmvd-chevron" />
    </summary>

    <div className="acvim-mmvd-body">
      <p className="acvim-mmvd-desc">개 점액종성 이첨판 질환(MMVD) 병기별 진단·치료 컨센서스 지침 요약</p>

      <SubSection title="병기 분류 · 표기 읽는 법" defaultOpen>
        <StagingOverview />
      </SubSection>

      <SubSection title="Stage B2 진단 기준" side="네 기준 모두 Class I">
        <StageB2Criteria />
      </SubSection>

      <SubSection title="Stage A · B1 · B2 치료">
        <StageABTreatment />
      </SubSection>

      <SubSection title="Stage C 진단">
        <StageCDiagnosis />
      </SubSection>

      <SubSection title="Stage C — 급성기 (입원)">
        <StageCAcute />
      </SubSection>

      <SubSection title="Stage C — 만성기 (재택)">
        <StageCChronic />
      </SubSection>

      <SubSection title="Stage D — 불응성 심부전" side="furosemide 총 8 mg/kg/day 초과">
        <StageDTreatment />
      </SubSection>

      <SubSection title="단계별 약물 적용 한눈에 보기">
        <DrugMatrix />
      </SubSection>

      <div className="acvim-footer-src">
        출처: Keene BW, Atkins CE, Bonagura JD, Fox PR, Häggström J, Luis Fuentes V, Oyama MA, Rush JE, Stepien R, Uechi M. ACVIM consensus guidelines for the diagnosis and treatment of myxomatous mitral valve disease in dogs. J Vet Intern Med 2019;33:1127–1140. DOI 10.1111/jvim.15488 (open access, CC BY-NC).<br />
        용량과 수치는 원문 그대로 유지했습니다. 약물명은 원어를 유지했으며, 임상 판단을 대체하지 않는 참고용 요약입니다.
      </div>
    </div>

    <AcvimMmvdGuidelineStyles />
  </details>
);

export default AcvimMmvdGuideline;
