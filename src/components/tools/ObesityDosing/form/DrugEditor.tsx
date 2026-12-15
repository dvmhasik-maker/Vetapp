import React from 'react';
import { Trash2 } from 'lucide-react';
import type { Basis, ConcUnit, DoseUnit, DrugEntry, Species } from '../types';
import { drugGroups } from '../data/drugs';
import { getDrug } from '../data/drugs.en';
import { useLang } from '../../../../i18n/lang';
import { OBESITY_TEXT } from '../i18n';

interface Props {
  basis: Basis;
  species: Species;
  drugs: DrugEntry[];
  addDrug: (basis: Basis, libId: string | null) => void;
  updateDrug: (key: string, patch: Partial<DrugEntry>) => void;
  removeDrug: (key: string) => void;
}

const DOSE_UNITS: Record<Basis, DoseUnit[]> = { bsa: ['mg/m²', 'µg/m²'], kg: ['mg/kg', 'µg/kg'] };
const CONC_UNITS: ConcUnit[] = ['mg/mL', 'µg/mL'];
const PCTS = ['100', '90', '80', '75', '70'];

const outOfRange = (d: DrugEntry) => {
  const v = parseFloat(d.dose);
  if (isNaN(v)) return false;
  return (d.lo !== '' && v < parseFloat(d.lo)) || (d.hi !== '' && v > parseFloat(d.hi));
};

const DrugRow: React.FC<{ d: DrugEntry; update: (p: Partial<DrugEntry>) => void; remove: () => void }> = ({ d, update, remove }) => {
  const lang = useLang();
  const t = OBESITY_TEXT[lang];
  const lib = d.libId ? getDrug(d.libId, lang) : null;
  const id = (f: string) => `ob_${d.key}_${f}`;
  const showPct = !lib || lib.reducible;

  return (
    <div className={`ob-drug ob-drug-${d.basis} ${outOfRange(d) ? 'warn' : ''}`}>
      <div className="ob-drug-head">
        {lib ? (
          <span className="ob-drug-name">
            {lib.name}
            <span className="ob-drug-group">{lib.group}</span>
            {lib.route && <span className="ob-drug-route">{lib.route}</span>}
          </span>
        ) : (
          <input id={id('name')} className="ob-name-input" placeholder={t.drugName} aria-label={t.drugName}
            value={d.name} onChange={e => update({ name: e.target.value })} />
        )}
        <button type="button" className="ob-remove" onClick={remove} aria-label={t.remove(lib?.name ?? d.name)}>
          <Trash2 size={16} />
        </button>
      </div>

      <div className="ob-drug-grid">
        <label htmlFor={id('dose')}>{lib?.cumulativeMax ? t.doseOnce : t.dose}</label>
        <div className="ob-inline">
          <input id={id('dose')} type="number" inputMode="decimal" step={lib?.step ?? 'any'} value={d.dose}
            onChange={e => update({ dose: e.target.value })} />
          {lib ? (
            <span className="ob-unit">{d.doseUnit}</span>
          ) : (
            <select aria-label={t.doseUnit} value={d.doseUnit} onChange={e => update({ doseUnit: e.target.value as DoseUnit })}>
              {DOSE_UNITS[d.basis].map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          )}
        </div>

        {showPct && (
          <>
            <label htmlFor={id('pct')}>{t.reduce}</label>
            <div className="ob-inline">
              <select id={id('pct')} value={d.pct} onChange={e => update({ pct: e.target.value })}>
                {PCTS.map(p => <option key={p} value={p}>{p === '100' ? t.full : `${p}%`}</option>)}
              </select>
            </div>
          </>
        )}

        <label htmlFor={id('conc')}>{t.conc}{(!lib || lib.conc === undefined) && <span className="ob-hint">{t.concHint}</span>}</label>
        <div className="ob-inline">
          <input id={id('conc')} type="number" inputMode="decimal" step="any" value={d.conc}
            onChange={e => update({ conc: e.target.value })} />
          <select aria-label={t.concUnit} value={d.concUnit} onChange={e => update({ concUnit: e.target.value as ConcUnit })}>
            {CONC_UNITS.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>

        <label htmlFor={id('lo')}>{t.range}{!lib && <span className="ob-hint">{t.rangeHint}</span>}</label>
        <div className="ob-inline">
          <input id={id('lo')} type="number" inputMode="decimal" step="any" value={d.lo} placeholder={t.min}
            aria-label={t.rangeMin} readOnly={!!lib} onChange={e => update({ lo: e.target.value })} />
          <span className="ob-unit">~</span>
          <input id={id('hi')} type="number" inputMode="decimal" step="any" value={d.hi} placeholder={t.max}
            aria-label={t.rangeMax} readOnly={!!lib} onChange={e => update({ hi: e.target.value })} />
        </div>
      </div>
      {outOfRange(d) && <div className="ob-range-warn">{t.outOfRange}</div>}
    </div>
  );
};

const DrugEditor: React.FC<Props> = ({ basis, species, drugs, addDrug, updateDrug, removeDrug }) => {
  const lang = useLang();
  const t = OBESITY_TEXT[lang];
  const META = t.editor;
  const groups = drugGroups(basis, species, d => getDrug(d.id, lang));
  const list = drugs.filter(d => d.basis === basis);

  return (
    <div className={`tool-card-container ob-editor-${basis}`}>
      <div className="tool-card-title">{META[basis].title}</div>
      <p className="ob-editor-sub">{META[basis].sub}</p>
      {list.map(d => (
        <DrugRow key={d.key} d={d} update={p => updateDrug(d.key, p)} remove={() => removeDrug(d.key)} />
      ))}

      <div className="ob-add">
        <select aria-label={t.addAria(META[basis].title)} value=""
          onChange={e => { if (e.target.value) addDrug(basis, e.target.value === '__custom' ? null : e.target.value); }}>
          <option value="">{t.addDrug}</option>
          {groups.map(g => (
            <optgroup key={g.group} label={g.group}>
              {g.drugs.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </optgroup>
          ))}
          <option value="__custom">{t.custom(basis === 'bsa' ? 'mg/m²' : 'mg/kg')}</option>
        </select>
      </div>
    </div>
  );
};

export default DrugEditor;
