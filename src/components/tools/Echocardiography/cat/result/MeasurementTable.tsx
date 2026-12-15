import React from 'react';
import type { MeasurementRow } from '../types';
import SourceTag from './SourceTag';
import { useTr } from '../../ui';

const fmt = (n: number) => {
  if (!isFinite(n)) return '-';
  if (Math.abs(n) >= 100) return n.toFixed(0);
  return Number.isInteger(n) ? n.toString() : n.toFixed(2);
};

const rangeLabel = (r: MeasurementRow) => {
  if (r.min !== undefined && r.max !== undefined) return `${fmt(r.min)} ~ ${fmt(r.max)}`;
  if (r.min !== undefined) return `≥ ${fmt(r.min)}`;
  if (r.max !== undefined) return `≤ ${fmt(r.max)}`;
  return '-';
};

const status = (r: MeasurementRow): 'lo' | 'hi' | 'ok' | 'na' => {
  if (r.measured === null) return 'na';
  if (r.min === undefined && r.max === undefined) return 'na';
  if (r.min !== undefined && r.measured < r.min) return 'lo';
  if (r.max !== undefined && r.measured > r.max) return 'hi';
  return 'ok';
};

/** 입력된 측정값만 그룹별로 표시 */
const MeasurementTable: React.FC<{ rows: MeasurementRow[] }> = ({ rows }) => {
  const tr = useTr();
  const filled = rows.filter(r => r.measured !== null);
  if (!filled.length) return null;
  const groups = Array.from(new Set(filled.map(r => r.group)));

  return (
    <div className="cat-panel">
      <h4>{tr('측정값')}</h4>
      <div className="cat-table-scroll">
        <table className="cat-table">
          <thead>
            <tr><th>{tr('항목')}</th><th>{tr('정상 기준')}</th><th>{tr('측정값')}</th></tr>
          </thead>
          <tbody>
            {groups.map(g => (
              <React.Fragment key={g}>
                <tr className="cat-table-group"><td colSpan={3}>{g}</td></tr>
                {filled.filter(r => r.group === g).map(r => (
                  <tr key={r.id}>
                    <td>{r.label}{r.unit ? <span className="cat-unit"> ({r.unit})</span> : null}</td>
                    <td>{rangeLabel(r)} <SourceTag source={r.source} /></td>
                    <td className={`val-${status(r)}`}>{fmt(r.measured!)}</td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <p className="cat-small">{tr('파랑 = 기준 미만 · 빨강 = 기준 초과 · 회색 = 참고값 없음')}</p>
    </div>
  );
};

export default MeasurementTable;
