import React from 'react';
import type { CatInput } from '../../types';
import { NumField, SelectField, StringKey, YesNoField } from './CatFields';
import { useTr } from '../../ui';

interface Props {
  input: CatInput;
  onChange: (id: StringKey, value: string) => void;
  onToggleForm: (value: string, checked: boolean) => void;
}

const LV_FORM_COLUMNS = [
  ['Normal'],
  ['Diffuse symmetric', 'Diffuse asymmetric IVS', 'Diffuse asymmetric LVFW'],
  ['Segmental Basal IVS', 'Segmental Apical'],
];

/** 심초음파 영상별 입력 */
const CatEchoViews: React.FC<Props> = ({ input, onChange, onToggleForm }) => {
  const tr = useTr();
  const f = { input, onChange };

  return (
    <div className="tool-card-container">
      <div className="tool-card-title">{tr('🫀 심초음파 측정')}</div>

      <div className="cat-title">RPLA4C</div>
      <div className="pf">
        <label>{tr('LV 형태')}</label>
        <div className="lv-form-grid">
          {LV_FORM_COLUMNS.map((col, i) => (
            <div className="lv-col" key={i}>
              {col.map(val => (
                <label key={val} className={`chk-label ${input.LVform.includes(val) ? 'checked' : ''}`}>
                  <input
                    type="checkbox"
                    value={val}
                    checked={input.LVform.includes(val)}
                    onChange={e => onToggleForm(val, e.target.checked)}
                  />{' '}
                  {val}
                </label>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="echo-field-grid" style={{ marginTop: '1rem' }}>
        <NumField id="D2_IVSd" label="2D: IVSd (mm)" hint="이완기말, 가장 두꺼운 부위" {...f} />
        <NumField id="D2_LVPWd" label="2D: LVPWd (mm)" {...f} />
        <NumField id="LA_len" label="LA 지름 (cm)" hint="수축기말" {...f} />
        <YesNoField id="SEC" label="SEC (smoke)" {...f} />
        <YesNoField id="thrombus" label="LA/LAA 혈전" {...f} />
        <YesNoField id="RA_RV_dilation" label="RA·RV 심한 확장" hint="ARVC 감별" {...f} />
        <YesNoField id="EM_scar" label="심내막 반흔 (가교)" hint="RCM 심내막형" {...f} />
        <YesNoField id="RWMA" label="국소 벽 얇아짐·운동 저하 (경색·섬유화 부위)" {...f} />
      </div>

      <div className="cat-title">RPLA5C</div>
      <div className="echo-field-grid">
        <NumField id="LVOT_len" label="LVOT 지름 (cm)" {...f} />
        <YesNoField id="LVOT_turb" label="LVOT Turbulence" {...f} />
        <YesNoField id="SAM" label="SAM" hint="승모판 수축기 전방운동" {...f} />
      </div>

      <div className="cat-title">RPSALV</div>
      <div className="echo-field-grid">
        <NumField id="D2_LVwall" label="2D: LV wall (mm)" {...f} />
        <SelectField id="PM" label="PM (유두근)" options={['Normal', 'Thickness', 'Hyperecho']} {...f} />
        <NumField id="M_IVSd" label="M: IVSd (cm)" {...f} />
        <NumField id="M_LVPWd" label="M: LVPWd (cm)" {...f} />
        <NumField id="M_LVIDd" label="M: LVIDd (cm)" {...f} />
        <NumField id="M_LVIDs" label="M: LVIDs (cm)" {...f} />
        <NumField id="FS" label="FS (%)" {...f} />
        <NumField id="EPSS" label="EPSS (cm)" {...f} />
      </div>

      <div className="cat-title">RPSAAO · PA</div>
      <div className="echo-field-grid">
        <NumField id="LA_Ao" label="LA/Ao ratio" hint="2D" {...f} />
        <NumField id="M_LAFS" label="LA FS (%)" {...f} />
        <NumField id="LAA_vel" label="LAA 박출 속도 (m/s)" {...f} />
        <YesNoField id="PA_turb" label="PV Turbulence" {...f} />
        <NumField id="PA_vel" label="PV 속도 (m/s)" {...f} />
        <NumField id="PR_vel" label="PR 속도 (m/s)" {...f} />
      </div>

      <div className="cat-title">LA4C</div>
      <div className="echo-field-grid">
        <NumField id="MV_E" label="MV E (m/s)" {...f} />
        <NumField id="MV_A" label="MV A (m/s)" hint="E/A 융합 시 비워두기" {...f} />
        <NumField id="MV_Eprime" label="MV E′ (cm/s)" {...f} />
        <NumField id="MV_Aprime" label="MV A′ (cm/s)" {...f} />
        <NumField id="MV_Sprime" label="MV S′ (cm/s)" {...f} />
        <NumField id="MR_vel" label="MR 속도 (m/s)" {...f} />
        <NumField id="TR_vel" label="TR 속도 (m/s)" {...f} />
      </div>

      <div className="cat-title">LA5C</div>
      <div className="echo-field-grid">
        <NumField id="LVOT_vel" label="LVOT 최고속도 (m/s)" hint="CW · DLVOTO 판정" {...f} />
        <NumField id="LVOT_VTI" label="LVOT VTI (cm)" {...f} />
        <NumField id="AV_vel" label="AV 속도 (m/s)" {...f} />
      </div>

      <details className="cat-advanced">
        <summary>{tr('고급 측정 (선택) — ET · PEP')}</summary>
        <div className="echo-field-grid">
          <NumField id="ET" label="ET (ms)" {...f} />
          <NumField id="PEP" label="PEP (ms)" {...f} />
        </div>
      </details>
    </div>
  );
};

export default CatEchoViews;
