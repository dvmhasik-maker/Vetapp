import React from 'react';
import type { InsulinResult } from '../types';
import { INSULIN } from '../data/drugs';
import { fmt } from '../logic/units';

const InsulinResultView: React.FC<{ result: InsulinResult; weight: string; species: 'dog' | 'cat' }> = ({ result, weight, species }) => (
  <>
    <div className="cri-hero">
      <div className="cri-hero-label">DKA Regular insulin CRI · {species === 'dog' ? '강아지' : '고양이'} {weight} kg</div>
      <div className="cri-hero-grid">
        <div><span>인슐린 ({result.perKg} U/kg)</span><strong>{fmt(result.units)} U</strong></div>
        <div><span>인슐린 원액</span><strong className="cri-hero-hl">{fmt(result.insulinMl)} mL</strong></div>
        <div><span>희석액</span><strong>0.9% NaCl {INSULIN.diluentMl} mL</strong></div>
      </div>
    </div>

    <div className="cri-res">
      <div className="cri-res-name" style={{ marginBottom: 8 }}>혈당별 주입 속도</div>
      <div className="cri-table-scroll">
        <table className="cri-table">
          <thead><tr><th>혈당 (mg/dL)</th><th>속도 (mL/h)</th><th>덱스트로스</th><th>U/kg/h</th></tr></thead>
          <tbody>
            {result.rows.map(r => (
              <tr key={r.bg}><td>{r.bg}</td><td className="cri-strong">{r.rate}</td><td>{r.dextrose}</td><td>{r.uPerKgH}</td></tr>
            ))}
            <tr><td>{INSULIN.stopRow.bg}</td><td colSpan={3}>{INSULIN.stopRow.text}</td></tr>
          </tbody>
        </table>
      </div>
      <ul className="cri-list">
        <li>혈당은 1–2시간마다 측정해 속도와 덱스트로스 농도를 조정</li>
        <li>뇌부종 예방을 위해 혈당이 시간당 50–100 mg/dL보다 빠르게 떨어지지 않도록</li>
      </ul>
    </div>
    <p className="cri-small">출처: {INSULIN.source}</p>
  </>
);

export default InsulinResultView;
