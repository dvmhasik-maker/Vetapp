import React from 'react';
import { Trash2 } from 'lucide-react';
import type { Basis, ConcUnit, DoseUnit, DrugEntry, Species } from '../types';
import { DRUG_BY_ID, drugGroups } from '../data/drugs';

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

const META: Record<Basis, { title: string; sub: string }> = {
  bsa: { title: '📐 BSA 기준 약물', sub: 'mg/m² · 보정 BSA(이상체중으로 계산한 m²)에 곱함' },
  kg: { title: '⚖️ 보정 체중 기준 약물', sub: 'mg/kg · 보정 체중(이상체중 kg)에 곱함' },
};

const outOfRange = (d: DrugEntry) => {
  const v = parseFloat(d.dose);
  if (isNaN(v)) return false;
  return (d.lo !== '' && v < parseFloat(d.lo)) || (d.hi !== '' && v > parseFloat(d.hi));
};

const DrugRow: React.FC<{ d: DrugEntry; update: (p: Partial<DrugEntry>) => void; remove: () => void }> = ({ d, update, remove }) => {
  const lib = d.libId ? DRUG_BY_ID[d.libId] : null;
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
          <input id={id('name')} className="ob-name-input" placeholder="약물 이름" aria-label="약물 이름"
            value={d.name} onChange={e => update({ name: e.target.value })} />
        )}
        <button type="button" className="ob-remove" onClick={remove} aria-label={`${d.name || '약물'} 삭제`}>
          <Trash2 size={16} />
        </button>
      </div>

      <div className="ob-drug-grid">
        <label htmlFor={id('dose')}>{lib?.cumulativeMax ? '1회 용량' : '용량'}</label>
        <div className="ob-inline">
          <input id={id('dose')} type="number" inputMode="decimal" step={lib?.step ?? 'any'} value={d.dose}
            onChange={e => update({ dose: e.target.value })} />
          {lib ? (
            <span className="ob-unit">{d.doseUnit}</span>
          ) : (
            <select aria-label="용량 단위" value={d.doseUnit} onChange={e => update({ doseUnit: e.target.value as DoseUnit })}>
              {DOSE_UNITS[d.basis].map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          )}
        </div>

        {showPct && (
          <>
            <label htmlFor={id('pct')}>감량</label>
            <div className="ob-inline">
              <select id={id('pct')} value={d.pct} onChange={e => update({ pct: e.target.value })}>
                {PCTS.map(p => <option key={p} value={p}>{p === '100' ? '100% (전량)' : `${p}%`}</option>)}
              </select>
            </div>
          </>
        )}

        <label htmlFor={id('conc')}>농도{(!lib || lib.conc === undefined) && <span className="ob-hint">선택 · 경구제는 비워 둠</span>}</label>
        <div className="ob-inline">
          <input id={id('conc')} type="number" inputMode="decimal" step="any" value={d.conc}
            onChange={e => update({ conc: e.target.value })} />
          <select aria-label="농도 단위" value={d.concUnit} onChange={e => update({ concUnit: e.target.value as ConcUnit })}>
            {CONC_UNITS.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>

        <label htmlFor={id('lo')}>권장 범위{!lib && <span className="ob-hint">선택 · 입력 시 경고</span>}</label>
        <div className="ob-inline">
          <input id={id('lo')} type="number" inputMode="decimal" step="any" value={d.lo} placeholder="최소"
            aria-label="권장 범위 최소" readOnly={!!lib} onChange={e => update({ lo: e.target.value })} />
          <span className="ob-unit">~</span>
          <input id={id('hi')} type="number" inputMode="decimal" step="any" value={d.hi} placeholder="최대"
            aria-label="권장 범위 최대" readOnly={!!lib} onChange={e => update({ hi: e.target.value })} />
        </div>
      </div>
      {outOfRange(d) && <div className="ob-range-warn">⚠️ 권장 범위를 벗어났습니다</div>}
    </div>
  );
};

const DrugEditor: React.FC<Props> = ({ basis, species, drugs, addDrug, updateDrug, removeDrug }) => {
  const groups = drugGroups(basis, species);
  const list = drugs.filter(d => d.basis === basis);

  return (
    <div className={`tool-card-container ob-editor-${basis}`}>
      <div className="tool-card-title">{META[basis].title}</div>
      <p className="ob-editor-sub">{META[basis].sub}</p>
      {list.map(d => (
        <DrugRow key={d.key} d={d} update={p => updateDrug(d.key, p)} remove={() => removeDrug(d.key)} />
      ))}

      <div className="ob-add">
        <select aria-label={`${META[basis].title} 추가`} value=""
          onChange={e => { if (e.target.value) addDrug(basis, e.target.value === '__custom' ? null : e.target.value); }}>
          <option value="">+ 약물 추가</option>
          {groups.map(g => (
            <optgroup key={g.group} label={g.group}>
              {g.drugs.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </optgroup>
          ))}
          <option value="__custom">직접 입력 ({basis === 'bsa' ? 'mg/m²' : 'mg/kg'})</option>
        </select>
      </div>
    </div>
  );
};

export default DrugEditor;
