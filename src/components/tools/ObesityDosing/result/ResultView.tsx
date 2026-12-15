import React from 'react';
import type { Basis, DrugResult, ObesityResult, Species } from '../types';
import { DRUG_BY_ID } from '../data/drugs';
import { getDrug } from '../data/drugs.en';
import { useLang } from '../../../../i18n/lang';
import { OBESITY_TEXT } from '../i18n';
import { fmt, fmtM2 } from '../logic/format';

const DrugCard: React.FC<{ r: DrugResult; corrected: boolean }> = ({ r, corrected }) => {
  const t = OBESITY_TEXT[useLang()];
  return (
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
        <div className="ob-res-cap">{r.cumulative ? t.capOnce : t.capTotal}</div>
      </div>
    </div>
    <div className="ob-res-meta">
      {r.ml !== null && <span>{t.totalAmount(`${fmt(r.amount)} ${r.massUnit}`)}</span>}
      {corrected && r.overPct > 0.5 && (
        <span className="ob-res-over">{t.over(`${fmt(r.actualAmount)} ${r.massUnit}`, fmt(r.overPct))}</span>
      )}
    </div>
    {r.alt && <div className="ob-res-alt">{r.alt}</div>}
    {r.cumulative && <div className="ob-res-alt">{r.cumulative}</div>}
    {r.reversal && <div className="ob-res-ld">{r.reversal}</div>}
    {r.note && <div className="ob-res-note">{r.note}</div>}
    {r.warnings.map((w, i) => <div key={i} className="ob-res-warn">⚠️ {w}</div>)}
  </div>
  );
};

const ResultView: React.FC<{ result: ObesityResult; species: Species; patientName: string; bcs: number }> = ({ result, species, patientName, bcs }) => {
  const lang = useLang();
  const t = OBESITY_TEXT[lang];
  const SECTION = t.section;
  const w = result.weight;
  const corrected = w.ideal < w.actual;
  const sources = Array.from(new Set(result.drugs.flatMap(r => (r.libId && DRUG_BY_ID[r.libId] ? [getDrug(r.libId, lang).source] : []))));

  return (
    <>
      <div className="ob-patient">
        {patientName && <strong>{patientName}</strong>}
        <span>{t.patientLine(t.species[species], fmt(w.actual), bcs)}</span>
      </div>

      <div className="ob-hero">
        <div className="ob-hero-tile kg">
          <div className="ob-hero-label">{t.heroKg} <small>{t.heroKgSub}</small></div>
          <div className="ob-hero-val">{fmt(w.ideal)}<small> kg</small></div>
          <div className="ob-hero-sub">
            {w.idealSource === 'manual' ? t.idealManual : w.idealSource === 'bcs' ? t.idealBcs(bcs) : t.idealNone}
            {corrected && t.excess(fmt(w.excessPct))}
          </div>
        </div>
        <div className="ob-hero-tile bsa">
          <div className="ob-hero-label">{t.heroBsa} <small>{t.heroBsaSub}</small></div>
          <div className="ob-hero-val">{fmtM2(w.bsaIdeal)}<small> m²</small></div>
          <div className="ob-hero-sub">
            {t.bsaFromIdeal}{corrected && t.bsaActual(fmtM2(w.bsaActual), fmt(w.bsaDiffPct))}
          </div>
        </div>
      </div>

      {w.warnings.map((t, i) => <div key={i} className="ob-alert">⚠️ {t}</div>)}

      {result.drugs.length === 0 && <p className="ob-empty">{t.addForResult}</p>}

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

      {sources.length > 0 && <p className="ob-small">{t.sources} {sources.join(' · ')}</p>}
    </>
  );
};

export default ResultView;
