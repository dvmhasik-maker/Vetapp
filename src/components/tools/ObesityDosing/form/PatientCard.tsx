import React from 'react';
import { Dog, Cat } from 'lucide-react';
import type { ObesityInput, Species } from '../types';
import { useText } from '../../../../i18n/lang';
import { OBESITY_TEXT } from '../i18n';

interface Props {
  input: ObesityInput;
  set: <K extends keyof ObesityInput>(key: K, value: ObesityInput[K]) => void;
  setSpecies: (s: Species) => void;
}

const Field: React.FC<{ id: string; label: string; hint?: string; required?: boolean; children: React.ReactNode }> = ({ id, label, hint, required, children }) => {
  const t = useText(OBESITY_TEXT);
  return (
  <div className="ob-field">
    <label htmlFor={id}>
      {label}
      {required && <span className="ob-req">{t.required}</span>}
      {hint && <span className="ob-hint">{hint}</span>}
    </label>
    {children}
  </div>
  );
};

const PatientCard: React.FC<Props> = ({ input, set, setSpecies }) => {
  const t = useText(OBESITY_TEXT);
  return (
  <div className="tool-card-container">
    <div className="tool-card-title">{t.patientTitle}</div>

    <div className="ob-species">
      {(['dog', 'cat'] as Species[]).map(s => (
        <button key={s} type="button" className={`ob-species-btn ${input.species === s ? 'active' : ''}`} onClick={() => setSpecies(s)}>
          {s === 'dog' ? <Dog size={16} /> : <Cat size={16} />} {t.species[s]}
        </button>
      ))}
    </div>

    <Field id="ob_name" label={t.name} hint={t.nameHint}>
      <input id="ob_name" type="text" value={input.patientName} onChange={e => set('patientName', e.target.value)} />
    </Field>
    <Field id="ob_weight" label={t.weight} required>
      <input id="ob_weight" type="number" inputMode="decimal" step="any" className="ob-required"
        value={input.weight} onChange={e => set('weight', e.target.value)} />
    </Field>

    <div className="ob-sub-label">
      {t.bcs}<span className="ob-req">{t.required}</span>
    </div>
    <div className="ob-bcs" role="group" aria-label="BCS">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
        <button key={n} type="button" aria-pressed={input.bcs === n}
          className={`ob-bcs-btn ${input.bcs === n ? 'active' : ''} ${n > 5 ? 'over' : ''}`} onClick={() => set('bcs', n)}>
          {n}
        </button>
      ))}
    </div>
    <p className="ob-help">{t.bcsHelp}</p>

    <Field id="ob_manual" label={t.manual} hint={t.manualHint}>
      <input id="ob_manual" type="number" inputMode="decimal" step="any"
        value={input.manualIdeal} onChange={e => set('manualIdeal', e.target.value)} />
    </Field>
  </div>
  );
};

export default PatientCard;
