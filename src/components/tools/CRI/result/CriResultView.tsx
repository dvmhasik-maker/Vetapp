import React from 'react';
import type { CriResult } from '../types';
import { DRUG_BY_ID } from '../data/drugs';
import { fmt } from '../logic/units';
import { useText } from '../../../../i18n/lang';
import { CRI_TEXT, SOURCE_EN } from '../i18n';

const CriResultView: React.FC<{ result: CriResult; weight: string; species: 'dog' | 'cat' }> = ({ result, weight, species }) => {
  const t = useText(CRI_TEXT);
  const en = t === CRI_TEXT.en;
  const isBag = result.method === 'bag';
  const sources = Array.from(new Set(result.drugs.flatMap(r => (r.libId ? [DRUG_BY_ID[r.libId].source] : []))))
    .map(s => (en ? SOURCE_EN[s] ?? s : s));

  return (
    <>
      <div className="cri-hero">
        <div className="cri-hero-label">{isBag ? t.methodName.bag : t.methodName.syringe} · {t.weightLabel} {weight} kg</div>
        <div className="cri-hero-grid">
          <div><span>{isBag ? t.bagVol : t.syringeVol}</span><strong>{fmt(result.containerMl)} mL</strong></div>
          <div><span>{isBag ? t.fluidRateShort : t.pumpRateShort}</span><strong>{fmt(result.rateMlH)} mL/h</strong></div>
          <div><span>{t.duration}</span><strong>{fmt(result.durationH)} h</strong></div>
          {!isBag && <div><span>{t.diluent}</span><strong>{fmt(result.diluentMl)} mL</strong></div>}
        </div>
      </div>

      {result.warnings.map((w, i) => <div key={i} className="cri-alert">⚠️ {w}</div>)}

      {result.drugs.length === 0 && <p className="cri-empty">{t.addDrugsForResult}</p>}
      {result.drugs.map(d => (
        <div className="cri-res" key={d.key}>
          <div className="cri-res-head">
            <div>
              <div className="cri-res-name">{d.name}</div>
              <div className="cri-res-dose">{fmt(d.dose)} {d.doseUnit} <span>{d.altDose}</span></div>
            </div>
            <div className="cri-res-main">
              <span className="cri-res-num">{fmt(d.drugMl)}</span><span className="cri-res-unit">mL</span>
              <div className="cri-res-cap">{isBag ? t.capBag : t.capSyringe}</div>
            </div>
          </div>
          <div className="cri-res-meta">
            <span>{t.total} {d.totalAmount}</span>
            <span>{t.afterDilution} {d.finalConc}</span>
            <span>{t.neat} {d.neatRate}</span>
          </div>
          {d.loading && (
            <div className="cri-res-ld"><b>{t.loading}</b>{d.loading.map((l, i) => <div key={i}>{l}</div>)}</div>
          )}
          {d.note && <div className="cri-res-note">{(d.libId && en ? t.notes[d.libId]?.[species] : undefined) ?? d.note}</div>}
          {d.warnings.map((w, i) => <div key={i} className="cri-res-warn">⚠️ {w}</div>)}
        </div>
      ))}

      <p className="cri-small">
        {isBag ? t.bagExplain : t.syringeExplain}
      </p>
      {sources.length > 0 && <p className="cri-small">{t.rangeSource} {sources.join(' · ')}</p>}
    </>
  );
};

export default CriResultView;
