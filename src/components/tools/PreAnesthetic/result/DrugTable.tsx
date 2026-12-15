import React from 'react';
import type { EmergencyDrugRow } from '../types';
import { useTr } from '../ui';

interface Props {
  drugs: EmergencyDrugRow[];
  defib: string[];
  weight: number;
  name: string;
  drugRef: React.RefObject<HTMLDivElement>;
}

const Rows: React.FC<{ rows: EmergencyDrugRow[] }> = ({ rows }) => (
  <>
    {rows.map(d => (
      <tr key={d.drug}>
        <td className="pa-drug">
          {d.drug}
          <span className="pa-drug-ind">{d.indication}</span>
          <span className="pa-drug-dose-m">{d.dose} · {d.concentration}</span>
        </td>
        <td className="pa-drug-dose">{d.dose}<span className="pa-drug-conc">{d.concentration}</span></td>
        <td className="pa-drug-amt">{d.amount}</td>
        <td className="pa-drug-vol">
          {d.volume ? (<><span className="pa-vol-num">{d.volume}</span><span className="pa-vol-unit">mL</span></>) : '-'}
        </td>
      </tr>
    ))}
  </>
);

const DrugTable: React.FC<Props> = ({ drugs, defib, weight, name, drugRef }) => {
  const tr = useTr();
  return (
  <div className="pa-panel" ref={drugRef}>
    <h4>{tr('응급약 용량')} <span className="pa-sub-inline">{name ? `${name} · ` : ''}{tr('체중')} {weight} kg</span></h4>
    <div className="pa-table-scroll">
      <table className="pa-drug-table">
        <thead>
          <tr><th>{tr('약물 · 적응증')}</th><th className="pa-drug-dose">{tr('용량 · 농도')}</th><th>{tr('투여량')}</th><th>{tr('주입량')}</th></tr>
        </thead>
        <tbody>
          <tr className="pa-drug-group"><td colSpan={4}>{tr('CPR 약물')}</td></tr>
          <Rows rows={drugs.filter(d => d.group === 'cpr')} />
          <tr className="pa-drug-group"><td colSpan={4}>{tr('길항제')}</td></tr>
          <Rows rows={drugs.filter(d => d.group === 'reversal')} />
        </tbody>
      </table>
    </div>
    {defib.length > 0 && (
      <>
        <div className="pa-defib-title">{tr('제세동')}</div>
        <ul className="pa-fast-notes">{defib.map((t, i) => <li key={i}>{t}</li>)}</ul>
      </>
    )}
    <p className="pa-small">
      {tr('RECOVER 2024 CPR 가이드라인 기준 (MSD Veterinary Manual 표). 주입량은 표시된 농도 기준이므로 병원 보유 제제의 농도를 꼭 확인하세요.')}
    </p>
  </div>
  );
};

export default DrugTable;
