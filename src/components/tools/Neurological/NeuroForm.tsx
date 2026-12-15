import React from 'react';
import { ClipboardList, Camera } from 'lucide-react';
import { PatientData } from './types';
import { symptomData } from './data';
import { useLang } from '../../../i18n/lang';
import { NEURO_TEXT } from './i18n';
import { symptomText } from './data.en';

interface NeuroFormProps {
  patient: PatientData;
  setPatient: (p: PatientData) => void;
  selectedSymptomIds: string[];
  toggleSymptom: (id: string) => void;
  localizeLesion: () => void;
  resetSigns: () => void;
  saveImg?: () => void;
  result: boolean;
}

const NeuroForm: React.FC<NeuroFormProps> = ({
  patient,
  setPatient,
  selectedSymptomIds,
  toggleSymptom,
  localizeLesion,
  saveImg,
  result
}) => {
  const lang = useLang();
  const t = NEURO_TEXT[lang];
  return (
    <div className="input-col">
      {/* Patient Info */}
      <div className="tool-card-container">
        <div className="tool-card-title">{t.patient}</div>
        <div className="patient-grid">
          <div className="pf"><label>{t.name}</label><input type="text" id="pt_name" value={patient.name} onChange={(e) => setPatient({...patient, name: e.target.value})} placeholder={t.namePh} /></div>
          <div className="pf"><label>{t.breed}</label><input type="text" id="pt_breed" value={patient.breed} onChange={(e) => setPatient({...patient, breed: e.target.value})} placeholder={t.breedPh} /></div>
          <div className="pf">
            <label>{t.sex}</label>
            <select id="pt_sex" value={patient.sex} onChange={(e) => setPatient({...patient, sex: e.target.value})}>
              <option value="">{t.select}</option>
              {Object.entries(t.sexes).map(([v, label]) => <option key={v} value={v}>{label}</option>)}
            </select>
          </div>
          <div className="pf"><label>{t.age}</label><input type="text" id="pt_age" value={patient.age} onChange={(e) => setPatient({...patient, age: e.target.value})} placeholder={t.agePh} /></div>
        </div>
      </div>

      {/* Symptoms Checklist */}
      <div className="tool-card-container">
        <div className="tool-card-title">{t.checklist}</div>

        <div className="cat-title">{t.cats[0]}</div>
        <div className="single-grid">
          {symptomData.consciousness.map(s => (
            <label key={s.id} className={`chk-label ${selectedSymptomIds.includes(s.id) ? 'checked' : ''}`}>
              <input type="checkbox" checked={selectedSymptomIds.includes(s.id)} onChange={() => toggleSymptom(s.id)} /> <span>{symptomText(s.id, s.text, lang)}</span>
            </label>
          ))}
        </div>

        <div className="cat-title">{t.cats[1]}</div>
        <div className="pair-grid">
          {symptomData.eyeMenace.map(s => (
            <label key={s.id} className={`chk-label ${selectedSymptomIds.includes(s.id) ? 'checked' : ''}`}>
              <input type="checkbox" checked={selectedSymptomIds.includes(s.id)} onChange={() => toggleSymptom(s.id)} /> <span>{symptomText(s.id, s.text, lang)}</span>
            </label>
          ))}
        </div>
        <div className="pair-grid" style={{ marginTop: '10px' }}>
          {symptomData.eyePLR.map(s => (
            <label key={s.id} className={`chk-label ${selectedSymptomIds.includes(s.id) ? 'checked' : ''}`}>
              <input type="checkbox" checked={selectedSymptomIds.includes(s.id)} onChange={() => toggleSymptom(s.id)} /> <span>{symptomText(s.id, s.text, lang)}</span>
            </label>
          ))}
        </div>
        <div className="single-grid" style={{ marginTop: '10px' }}>
          {symptomData.eyeNystagmusCentral.map(s => (
            <label key={s.id} className={`chk-label ${selectedSymptomIds.includes(s.id) ? 'checked' : ''}`}>
              <input type="checkbox" checked={selectedSymptomIds.includes(s.id)} onChange={() => toggleSymptom(s.id)} /> <span>{symptomText(s.id, s.text, lang)}</span>
            </label>
          ))}
        </div>
        <div className="pair-grid" style={{ marginTop: '10px' }}>
          {symptomData.eyeNystagmusLateral.map(s => (
            <label key={s.id} className={`chk-label ${selectedSymptomIds.includes(s.id) ? 'checked' : ''}`}>
              <input type="checkbox" checked={selectedSymptomIds.includes(s.id)} onChange={() => toggleSymptom(s.id)} /> <span>{symptomText(s.id, s.text, lang)}</span>
            </label>
          ))}
        </div>

        <div className="cat-title">{t.cats[2]}</div>
        <div className="pair-grid">
          {symptomData.postureDirectional.map(s => (
            <label key={s.id} className={`chk-label ${selectedSymptomIds.includes(s.id) ? 'checked' : ''}`}>
              <input type="checkbox" checked={selectedSymptomIds.includes(s.id)} onChange={() => toggleSymptom(s.id)} /> <span>{symptomText(s.id, s.text, lang)}</span>
            </label>
          ))}
        </div>
        <div className="single-grid" style={{ marginTop: '10px' }}>
          {symptomData.postureSymmetric.map(s => (
            <label key={s.id} className={`chk-label ${selectedSymptomIds.includes(s.id) ? 'checked' : ''}`}>
              <input type="checkbox" checked={selectedSymptomIds.includes(s.id)} onChange={() => toggleSymptom(s.id)} /> <span>{symptomText(s.id, s.text, lang)}</span>
            </label>
          ))}
        </div>

        <div className="cat-title">{t.cats[3]}</div>
        <div className="pair-grid">
          {symptomData.gaitDirectional.map(s => (
            <label key={s.id} className={`chk-label ${selectedSymptomIds.includes(s.id) ? 'checked' : ''}`}>
              <input type="checkbox" checked={selectedSymptomIds.includes(s.id)} onChange={() => toggleSymptom(s.id)} /> <span>{symptomText(s.id, s.text, lang)}</span>
            </label>
          ))}
        </div>
        <div className="single-grid" style={{ marginTop: '10px' }}>
          {symptomData.gaitSymmetric.map(s => (
            <label key={s.id} className={`chk-label ${selectedSymptomIds.includes(s.id) ? 'checked' : ''}`}>
              <input type="checkbox" checked={selectedSymptomIds.includes(s.id)} onChange={() => toggleSymptom(s.id)} /> <span>{symptomText(s.id, s.text, lang)}</span>
            </label>
          ))}
        </div>

        <div className="cat-title">{t.cats[4]}</div>
        <div className="pair-grid">
          {symptomData.posturalReactionDirectional.map(s => (
            <label key={s.id} className={`chk-label ${selectedSymptomIds.includes(s.id) ? 'checked' : ''}`}>
              <input type="checkbox" checked={selectedSymptomIds.includes(s.id)} onChange={() => toggleSymptom(s.id)} /> <span>{symptomText(s.id, s.text, lang)}</span>
            </label>
          ))}
        </div>
        <div className="single-grid" style={{ marginTop: '10px' }}>
          {symptomData.posturalReactionGeneral.map(s => (
            <label key={s.id} className={`chk-label ${selectedSymptomIds.includes(s.id) ? 'checked' : ''}`}>
              <input type="checkbox" checked={selectedSymptomIds.includes(s.id)} onChange={() => toggleSymptom(s.id)} /> <span>{symptomText(s.id, s.text, lang)}</span>
            </label>
          ))}
        </div>

        <div className="cat-title">{t.cats[5]}</div>
        <div className="single-grid">
          {symptomData.misc.map(s => (
            <label key={s.id} className={`chk-label ${selectedSymptomIds.includes(s.id) ? 'checked' : ''}`}>
              <input type="checkbox" checked={selectedSymptomIds.includes(s.id)} onChange={() => toggleSymptom(s.id)} /> <span>{symptomText(s.id, s.text, lang)}</span>
            </label>
          ))}
        </div>

        <div className="action-area-common">
          <button className="btn-primary-action" onClick={localizeLesion}>
            <ClipboardList size={22} /> {t.analyze}
          </button>
          {result && saveImg && (
            <button className="btn-secondary-action" onClick={saveImg}>
              <Camera size={20} /> {t.saveImg}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default NeuroForm;
