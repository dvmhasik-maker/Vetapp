import React from 'react';
import { BookMarked, ChevronDown } from 'lucide-react';
// 개 MMVD 아코디언과 같은 디자인 시스템을 공유
import AcvimGuidelineStyles from '../../AcvimMmvdGuideline/styles';
import SubSection from '../../AcvimMmvdGuideline/SubSection';
import { PhenotypeTable, StagingOverview } from './StagingAndPhenotype';
import { HcmDiagnosis, RiskFactors } from './Diagnosis';
import { AteTreatment, StageBTreatment, StageCTreatment, StageDTreatment } from './Treatment';
import Advances from './Advances';

const FelineCmGuideline: React.FC = () => (
  <details className="acvim-mmvd acvim-feline" data-html2canvas-ignore="true">
    <summary className="acvim-mmvd-summary">
      <span className="acvim-mmvd-summary-left">
        <BookMarked size={16} />
        ACVIM 2020 고양이 심근병증 컨센서스
      </span>
      <ChevronDown size={18} className="acvim-mmvd-chevron" />
    </summary>

    <div className="acvim-mmvd-body">
      <p className="acvim-mmvd-desc">고양이 심근병증 분류·진단·병기별 관리 지침 요약</p>

      <SubSection title="병기 분류 (A · B1 · B2 · C · D)" defaultOpen>
        <StagingOverview />
      </SubSection>

      <SubSection title="표현형 분류">
        <PhenotypeTable />
      </SubSection>

      <SubSection title="HCM 진단 · 유사 소견 배제">
        <HcmDiagnosis />
      </SubSection>

      <SubSection title="위험 인자">
        <RiskFactors />
      </SubSection>

      <SubSection title="Stage B 관리">
        <StageBTreatment />
      </SubSection>

      <SubSection title="Stage C 관리 (급성 · 만성)">
        <StageCTreatment />
      </SubSection>

      <SubSection title="Stage D — 불응성 심부전" side="furosemide > 6 mg/kg/day">
        <StageDTreatment />
      </SubSection>

      <SubSection title="대동맥 혈전색전증 (ATE)">
        <AteTreatment />
      </SubSection>

      <SubSection title="최신 동향 (2020 이후)">
        <Advances />
      </SubSection>

      <div className="acvim-footer-src">
        출처: Luis Fuentes V, Abbott J, Chetboul V, Côté E, Fox PR, Häggström J, Kittleson MD, Schober K, Stern JA. ACVIM consensus statement guidelines for the classification, diagnosis, and management of cardiomyopathies in cats. J Vet Intern Med 2020;34:1062–1077. DOI 10.1111/jvim.15745 (open access).<br />
        Sirolimus: FDA CVM 조건부 승인 발표(2025) · Kaplan JL, et al. RAPACAT 연구.<br />
        용량은 원문 그대로 유지했습니다. 임상 판단을 대체하지 않는 참고용 요약입니다.
      </div>
    </div>

    <AcvimGuidelineStyles />
    <style>{`
      .acvim-feline { border-color: #fcd9b6; }
      .acvim-feline .acvim-mmvd-summary { background: #fff7ed; color: #c2410c; }
      .acvim-feline .acvim-mmvd-chevron { color: #ea580c; }
      .acvim-feline table.acvim-tx { min-width: 0; table-layout: fixed; }
      .acvim-feline table.acvim-tx td.drug { white-space: normal; word-break: keep-all; overflow-wrap: anywhere; }
      @media (max-width: 720px) {
        .acvim-feline table.acvim-tx th:first-child { width: 30% !important; }
      }
    `}</style>
  </details>
);

export default FelineCmGuideline;
