import React from 'react';
import type { CriResult } from '../types';
import { DRUG_BY_ID } from '../data/drugs';
import { fmt } from '../logic/units';

const CriResultView: React.FC<{ result: CriResult; weight: string }> = ({ result, weight }) => {
  const isBag = result.method === 'bag';
  const sources = Array.from(new Set(result.drugs.flatMap(r => (r.libId ? [DRUG_BY_ID[r.libId].source] : []))));

  return (
    <>
      <div className="cri-hero">
        <div className="cri-hero-label">{isBag ? '수액 백 첨가' : '시린지 펌프'} · 체중 {weight} kg</div>
        <div className="cri-hero-grid">
          <div><span>{isBag ? '백 용량' : '희석 총량'}</span><strong>{fmt(result.containerMl)} mL</strong></div>
          <div><span>{isBag ? '수액 속도' : '펌프 속도'}</span><strong>{fmt(result.rateMlH)} mL/h</strong></div>
          <div><span>소진 시간</span><strong>{fmt(result.durationH)} h</strong></div>
          {!isBag && <div><span>희석액 (생리식염수 등)</span><strong>{fmt(result.diluentMl)} mL</strong></div>}
        </div>
      </div>

      {result.warnings.map((w, i) => <div key={i} className="cri-alert">⚠️ {w}</div>)}

      {result.drugs.length === 0 && <p className="cri-empty">약물을 추가하면 결과가 표시됩니다.</p>}
      {result.drugs.map(d => (
        <div className="cri-res" key={d.key}>
          <div className="cri-res-head">
            <div>
              <div className="cri-res-name">{d.name}</div>
              <div className="cri-res-dose">{fmt(d.dose)} {d.doseUnit} <span>{d.altDose}</span></div>
            </div>
            <div className="cri-res-main">
              <span className="cri-res-num">{fmt(d.drugMl)}</span><span className="cri-res-unit">mL</span>
              <div className="cri-res-cap">{isBag ? '백에 첨가할 원액' : '시린지에 넣을 원액'}</div>
            </div>
          </div>
          <div className="cri-res-meta">
            <span>총 {d.totalAmount}</span>
            <span>희석 후 {d.finalConc}</span>
            <span>원액 직접 주입 시 {d.neatRate}</span>
          </div>
          {d.loading && (
            <div className="cri-res-ld"><b>부하용량 (천천히 IV)</b>{d.loading.map((l, i) => <div key={i}>{l}</div>)}</div>
          )}
          {d.note && <div className="cri-res-note">{d.note}</div>}
          {d.warnings.map((w, i) => <div key={i} className="cri-res-warn">⚠️ {w}</div>)}
        </div>
      ))}

      <p className="cri-small">
        {isBag
          ? '원액 첨가량은 백이 소진되는 시간 동안 목표 용량이 들어가도록 계산합니다. 수액 속도를 바꾸면 약물 용량도 함께 바뀝니다.'
          : '시린지에 원액을 넣고 희석액으로 총량을 맞춘 뒤 펌프 속도로 주입합니다.'}
      </p>
      {sources.length > 0 && <p className="cri-small">권장 범위 출처: {sources.join(' · ')}</p>}
    </>
  );
};

export default CriResultView;
