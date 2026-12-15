import React from 'react';
import { Dog, Cat } from 'lucide-react';
import type { CriInput, Method, Species } from '../types';
import { num } from '../logic/units';
import { maintenanceRate } from '../logic/maintenance';
import { useText } from '../../../../i18n/lang';
import { CRI_TEXT } from '../i18n';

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

const METHODS: Method[] = ['bag', 'syringe', 'insulin'];

const Chips: React.FC<{ values: number[]; current: string; onPick: (v: string) => void }> = ({ values, current, onPick }) => (
  <div className="cri-chips">
    {values.map(v => (
      <button key={v} type="button" className={`cri-chip ${current === String(v) ? 'active' : ''}`} onClick={() => onPick(String(v))}>
        {v} mL
      </button>
    ))}
  </div>
);

const Num: React.FC<{ id: string; label: string; value: string; onChange: (v: string) => void; required?: boolean; hint?: string }> = ({ id, label, value, onChange, required, hint }) => {
  const t = useText(CRI_TEXT);
  return (
  <div className="cri-field">
    <label htmlFor={id}>
      {label}
      {required && <span className="cri-req">{t.required}</span>}
      {hint && <span className="cri-hint">{hint}</span>}
    </label>
    <input id={id} type="number" inputMode="decimal" step="any" value={value}
      className={required ? 'cri-required' : undefined} onChange={e => onChange(e.target.value)} />
  </div>
  );
};

const SetupCard: React.FC<Props> = ({ input, set, setSpecies, setWeight, setFluidRate, resetFluidRate, rateAuto, setMethod, fromFluid }) => {
  const t = useText(CRI_TEXT);
  return (
  <div className="tool-card-container">
    <div className="tool-card-title">{t.setupTitle}</div>
    {fromFluid && <div className="cri-from-fluid">{t.fromFluid}</div>}

    <div className="cri-species">
      {(['dog', 'cat'] as Species[]).map(s => (
        <button key={s} type="button" className={`cri-species-btn ${input.species === s ? 'active' : ''}`} onClick={() => setSpecies(s)}>
          {s === 'dog' ? <Dog size={16} /> : <Cat size={16} />} {t.species[s]}
        </button>
      ))}
    </div>
    <Num id="cri_weight" label={t.weight} value={input.weight} onChange={setWeight} required />

    <div className="cri-methods" role="tablist">
      {METHODS.map(m => (
        <button key={m} type="button" role="tab" aria-selected={input.method === m}
          className={`cri-method ${input.method === m ? 'active' : ''}`} onClick={() => setMethod(m)}>
          <strong>{t.methods[m][0]}</strong><span>{t.methods[m][1]}</span>
        </button>
      ))}
    </div>

    {input.method === 'bag' && (
      <>
        <div className="cri-sub-label">{t.bagVolumeLabel}</div>
        <Chips values={[100, 250, 500, 1000]} current={input.bagVolume} onPick={v => set('bagVolume', v)} />
        <Num id="cri_bag" label={t.bagVolume} value={input.bagVolume} onChange={v => set('bagVolume', v)} />
        <Num id="cri_rate" label={t.fluidRate} value={input.fluidRate} onChange={setFluidRate} required
          hint={rateAuto ? t.rateAutoHint(input.species) : t.rateManualHint} />
        {!rateAuto && num(input.weight) > 0 && (
          <button type="button" className="cri-rate-reset" onClick={resetFluidRate}>
            {t.rateReset(maintenanceRate(input.species, num(input.weight)))}
          </button>
        )}
      </>
    )}
    {input.method === 'syringe' && (
      <>
        <div className="cri-sub-label">{t.syringeLabel}</div>
        <Chips values={[10, 20, 50, 60]} current={input.syringeVolume} onPick={v => set('syringeVolume', v)} />
        <Num id="cri_syringe" label={t.syringeVolume} value={input.syringeVolume} onChange={v => set('syringeVolume', v)} />
        <Num id="cri_pump" label={t.pumpRate} value={input.pumpRate} onChange={v => set('pumpRate', v)} required />
      </>
    )}
    {input.method === 'insulin' && (
      <Num id="cri_insulin" label={t.insulinConc} value={input.insulinConc} onChange={v => set('insulinConc', v)} hint={t.insulinHint} />
    )}
  </div>
  );
};

export default SetupCard;
