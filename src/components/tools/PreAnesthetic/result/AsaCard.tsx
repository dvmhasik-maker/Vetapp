import React from 'react';
import type { AsaGrade, AsaResult } from '../types';
import { ASA_LABEL, ASA_ROMAN } from '../logic/asa';
import { useTr } from '../ui';

interface Props {
  asa: AsaResult;
  override: AsaGrade | null;
  setOverride: (g: AsaGrade | null) => void;
}

const GRADES: AsaGrade[] = [1, 2, 3, 4, 5];

const AsaCard: React.FC<Props> = ({ asa, override, setOverride }) => {
  const tr = useTr();
  const final = override ?? asa.grade;
  const suffix = asa.emergency ? 'E' : '';

  return (
    <div className={`pa-asa asa-${final}`}>
      <div className="pa-asa-head">
        <div>
          <div className="pa-kicker">{tr('ASA 신체상태 등급')}</div>
          <div className="pa-asa-grade">ASA {ASA_ROMAN[final]}{suffix}</div>
          <div className="pa-asa-label">{tr(ASA_LABEL[final])}{asa.emergency ? tr(' · 응급') : ''}</div>
          {override !== null && override !== asa.grade && (
            <div className="pa-asa-note">{tr('수의사 조정 (자동 제안: ASA ')}{ASA_ROMAN[asa.grade]}{suffix})</div>
          )}
        </div>
        <div className="pa-asa-override" data-html2canvas-ignore="true">
          <label htmlFor="pa_asa_override">{tr('최종 등급')}</label>
          <select
            id="pa_asa_override"
            value={override ?? ''}
            onChange={e => setOverride(e.target.value ? (Number(e.target.value) as AsaGrade) : null)}
          >
            <option value="">{tr('자동 제안')} ({ASA_ROMAN[asa.grade]})</option>
            {GRADES.map(g => (
              <option key={g} value={g}>ASA {ASA_ROMAN[g]}</option>
            ))}
          </select>
        </div>
      </div>
      <ul className="pa-reasons">
        {asa.reasons.map((r, i) => (
          <li key={i}><span className="pa-reason-grade">{ASA_ROMAN[r.grade]}</span>{r.text}</li>
        ))}
      </ul>
    </div>
  );
};

export default AsaCard;
