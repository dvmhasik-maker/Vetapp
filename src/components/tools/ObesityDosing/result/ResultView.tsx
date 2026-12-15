import React from 'react';
import type { Basis, DrugResult, ObesityResult, Species } from '../types';
import { DRUG_BY_ID } from '../data/drugs';
import { fmt, fmtM2 } from '../logic/format';

const SECTION: Record<Basis, { title: string; formula: string }> = {
  bsa: { title: '📐 BSA 기준 (mg/m²)', formula: '총량 = 보정 BSA(m²) × mg/m² 용량' },
  kg: { title: '⚖️ 보정 체중 기준 (mg/kg)', formula: '총량 = 보정 체중(kg) × mg/kg 용량' },
};

const DrugCard: React.FC<{ r: DrugResult; corrected: boolean }> = ({ r, corrected }) => (
  <div className={`ob-res ob-res-${r.basis}`}>
    <div className="ob-res-head">
      <div>
        <div className="ob-res-name">{r.name}</div>
        <div className="ob-res-dose">{r.doseText} <span>× {r.factorText}</span></div>
      </div>
      <div className="ob-res-main">
        {r.ml !== null ? (
          <><span className="ob-res-num">{fmt(r.ml)}</span><span className="ob-res-unit">mL</span></>
        ) : (
          <><span className="ob-res-num">{fmt(r.amount)}</span><span className="ob-res-unit">{r.massUnit}</span></>
        )}
        <div className="ob-res-cap">{r.cumulative ? '1회 투여량' : '총 투여량'}</div>
      </div>
    </div>
    <div className="ob-res-meta">
      {r.ml !== null && <span>총 {fmt(r.amount)} {r.massUnit}</span>}
      {corrected && r.overPct > 0.5 && (
        <span className="ob-res-over">실제 체중 기준이면 {fmt(r.actualAmount)} {r.massUnit} (+{fmt(r.overPct)}% 과량)</span>
      )}
    </div>
    {r.alt && <div className="ob-res-alt">{r.alt}</div>}
    {r.cumulative && <div className="ob-res-alt">{r.cumulative}</div>}
    {r.reversal && <div className="ob-res-ld">{r.reversal}</div>}
    {r.note && <div className="ob-res-note">{r.note}</div>}
    {r.warnings.map((w, i) => <div key={i} className="ob-res-warn">⚠️ {w}</div>)}
  </div>
);

const ResultView: React.FC<{ result: ObesityResult; species: Species; patientName: string; bcs: number }> = ({ result, species, patientName, bcs }) => {
  const w = result.weight;
  const corrected = w.ideal < w.actual;
  const sources = Array.from(new Set(result.drugs.flatMap(r => (r.libId ? [DRUG_BY_ID[r.libId].source] : []))));

  return (
    <>
      <div className="ob-patient">
        {patientName && <strong>{patientName}</strong>}
        <span>{species === 'dog' ? '강아지' : '고양이'} · 현재 {fmt(w.actual)} kg · BCS {bcs}/9</span>
      </div>

      <div className="ob-hero">
        <div className="ob-hero-tile kg">
          <div className="ob-hero-label">⚖️ 보정 체중 <small>mg/kg 약물에 사용</small></div>
          <div className="ob-hero-val">{fmt(w.ideal)}<small> kg</small></div>
          <div className="ob-hero-sub">
            {w.idealSource === 'manual' ? '직접 입력한 이상체중' : w.idealSource === 'bcs' ? `BCS ${bcs} 추정 이상체중` : '보정 없음 (실제 체중)'}
            {corrected && ` · 초과체중 ${fmt(w.excessPct)}%`}
          </div>
        </div>
        <div className="ob-hero-tile bsa">
          <div className="ob-hero-label">📐 보정 BSA <small>mg/m² 약물에 사용</small></div>
          <div className="ob-hero-val">{fmtM2(w.bsaIdeal)}<small> m²</small></div>
          <div className="ob-hero-sub">
            보정 체중으로 계산{corrected && ` · 실제 체중 기준 ${fmtM2(w.bsaActual)} m² (+${fmt(w.bsaDiffPct)}%)`}
          </div>
        </div>
      </div>

      {w.warnings.map((t, i) => <div key={i} className="ob-alert">⚠️ {t}</div>)}

      {result.drugs.length === 0 && <p className="ob-empty">왼쪽에서 약물을 추가하면 총 투여량이 계산됩니다.</p>}

      {(['bsa', 'kg'] as Basis[]).map(b => {
        const list = result.drugs.filter(r => r.basis === b);
        if (list.length === 0) return null;
        return (
          <div key={b} className={`ob-section ob-section-${b}`}>
            <div className="ob-section-head">
              <span>{SECTION[b].title}</span>
              <small>{SECTION[b].formula}</small>
            </div>
            {list.map(r => <DrugCard key={r.key} r={r} corrected={corrected} />)}
          </div>
        );
      })}

      {sources.length > 0 && <p className="ob-small">용량 출처: {sources.join(' · ')}</p>}
    </>
  );
};

export default ResultView;
