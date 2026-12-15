import React from 'react';
import { Dog, Cat } from 'lucide-react';
import type { ObesityInput, Species } from '../types';

interface Props {
  input: ObesityInput;
  set: <K extends keyof ObesityInput>(key: K, value: ObesityInput[K]) => void;
  setSpecies: (s: Species) => void;
}

const Field: React.FC<{ id: string; label: string; hint?: string; required?: boolean; children: React.ReactNode }> = ({ id, label, hint, required, children }) => (
  <div className="ob-field">
    <label htmlFor={id}>
      {label}
      {required && <span className="ob-req">필수</span>}
      {hint && <span className="ob-hint">{hint}</span>}
    </label>
    {children}
  </div>
);

const PatientCard: React.FC<Props> = ({ input, set, setSpecies }) => (
  <div className="tool-card-container">
    <div className="tool-card-title">⚖️ 환자 정보</div>

    <div className="ob-species">
      {(['dog', 'cat'] as Species[]).map(s => (
        <button key={s} type="button" className={`ob-species-btn ${input.species === s ? 'active' : ''}`} onClick={() => setSpecies(s)}>
          {s === 'dog' ? <Dog size={16} /> : <Cat size={16} />} {s === 'dog' ? '강아지' : '고양이'}
        </button>
      ))}
    </div>

    <Field id="ob_name" label="환자 이름" hint="선택 · 저장 파일명에 사용">
      <input id="ob_name" type="text" value={input.patientName} onChange={e => set('patientName', e.target.value)} />
    </Field>
    <Field id="ob_weight" label="현재 체중 (kg)" required>
      <input id="ob_weight" type="number" inputMode="decimal" step="any" className="ob-required"
        value={input.weight} onChange={e => set('weight', e.target.value)} />
    </Field>

    <div className="ob-sub-label">
      BCS (9점 척도)<span className="ob-req">필수</span>
    </div>
    <div className="ob-bcs" role="group" aria-label="BCS">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
        <button key={n} type="button" aria-pressed={input.bcs === n}
          className={`ob-bcs-btn ${input.bcs === n ? 'active' : ''} ${n > 5 ? 'over' : ''}`} onClick={() => set('bcs', n)}>
          {n}
        </button>
      ))}
    </div>
    <p className="ob-help">BCS 5 초과 1점당 약 10% 초과체중으로 이상체중을 추정합니다.</p>

    <Field id="ob_manual" label="이상체중 직접 입력 (kg)" hint="선택 · 과거 적정 체중을 알면 BCS 추정 대신 사용">
      <input id="ob_manual" type="number" inputMode="decimal" step="any"
        value={input.manualIdeal} onChange={e => set('manualIdeal', e.target.value)} />
    </Field>
  </div>
);

export default PatientCard;
