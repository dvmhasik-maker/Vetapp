import React from 'react';
import type { CatAnalysis, StageCode } from '../types';
import { SEVERITY_LABEL } from '../structure';
import { useTr } from '../../ui';

const STAGE_CLASS: Record<StageCode, string> = {
  A: 'stg-a', B1: 'stg-b1', B2: 'stg-b2', C: 'stg-c', D: 'stg-d', EQUIVOCAL: 'stg-eq', NONE: 'stg-none',
};

const WALL_LABEL = { normal: '정상 (< 5 mm)', equivocal: '회색지대 (5–6 mm)', hypertrophy: '비대 (≥ 6 mm)', unknown: '미측정' };

/** 표현형 + 병기 + 핵심 구조 요약 */
const DiagnosisSummary: React.FC<{ a: CatAnalysis }> = ({ a }) => {
  const tr = useTr();
  return (
  <>
    <div className="cat-summary">
      <div className="cat-summary-card">
        <div className="cat-summary-kicker">{tr('표현형')}</div>
        <div className="cat-summary-main">{a.phenotype.label}</div>
        <p className="cat-summary-desc">{a.phenotype.description}</p>
        {a.phenotype.notes.length > 0 && (
          <ul className="cat-notes">
            {a.phenotype.notes.map((n, i) => <li key={i}>{n}</li>)}
          </ul>
        )}
      </div>

      <div className={`cat-summary-card cat-stage ${STAGE_CLASS[a.stage.code]}`}>
        <div className="cat-summary-kicker">{tr('ACVIM 병기')}</div>
        <div className="cat-summary-main">{a.stage.label}</div>
        <ul className="cat-notes">
          {a.stage.reasons.map((r, i) => <li key={i}>{r}</li>)}
        </ul>
      </div>
    </div>

    <div className="cat-chips">
      <span className={`cat-chip wall-${a.wall.category}`}>
        {tr('LV 벽두께')} {a.wall.maxMm > 0 ? `${a.wall.maxMm.toFixed(1)} mm` : ''} · {tr(WALL_LABEL[a.wall.category])}
        {a.wall.basis === 'M-mode' && ' (M-mode)'}
      </span>
      <span className={`cat-chip la-${a.la.severity}`}>{tr('좌심방')} · {tr(SEVERITY_LABEL[a.la.severity])}</span>
      <span className={`cat-chip ${a.diastolic.abnormal ? 'warn' : ''}`}>{tr('이완기능')} · {a.diastolic.pattern}</span>
      {a.phenotype.lvotGradient > 0 && (
        <span className={`cat-chip ${a.phenotype.lvoto ? 'warn' : ''}`}>
          {tr('LVOT 압력차')} {a.phenotype.lvotGradient.toFixed(0)} mmHg
        </span>
      )}
    </div>

    {a.flags.length > 0 && (
      <div className="cat-flags">
        {a.flags.map((f, i) => <div key={i}>⚠️ {f}</div>)}
      </div>
    )}
  </>
  );
};

export default DiagnosisSummary;
