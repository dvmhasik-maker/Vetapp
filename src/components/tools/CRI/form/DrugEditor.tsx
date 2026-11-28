import React from 'react';
import { Trash2 } from 'lucide-react';
import type { ConcUnit, DoseUnit, DrugEntry } from '../types';
import { DRUG_BY_ID, DRUGS } from '../data/drugs';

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
  const lib = d.libId ? DRUG_BY_ID[d.libId] : null;
  const id = (f: string) => `cri_${d.key}_${f}`;

  return (
    <div className={`cri-drug ${outOfRange(d) ? 'warn' : ''}`}>
      <div className="cri-drug-head">
        {lib ? (
          <span className="cri-drug-name">{lib.name}<span className="cri-drug-group">{lib.group}</span></span>
        ) : (
          <input id={id('name')} className="cri-name-input" placeholder="약물 이름" aria-label="약물 이름"
            value={d.name} onChange={e => update({ name: e.target.value })} />
        )}
        <button type="button" className="cri-remove" onClick={remove} aria-label={`${d.name || '약물'} 삭제`}>
          <Trash2 size={16} />
        </button>
      </div>

      <div className="cri-drug-grid">
        <label htmlFor={id('dose')}>용량</label>
        <div className="cri-inline">
          <input id={id('dose')} type="number" inputMode="decimal" step={lib?.step ?? 'any'} value={d.dose}
            onChange={e => update({ dose: e.target.value })} />
          {lib ? (
            <span className="cri-unit">{d.doseUnit}</span>
          ) : (
            <select aria-label="용량 단위" value={d.doseUnit}
              onChange={e => update({ doseUnit: e.target.value as DoseUnit })}>
              {(d.concUnit === 'U/mL' ? (['U/kg/h'] as DoseUnit[]) : MASS_DOSE).map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          )}
        </div>

        <label htmlFor={id('conc')}>원액 농도</label>
        <div className="cri-inline">
          <input id={id('conc')} type="number" inputMode="decimal" step="any" value={d.conc}
            onChange={e => update({ conc: e.target.value })} />
          {lib ? (
            <span className="cri-unit">{d.concUnit}</span>
          ) : (
            <select aria-label="농도 단위" value={d.concUnit}
              onChange={e => {
                const concUnit = e.target.value as ConcUnit;
                const doseUnit: DoseUnit = concUnit === 'U/mL' ? 'U/kg/h' : d.doseUnit === 'U/kg/h' ? 'mg/kg/h' : d.doseUnit;
                update({ concUnit, doseUnit });
              }}>
              {CONC_UNITS.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          )}
        </div>

        <label htmlFor={id('lo')}>권장 범위{!lib && <span className="cri-hint">선택 · 입력 시 경고</span>}</label>
        <div className="cri-inline">
          <input id={id('lo')} type="number" inputMode="decimal" step="any" value={d.lo} placeholder="최소"
            aria-label="권장 범위 최소" readOnly={!!lib} onChange={e => update({ lo: e.target.value })} />
          <span className="cri-unit">~</span>
          <input id={id('hi')} type="number" inputMode="decimal" step="any" value={d.hi} placeholder="최대"
            aria-label="권장 범위 최대" readOnly={!!lib} onChange={e => update({ hi: e.target.value })} />
        </div>
      </div>
      {outOfRange(d) && <div className="cri-range-warn">⚠️ 권장 범위를 벗어났습니다</div>}
    </div>
  );
};

const DrugEditor: React.FC<Props> = ({ drugs, addDrug, updateDrug, removeDrug }) => (
  <div className="tool-card-container">
    <div className="tool-card-title">💉 약물</div>
    {drugs.length === 0 && <p className="cri-empty">아래에서 약물을 추가하세요.</p>}
    {drugs.map(d => (
      <DrugRow key={d.key} d={d} update={p => updateDrug(d.key, p)} remove={() => removeDrug(d.key)} />
    ))}

    <div className="cri-add">
      <select aria-label="약물 추가" value="" onChange={e => { if (e.target.value) addDrug(e.target.value === '__custom' ? null : e.target.value); }}>
        <option value="">+ 약물 추가</option>
        {GROUPS.map(g => (
          <optgroup key={g} label={g}>
            {DRUGS.filter(d => d.group === g).map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </optgroup>
        ))}
        <option value="__custom">직접 입력</option>
      </select>
    </div>
  </div>
);

export default DrugEditor;
