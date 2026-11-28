import React from 'react';
import { Dog, Cat } from 'lucide-react';
import type { CriInput, Method, Species } from '../types';
import { num } from '../logic/units';
import { maintenanceRate } from '../logic/maintenance';

interface Props {
  input: CriInput;
  set: <K extends keyof CriInput>(key: K, value: CriInput[K]) => void;
  setSpecies: (s: Species) => void;
  setWeight: (v: string) => void;
  setFluidRate: (v: string) => void;
  resetFluidRate: () => void;
  rateAuto: boolean;
  setMethod: (m: Method) => void;
  fromFluid: boolean;
}

const METHODS: [Method, string, string][] = [
  ['bag', '수액 백 첨가', 'TLK 등 유지 수액에 섞기'],
  ['syringe', '시린지 펌프', '별도 라인으로 희석 주입'],
  ['insulin', 'DKA 인슐린', 'Regular insulin CRI'],
];

const Chips: React.FC<{ values: number[]; current: string; onPick: (v: string) => void }> = ({ values, current, onPick }) => (
  <div className="cri-chips">
    {values.map(v => (
      <button key={v} type="button" className={`cri-chip ${current === String(v) ? 'active' : ''}`} onClick={() => onPick(String(v))}>
        {v} mL
      </button>
    ))}
  </div>
);

const Num: React.FC<{ id: string; label: string; value: string; onChange: (v: string) => void; required?: boolean; hint?: string }> = ({ id, label, value, onChange, required, hint }) => (
  <div className="cri-field">
    <label htmlFor={id}>
      {label}
      {required && <span className="cri-req">필수</span>}
      {hint && <span className="cri-hint">{hint}</span>}
    </label>
    <input id={id} type="number" inputMode="decimal" step="any" value={value}
      className={required ? 'cri-required' : undefined} onChange={e => onChange(e.target.value)} />
  </div>
);

const SetupCard: React.FC<Props> = ({ input, set, setSpecies, setWeight, setFluidRate, resetFluidRate, rateAuto, setMethod, fromFluid }) => (
  <div className="tool-card-container">
    <div className="tool-card-title">⚖️ 환자 · 주입 방식</div>
    {fromFluid && <div className="cri-from-fluid">수액 계산기에서 체중·수액 속도·백 용량을 가져왔습니다.</div>}

    <div className="cri-species">
      {(['dog', 'cat'] as Species[]).map(s => (
        <button key={s} type="button" className={`cri-species-btn ${input.species === s ? 'active' : ''}`} onClick={() => setSpecies(s)}>
          {s === 'dog' ? <Dog size={16} /> : <Cat size={16} />} {s === 'dog' ? '강아지' : '고양이'}
        </button>
      ))}
    </div>
    <Num id="cri_weight" label="체중 (kg)" value={input.weight} onChange={setWeight} required />

    <div className="cri-methods" role="tablist">
      {METHODS.map(([m, label, sub]) => (
        <button key={m} type="button" role="tab" aria-selected={input.method === m}
          className={`cri-method ${input.method === m ? 'active' : ''}`} onClick={() => setMethod(m)}>
          <strong>{label}</strong><span>{sub}</span>
        </button>
      ))}
    </div>

    {input.method === 'bag' && (
      <>
        <div className="cri-sub-label">수액 백 용량</div>
        <Chips values={[100, 250, 500, 1000]} current={input.bagVolume} onPick={v => set('bagVolume', v)} />
        <Num id="cri_bag" label="백 용량 (mL)" value={input.bagVolume} onChange={v => set('bagVolume', v)} />
        <Num id="cri_rate" label="수액 속도 (mL/h)" value={input.fluidRate} onChange={setFluidRate} required
          hint={rateAuto ? `유지 수액 속도 (${input.species === 'dog' ? '132' : '80'} × BW^0.75 mL/일 ÷ 24)` : '직접 입력한 속도'} />
        {!rateAuto && num(input.weight) > 0 && (
          <button type="button" className="cri-rate-reset" onClick={resetFluidRate}>
            유지 수액 속도로 되돌리기 ({maintenanceRate(input.species, num(input.weight))} mL/h)
          </button>
        )}
      </>
    )}
    {input.method === 'syringe' && (
      <>
        <div className="cri-sub-label">시린지 용량</div>
        <Chips values={[10, 20, 50, 60]} current={input.syringeVolume} onPick={v => set('syringeVolume', v)} />
        <Num id="cri_syringe" label="희석 총량 (mL)" value={input.syringeVolume} onChange={v => set('syringeVolume', v)} />
        <Num id="cri_pump" label="펌프 속도 (mL/h)" value={input.pumpRate} onChange={v => set('pumpRate', v)} required />
      </>
    )}
    {input.method === 'insulin' && (
      <Num id="cri_insulin" label="인슐린 농도 (U/mL)" value={input.insulinConc} onChange={v => set('insulinConc', v)} hint="Regular insulin U-100 = 100" />
    )}
  </div>
);

export default SetupCard;
