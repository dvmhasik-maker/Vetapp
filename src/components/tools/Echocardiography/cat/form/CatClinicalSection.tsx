import React from 'react';
import type { CatInput } from '../../types';
import { NumField, SelectField, StringKey, YesNoField } from './CatFields';

interface Props {
  input: CatInput;
  onChange: (id: StringKey, value: string) => void;
}

/** 기본 정보 · 임상 정보(병기 C/D) · HCM 유사 소견 배제 */
const CatClinicalSection: React.FC<Props> = ({ input, onChange }) => {
  const f = { input, onChange };
  const hadChf = input.chfStatus === '현재' || input.chfStatus === '과거';

  return (
    <>
      <div className="tool-card-container">
        <div className="tool-card-title">⚖️ 기본 정보</div>
        <div className="cat-grid">
          <NumField id="weight" label="체중 (kg)" placeholder="예: 5.0" {...f} />
          <NumField id="HR" label="HR (bpm)" {...f} />
          <YesNoField id="predisposed" label="HCM 소인" hint="호발 품종·가족력·유전자 변이" {...f} />
        </div>
      </div>

      <div className="tool-card-container">
        <div className="tool-card-title">🩺 임상 정보 <span className="cat-card-sub">Stage C·D 판정에 사용</span></div>
        <div className="cat-grid">
          <SelectField id="chfStatus" label="울혈성 심부전 (CHF)" hint="폐수종·흉수" options={['없음', '현재', '과거']} {...f} />
          <YesNoField id="ateHistory" label="대동맥 혈전색전증 (ATE) 병력" {...f} />
          {hadChf && <YesNoField id="refractory" label="표준 치료 불응" hint="Stage D" {...f} />}
          <NumField id="RR" label="안정·수면 호흡수 (회/분)" {...f} />
          <YesNoField id="gallop" label="갤럽음" {...f} />
          <YesNoField id="arrhythmia" label="부정맥" {...f} />
          <YesNoField id="syncope" label="실신" {...f} />
        </div>
      </div>

      <div className="tool-card-container">
        <div className="tool-card-title">🔍 HCM 유사 소견 배제 <span className="cat-card-sub">LV 비대 시 확인</span></div>
        <div className="cat-grid">
          <SelectField id="T4" label="T4" options={['정상', '상승', '미검사']} {...f} />
          <NumField id="SBP" label="수축기 혈압 (mmHg)" {...f} />
          <YesNoField id="dehydration" label="탈수" {...f} />
          <YesNoField id="acromegaly" label="말단비대증 의심" hint="인슐린 저항성 당뇨" {...f} />
        </div>
      </div>
    </>
  );
};

export default CatClinicalSection;
