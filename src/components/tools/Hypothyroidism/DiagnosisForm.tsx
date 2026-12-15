import React from 'react';
import { Search, Camera } from 'lucide-react';
import { Mode, PatientData, ValueData } from './types';
import { useText } from '../../../i18n/lang';
import { HYPO_TEXT } from './i18n';

interface DiagnosisFormProps {
  mode: Mode;
  patient: PatientData;
  values: ValueData;
  handlePatientChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  handleValueChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  executeAnalysis: () => void;
  saveImg: (targetType: 'input' | 'result') => void;
  patientCardRef: React.RefObject<HTMLDivElement>;
  inputPanelRef: React.RefObject<HTMLDivElement>;
  result: boolean;
}

const DiagnosisForm: React.FC<DiagnosisFormProps> = ({
  mode,
  patient,
  values,
  handlePatientChange,
  handleValueChange,
  executeAnalysis,
  saveImg,
  patientCardRef,
  inputPanelRef,
  result
}) => {
  const t = useText(HYPO_TEXT);
  return (
    <>
      <div className="tool-card-container" ref={patientCardRef}>
        <div className="tool-card-title">{t.patient}</div>
        <div className="patient-grid">
          <div className="pf"><label>{t.name}</label><input type="text" id="pt_name" value={patient.name} onChange={handlePatientChange} placeholder={t.namePh} /></div>
          <div className="pf"><label>{t.breed}</label><input type="text" id="pt_breed" value={patient.breed} onChange={handlePatientChange} placeholder={t.breedPh} /></div>
          <div className="pf">
            <label>{t.sex}</label>
            <select id="pt_sex" value={patient.sex} onChange={handlePatientChange}>
              <option value="">{t.select}</option>
              {Object.entries(t.sexes).map(([v, label]) => <option key={v} value={v}>{label}</option>)}
            </select>
          </div>
          <div className="pf"><label>{t.age}</label><input type="text" id="pt_age" value={patient.age} onChange={handlePatientChange} placeholder={t.agePh} /></div>
        </div>
      </div>

      <div className="tool-card-container" ref={inputPanelRef}>
        <div className="tool-card-title">
          {mode === 'diag' ? t.inputDiag : t.inputManage}
        </div>

        <div className="cat-title">{t.sec1}</div>
        <div className="patient-grid" style={{ marginBottom: '15px' }}>
          <div className="pf">
            <label>Total T4 <span className="unit-text">{t.t4Ref}</span></label>
            <input type="number" id="val_t4" step="0.1" inputMode="decimal" value={values.t4} onChange={handleValueChange} placeholder={t.t4Ph} />
          </div>
          <div className="pf">
            <label>TSH <span className="unit-text">{t.tshRef}</span></label>
            <input type="number" id="val_tsh" step="0.01" inputMode="decimal" value={values.tsh} onChange={handleValueChange} placeholder={t.tshPh} />
          </div>
        </div>

        {mode === 'diag' ? (
          <div id="section-symptom-diag">
            <div className="cat-title">{t.sec2Diag}</div>
            <div className="pair-grid">
              <label className={`chk-label ${values.diagSymptom === '있음' ? 'checked' : ''}`}>
                <input type="radio" name="diag_symptom" value="있음" checked={values.diagSymptom === '있음'} onChange={handleValueChange} /> {t.symYes}
              </label>
              <label className={`chk-label ${values.diagSymptom === '없음' ? 'checked' : ''}`}>
                <input type="radio" name="diag_symptom" value="없음" checked={values.diagSymptom === '없음'} onChange={handleValueChange} /> {t.symNo}
              </label>
            </div>
          </div>
        ) : (
          <div id="section-symptom-manage">
            <div className="cat-title">{t.sec2Manage}</div>
            <div className="pair-grid">
              <label className={`chk-label ${values.manageSymptom === '개선됨' ? 'checked' : ''}`}>
                <input type="radio" name="manage_symptom" value="개선됨" checked={values.manageSymptom === '개선됨'} onChange={handleValueChange} /> {t.improved}
              </label>
              <label className={`chk-label ${values.manageSymptom === '개선안됨' ? 'checked' : ''}`}>
                <input type="radio" name="manage_symptom" value="개선안됨" checked={values.manageSymptom === '개선안됨'} onChange={handleValueChange} /> {t.notImproved}
              </label>
            </div>
          </div>
        )}

        <div className="action-area-common">
          <button className="btn-primary-action" onClick={executeAnalysis}>
            <Search size={20} /> {t.analyze}
          </button>
          {result && (
            <button className="btn-secondary-action" onClick={() => saveImg('result')}>
              <Camera size={20} /> {t.saveImg}
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default DiagnosisForm;
