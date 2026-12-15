import React from 'react';
import { NeuroResult, PatientData } from './types';
import { useText } from '../../../i18n/lang';
import { NEURO_TEXT } from './i18n';

interface NeuroResultViewProps {
  result: NeuroResult;
  patient: PatientData;
  resultRef: React.RefObject<HTMLDivElement>;
}

const NeuroResultView: React.FC<NeuroResultViewProps> = ({ result, patient, resultRef }) => {
  const t = useText(NEURO_TEXT);
  return (
    <div className="result-col" ref={resultRef}>
      <div className="tool-card-container">
        <div className="tool-card-title">{t.resultTitle}</div>
        
        <div className="patient-bar">
          <span><strong>{t.patientLabel}</strong></span>
          <span>{t.name}: <strong>{patient.name || '-'}</strong></span>
          <span>{t.breed}: {patient.breed || '-'}</span>
          <span>{t.sex}: {(patient.sex && t.sexes[patient.sex]) || patient.sex || '-'}</span>
          <span>{t.age}: {patient.age || '-'}</span>
          <span style={{ marginLeft: 'auto', color: '#aaa', fontSize: '.8rem' }}>📅 {result.date}</span>
        </div>

        <div className="input-summary">
          <strong>{t.summary(result.selectedSymptoms.length)}</strong>
          <ul>
            {result.selectedSymptoms.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>

        <h3>{t.ranking}</h3>
        <div className="score-rank-box">
          {result.topRanks.map((rg, idx) => {
            const rankIdx = idx + 1;
            const rankClass = rankIdx <= 3 ? `top-${rankIdx}` : 'rank-normal';
            const icon = t.rankIcon[Math.min(rankIdx, 4) - 1];
            
            return (
              <div key={idx} className={`rank-item ${rankClass}`}>
                <div className="rank-header">
                  <span className="rank-title">{icon} <strong>{rg.name}</strong></span>
                  <span className="rank-score">{t.match(rg.pct, rg.score, result.totalInteractions)}</span>
                </div>
                <div className="progress-bg">
                  <div className="progress-bar" style={{ width: `${rg.pct}%` }}></div>
                </div>
                <div className="matched-reasons"><strong>{t.related}</strong> {rg.matches.join(', ')}</div>
              </div>
            );
          })}
          
          {result.topRanks.length === 0 && (
            <p style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
              {t.none}
            </p>
          )}
        </div>

        <div className="ref-label">
          {t.disclaimer}
        </div>
      </div>

      <style>{`
        .patient-bar {
          background: #f0f7ff; border-left: 4px solid var(--secondary-color);
          border-radius: 8px; padding: 10px 14px; margin-bottom: 14px;
          font-size: .88rem; color: #333; display: flex; flex-wrap: wrap; gap: 4px 20px;
        }
        .patient-bar strong { color: var(--secondary-color); }

        .input-summary {
          background: #f8f9fa; border-radius: 8px; padding: 12px 16px;
          margin-bottom: 20px; font-size: .88rem; color: #444; border: 1px solid #e2e8f0;
        }
        .input-summary ul { margin-left: 18px; margin-top: 6px; line-height: 1.5; }

        .score-rank-box { margin-top: 16px; display: flex; flex-direction: column; gap: 10px; }
        .rank-item {
          background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px;
          display: flex; flex-direction: column; gap: 8px;
        }
        .rank-item.top-1 { border-left: 6px solid #c0392b; background: #fff5f5; }
        .rank-item.top-2 { border-left: 6px solid #d4700a; background: #fffaf0; }
        .rank-item.top-3 { border-left: 6px solid #1e8c4e; background: #f0fdf4; }
        
        .rank-header { display: flex; justify-content: space-between; align-items: center; font-weight: 700; gap: 10px; }
        .rank-title { font-size: 1.05rem; color: #1e293b; }
        .top-1 .rank-title { color: #c0392b; }
        .rank-score { font-size: 1rem; color: #0f172a; }

        .progress-bg { background: #e2e8f0; height: 8px; border-radius: 999px; width: 100%; overflow: hidden; }
        .progress-bar { height: 100%; border-radius: 999px; transition: width 0.3s; }
        .top-1 .progress-bar { background: #c0392b; }
        .top-2 .progress-bar { background: #d4700a; }
        .top-3 .progress-bar { background: #1e8c4e; }
        .rank-normal .progress-bar { background: #4a5568; }
        
        .matched-reasons { font-size: .82rem; color: #64748b; line-height: 1.4; }

        .ref-label { font-size: .75rem; color: #aaa; text-align: right; margin-top: 16px; font-style: italic; line-height: 1.5; }

        @media (max-width: 768px) {
          .rank-header { flex-direction: column; align-items: flex-start; }
          .patient-bar { flex-direction: column; gap: 6px; }
        }
      `}</style>
    </div>
  );
};

export default NeuroResultView;
