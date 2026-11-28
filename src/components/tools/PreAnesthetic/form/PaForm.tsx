import React from 'react';
import { Calculator, Camera, Pill } from 'lucide-react';
import type { PaInput, Species } from '../types';
import { AgeField, NumField, OnChange, SelectField, TextField, YesNoField } from './Fields';
import PaFormStyles from './styles';

interface Props {
  input: PaInput;
  setInput: (i: PaInput) => void;
  calculate: () => void;
  error: string;
  hasResult: boolean;
  saveImg: () => void;
  saveDrugImg: () => void;
}

const PaForm: React.FC<Props> = ({ input, setInput, calculate, error, hasResult, saveImg, saveDrugImg }) => {
  const onChange: OnChange = (id, value) => setInput({ ...input, [id]: value });
  const f = { input, onChange };
  const setSpecies = (species: Species) => setInput({ ...input, species });
  const hasCardiac = input.cardiacStage !== '' && input.cardiacStage !== 'none';

  return (
    <div className="pa-form">
      <div className="pa-tabs" role="tablist">
        {(['dog', 'cat'] as Species[]).map(s => (
          <button key={s} type="button" role="tab" aria-selected={input.species === s}
            className={`pa-tab ${input.species === s ? 'active' : ''}`} onClick={() => setSpecies(s)}>
            {s === 'dog' ? '🐶 강아지' : '🐱 고양이'}
          </button>
        ))}
      </div>

      <div className="tool-card-container">
        <div className="tool-card-title">🐾 환자 정보</div>
        <div className="pa-grid">
          <TextField id="name" label="이름" placeholder="예: 초코" {...f} />
          <TextField id="breed" label="품종" placeholder="예: 말티즈" {...f} />
          <AgeField {...f} />
          <NumField id="weight" label="체중" unit="kg" required {...f} />
          <NumField id="bcs" label="BCS" hint="1–9" {...f} />
          <YesNoField id="brachy" label="단두종" hint="불독, 퍼그, 페르시안 등" {...f} />
        </div>
      </div>

      <div className="tool-card-container">
        <div className="tool-card-title">🩺 시술 · 기저 질환</div>
        <div className="pa-grid">
          <YesNoField id="emergency" label="응급 시술" hint="ASA E" {...f} />
          <YesNoField id="moribund" label="수술 없이 생존 어려움" hint="ASA V" {...f} />
          <SelectField id="cardiacStage" label="심장 질환 병기" hint="ACVIM" options={[
            ['none', '없음'], ['B1', 'B1'], ['B2', 'B2'], ['C', 'C (조절 중)'], ['CHF', '현재 심부전 / D'],
          ]} {...f} />
          {hasCardiac ? (
            <SelectField id="cardiacType" label="심장 질환 종류" options={[['MMVD', 'MMVD'], ['HCM', 'HCM'], ['DCM', 'DCM'], ['other', '기타']]} {...f} />
          ) : (
            <YesNoField id="newMurmur" label="새로 발견된 심잡음" {...f} />
          )}
          <SelectField id="respiratory" label="호흡기 질환" options={[['none', '없음'], ['mild', '경도'], ['moderate', '중등도'], ['severe', '호흡곤란']]} {...f} />
          <SelectField id="renal" label="만성 신장 질환" hint="IRIS" options={[['none', '없음'], ['1', 'Stage 1'], ['2', 'Stage 2'], ['3', 'Stage 3'], ['4', 'Stage 4']]} {...f} />
          <SelectField id="hepatic" label="간 질환" options={[['none', '없음'], ['mild', '경도'], ['moderate', '기능 저하'], ['failure', '간부전']]} {...f} />
          <SelectField id="diabetes" label="당뇨" options={[['none', '없음'], ['controlled', '조절 중'], ['unstable', '불안정 · 케톤산증']]} {...f} />
          <SelectField id="endoOther" label="기타 내분비 질환" hint="쿠싱 · 갑상선 등" options={[['none', '없음'], ['controlled', '조절 중'], ['uncontrolled', '미조절']]} {...f} />
          <SelectField id="seizure" label="발작 질환" options={[['none', '없음'], ['controlled', '조절 중'], ['uncontrolled', '미조절']]} {...f} />
          <YesNoField id="regurgitation" label="역류 병력 · 위험" {...f} />
          <SelectField id="volume" label="탈수 · 쇼크" options={[['none', '없음'], ['dehydration', '탈수'], ['shock', '쇼크']]} {...f} />
          <YesNoField id="pregnant" label="임신" {...f} />
        </div>
      </div>

      <div className="tool-card-container">
        <div className="tool-card-title">🧪 혈액검사 <span className="pa-sub">입력한 항목만 평가</span></div>
        <div className="pa-grid">
          <NumField id="PCV" label="PCV" unit="%" {...f} />
          <NumField id="PLT" label="PLT" unit="×10³/µL" {...f} />
          <NumField id="Na" label="Na⁺" unit="mmol/L" {...f} />
          <NumField id="K" label="K⁺" unit="mmol/L" {...f} />
          <NumField id="Alb" label="Albumin" unit="g/dL" {...f} />
          <NumField id="TP" label="TP" unit="g/dL" {...f} />
          <NumField id="BUN" label="BUN" unit="mg/dL" {...f} />
          <NumField id="Cre" label="Creatinine" unit="mg/dL" {...f} />
          <NumField id="ALT" label="ALT" unit="U/L" {...f} />
          <NumField id="Glu" label="Glucose" unit="mg/dL" {...f} />
        </div>
      </div>

      <div className="tool-card-container">
        <div className="tool-card-title">💓 활력징후</div>
        <div className="pa-grid">
          <NumField id="HR" label="심박수" unit="bpm" {...f} />
          <NumField id="RR" label="호흡수" unit="회/분" {...f} />
          <NumField id="Temp" label="체온" unit="°C" {...f} />
          <NumField id="CRT" label="CRT" unit="초" {...f} />
          <NumField id="SBP" label="수축기 혈압" unit="mmHg" {...f} />
        </div>
      </div>

      {error && <div className="pa-error" role="alert">{error}</div>}
      <div className="action-area-common">
        <button className="btn-primary-action" onClick={calculate}>
          <Calculator size={20} /> 마취 전 평가 실행
        </button>
        {hasResult && (
          <>
            <button className="btn-secondary-action" onClick={saveImg}>
              <Camera size={20} /> 평가 리포트 이미지 저장
            </button>
            <button className="btn-secondary-action" onClick={saveDrugImg}>
              <Pill size={20} /> 응급약 용량만 이미지 저장
            </button>
          </>
        )}
      </div>

      <PaFormStyles />
    </div>
  );
};

export default PaForm;
