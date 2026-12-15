import React from 'react';
import { AnalysisResult, PatientData, ValueData, Mode } from './types';
import { useText } from '../../../i18n/lang';
import { HYPO_TEXT } from './i18n';

interface ResultViewProps {
  result: AnalysisResult;
  patient: PatientData;
  values: ValueData;
  mode: Mode;
  resultRef: React.RefObject<HTMLDivElement>;
}

const ResultView: React.FC<ResultViewProps> = ({
  result,
  patient,
  values,
  mode,
  resultRef
}) => {
  const t = useText(HYPO_TEXT);
  return (
    <div className="tool-card-container result-card" ref={resultRef}>
      <div className="tool-card-title">{t.resultTitle}</div>
      <div id="result-body">
        <div className="result-container">
          <div className="patient-bar">
            <span><strong>{t.patientLabel} ({result.modeLabel})</strong></span>
            <span>{t.name}: <strong>{patient.name || '-'}</strong></span>
            <span>{t.breed}: {patient.breed || '-'}</span>
            <span>{t.sex}: {(patient.sex && t.sexes[patient.sex]) || patient.sex || '-'}</span>
            <span>{t.age}: {patient.age || '-'}</span>
            <span style={{ marginLeft: 'auto', color: '#aaa', fontSize: '.8rem' }}>📅 {result.today}</span>
          </div>

          <div className="input-summary">
            <strong>{t.summary(mode === 'diag')}</strong><br />
            {t.testResult} Total T4 = <b>{values.t4} μg/dL</b>, TSH = <b>{values.tsh} ng/mL</b><br />
            {mode === 'diag' ? (
              <>{t.symptomRow} <b>{t.symValue[values.diagSymptom]}</b></>
            ) : (
              <>{t.improvedRow} <span style={{ color: values.manageSymptom === '개선됨' ? '#1e8c4e' : '#c0392b', fontWeight: 'bold' }}>{t.symValue[values.manageSymptom]}</span></>
            )}
          </div>

          <div className={`result-box ${result.resultClass}`}>
            <div className="result-header">{result.title}</div>
            <div className="action-message">{result.actionMsg}</div>
            <div className="result-guideline">{result.guideHtml}</div>
          </div>
          
          <div className="ref-label">{t.disclaimer}</div>
        </div>
      </div>
    </div>
  );
};

export default ResultView;
