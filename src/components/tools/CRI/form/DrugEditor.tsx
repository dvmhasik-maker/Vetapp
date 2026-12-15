import React from 'react';
import { Trash2 } from 'lucide-react';
import type { ConcUnit, DoseUnit, DrugEntry } from '../types';
import { DRUG_BY_ID, DRUGS } from '../data/drugs';
import { useText } from '../../../../i18n/lang';
import { CRI_TEXT } from '../i18n';

interface Props {
  drugs: DrugEntry[];
  addDrug: (libId: string | null) => void;
  updateDrug: (key: string, patch: Partial<DrugEntry>) => void;
  removeDrug: (key: string) => void;
}

const MASS_DOSE: DoseUnit[] = ['µg/kg/min', 'µg/kg/h', 'mg/kg/h'];
const CONC_UNITS: ConcUnit[] = ['mg/mL', 'µg/mL', 'U/mL'];
const GROUPS = Array.from(new Set(DRUGS.map(d => d.group)));

const outOfRange = (d: DrugEntry) => {
  const v = parseFloat(d.dose);
  if (isNaN(v)) return false;
  return (d.lo !== '' && v < parseFloat(d.lo)) || (d.hi !== '' && v > parseFloat(d.hi));
};

const DrugRow: React.FC<{ d: DrugEntry; update: (p: Partial<DrugEntry>) => void; remove: () => void }> = ({ d, update, remove }) => {
  const t = useText(CRI_TEXT);
  const lib = d.libId ? DRUG_BY_ID[d.libId] : null;
  const id = (f: string) => `cri_${d.key}_${f}`;

  return (
    <div className={`cri-drug ${outOfRange(d) ? 'warn' : ''}`}>
      <div className="cri-drug-head">
        {lib ? (
          <span className="cri-drug-name">{lib.name}<span className="cri-drug-group">{t.groups[lib.group]}</span></span>
        ) : (
          <input id={id('name')} className="cri-name-input" placeholder={t.drugName} aria-label={t.drugName}
            value={d.name} onChange={e => update({ name: e.target.value })} />
        )}
        <button type="button" className="cri-remove" onClick={remove} aria-label={t.remove(d.name)}>
          <Trash2 size={16} />
        </button>
      </div>

      <div className="cri-drug-grid">
        <label htmlFor={id('dose')}>{t.dose}</label>
        <div className="cri-inline">
          <input id={id('dose')} type="number" inputMode="decimal" step={lib?.step ?? 'any'} value={d.dose}
            onChange={e => update({ dose: e.target.value })} />
          {lib ? (
            <span className="cri-unit">{d.doseUnit}</span>
          ) : (
            <select aria-label={t.doseUnit} value={d.doseUnit}
              onChange={e => update({ doseUnit: e.target.value as DoseUnit })}>
              {(d.concUnit === 'U/mL' ? (['U/kg/h'] as DoseUnit[]) : MASS_DOSE).map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          )}
        </div>

        <label htmlFor={id('conc')}>{t.conc}</label>
        <div className="cri-inline">
          <input id={id('conc')} type="number" inputMode="decimal" step="any" value={d.conc}
            onChange={e => update({ conc: e.target.value })} />
          {lib ? (
            <span className="cri-unit">{d.concUnit}</span>
          ) : (
            <select aria-label={t.concUnit} value={d.concUnit}
              onChange={e => {
                const concUnit = e.target.value as ConcUnit;
                const doseUnit: DoseUnit = concUnit === 'U/mL' ? 'U/kg/h' : d.doseUnit === 'U/kg/h' ? 'mg/kg/h' : d.doseUnit;
                update({ concUnit, doseUnit });
              }}>
              {CONC_UNITS.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          )}
        </div>

        <label htmlFor={id('lo')}>{t.range}{!lib && <span className="cri-hint">{t.rangeHint}</span>}</label>
        <div className="cri-inline">
          <input id={id('lo')} type="number" inputMode="decimal" step="any" value={d.lo} placeholder={t.min}
            aria-label={t.rangeMin} readOnly={!!lib} onChange={e => update({ lo: e.target.value })} />
          <span className="cri-unit">~</span>
          <input id={id('hi')} type="number" inputMode="decimal" step="any" value={d.hi} placeholder={t.max}
            aria-label={t.rangeMax} readOnly={!!lib} onChange={e => update({ hi: e.target.value })} />
        </div>
      </div>
      {outOfRange(d) && <div className="cri-range-warn">{t.outOfRange}</div>}
    </div>
  );
};

const DrugEditor: React.FC<Props> = ({ drugs, addDrug, updateDrug, removeDrug }) => {
  const t = useText(CRI_TEXT);
  return (
  <div className="tool-card-container">
    <div className="tool-card-title">{t.drugsTitle}</div>
    {drugs.length === 0 && <p className="cri-empty">{t.addDrugsHint}</p>}
    {drugs.map(d => (
      <DrugRow key={d.key} d={d} update={p => updateDrug(d.key, p)} remove={() => removeDrug(d.key)} />
    ))}

    <div className="cri-add">
      <select aria-label={t.addDrugAria} value="" onChange={e => { if (e.target.value) addDrug(e.target.value === '__custom' ? null : e.target.value); }}>
        <option value="">{t.addDrug}</option>
        {GROUPS.map(g => (
          <optgroup key={g} label={t.groups[g]}>
            {DRUGS.filter(d => d.group === g).map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </optgroup>
        ))}
        <option value="__custom">{t.custom}</option>
      </select>
    </div>
  </div>
  );
};

export default DrugEditor;
