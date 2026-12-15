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
import StagingOverviewEn from './en/StagingOverview';
import StageB2CriteriaEn from './en/StageB2Criteria';
import StageABTreatmentEn from './en/StageABTreatment';
import StageCDiagnosisEn from './en/StageCDiagnosis';
import StageCAcuteEn from './en/StageCAcute';
import StageCChronicEn from './en/StageCChronic';
import StageDTreatmentEn from './en/StageDTreatment';
import DrugMatrixEn from './en/DrugMatrix';
import { useLang } from '../../../../i18n/lang';

const AcvimMmvdGuideline: React.FC = () => {
  const en = useLang() === 'en';
  return (
  <details className="acvim-mmvd" data-html2canvas-ignore="true">
    <summary className="acvim-mmvd-summary">
      <span className="acvim-mmvd-summary-left">
        <BookMarked size={16} />
        {en ? 'ACVIM 2019 MMVD consensus guidelines' : 'ACVIM 2019 MMVD 합의 가이드라인'}
      </span>
      <ChevronDown size={18} className="acvim-mmvd-chevron" />
    </summary>

    <div className="acvim-mmvd-body">
      <p className="acvim-mmvd-desc">{en ? 'Summary of consensus recommendations for diagnosis and treatment of canine myxomatous mitral valve disease (MMVD) by stage' : '개 점액종성 이첨판 질환(MMVD) 병기별 진단·치료 컨센서스 지침 요약'}</p>

      <SubSection title={en ? 'Staging · how to read the badges' : '병기 분류 · 표기 읽는 법'} defaultOpen>
        {en ? <StagingOverviewEn /> : <StagingOverview />}
      </SubSection>

      <SubSection title={en ? 'Stage B2 criteria' : 'Stage B2 진단 기준'} side={en ? 'All four criteria Class I' : '네 기준 모두 Class I'}>
        {en ? <StageB2CriteriaEn /> : <StageB2Criteria />}
      </SubSection>

      <SubSection title={en ? 'Treatment of stages A · B1 · B2' : 'Stage A · B1 · B2 치료'}>
        {en ? <StageABTreatmentEn /> : <StageABTreatment />}
      </SubSection>

      <SubSection title={en ? 'Stage C diagnosis' : 'Stage C 진단'}>
        {en ? <StageCDiagnosisEn /> : <StageCDiagnosis />}
      </SubSection>

      <SubSection title={en ? 'Stage C — acute (hospital)' : 'Stage C — 급성기 (입원)'}>
        {en ? <StageCAcuteEn /> : <StageCAcute />}
      </SubSection>

      <SubSection title={en ? 'Stage C — chronic (home)' : 'Stage C — 만성기 (재택)'}>
        {en ? <StageCChronicEn /> : <StageCChronic />}
      </SubSection>

      <SubSection title={en ? 'Stage D — refractory heart failure' : 'Stage D — 불응성 심부전'} side={en ? 'furosemide > 8 mg/kg/day' : 'furosemide 총 8 mg/kg/day 초과'}>
        {en ? <StageDTreatmentEn /> : <StageDTreatment />}
      </SubSection>

      <SubSection title={en ? 'Drugs by stage at a glance' : '단계별 약물 적용 한눈에 보기'}>
        {en ? <DrugMatrixEn /> : <DrugMatrix />}
      </SubSection>

      <div className="acvim-footer-src">
        {en ? 'Source: ' : '출처: '}Keene BW, Atkins CE, Bonagura JD, Fox PR, Häggström J, Luis Fuentes V, Oyama MA, Rush JE, Stepien R, Uechi M. ACVIM consensus guidelines for the diagnosis and treatment of myxomatous mitral valve disease in dogs. J Vet Intern Med 2019;33:1127–1140. DOI 10.1111/jvim.15488 (open access, CC BY-NC).<br />
        {en ? 'Doses and values are as in the original. This is a reference summary and does not replace clinical judgment.' : '용량과 수치는 원문 그대로 유지했습니다. 약물명은 원어를 유지했으며, 임상 판단을 대체하지 않는 참고용 요약입니다.'}
      </div>
    </div>

    <AcvimMmvdGuidelineStyles />
  </details>
  );
};

export default AcvimMmvdGuideline;
