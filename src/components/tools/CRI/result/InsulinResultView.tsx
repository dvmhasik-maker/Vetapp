import React from 'react';
import type { InsulinResult } from '../types';
import { INSULIN } from '../data/drugs';
import { fmt } from '../logic/units';
import { useText } from '../../../../i18n/lang';
import { CRI_TEXT } from '../i18n';

const InsulinResultView: React.FC<{ result: InsulinResult; weight: string; species: 'dog' | 'cat' }> = ({ result, weight, species }) => {
  const t = useText(CRI_TEXT);
  return (
  <>
    <div className="cri-hero">
      <div className="cri-hero-label">DKA Regular insulin CRI · {t.species[species]} {weight} kg</div>
      <div className="cri-hero-grid">
        <div><span>{t.ins.insulin(result.perKg)}</span><strong>{fmt(result.units)} U</strong></div>
        <div><span>{t.ins.insulinMl}</span><strong className="cri-hero-hl">{fmt(result.insulinMl)} mL</strong></div>
        <div><span>{t.ins.diluent}</span><strong>0.9% NaCl {INSULIN.diluentMl} mL</strong></div>
      </div>
    </div>

    <div className="cri-res">
      <div className="cri-res-name" style={{ marginBottom: 8 }}>{t.ins.byBg}</div>
      <div className="cri-table-scroll">
        <table className="cri-table">
          <thead><tr><th>{t.ins.bg}</th><th>{t.ins.rate}</th><th>{t.ins.dextrose}</th><th>U/kg/h</th></tr></thead>
          <tbody>
            {result.rows.map(r => (
              <tr key={r.bg}><td>{r.bg}</td><td className="cri-strong">{r.rate}</td><td>{r.dextrose}</td><td>{r.uPerKgH}</td></tr>
            ))}
            <tr><td>{INSULIN.stopRow.bg}</td><td colSpan={3}>{t.ins.stop}</td></tr>
          </tbody>
        </table>
      </div>
      <ul className="cri-list">
        {t.ins.tips.map(tip => <li key={tip}>{tip}</li>)}
      </ul>
    </div>
    <p className="cri-small">{t.ins.source} {INSULIN.source}</p>
  </>
  );
};

export default InsulinResultView;
