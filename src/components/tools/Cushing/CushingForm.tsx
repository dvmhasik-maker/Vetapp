import { Search, Camera } from 'lucide-react';
import { CushingMode, PatientInfo, CushingValues } from './types';
import { useText } from '../../../i18n/lang';
import { CUSHING_TEXT } from './i18n';

interface CushingFormProps {
  mode: CushingMode;
  patientInfo: PatientInfo;
  values: CushingValues;
  handlePatientChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  setToxValue: (type: keyof CushingValues, val: any) => void;
  executeAnalysis: () => void;
  saveImg: () => void;
  result: boolean;
}

const CushingForm: React.FC<CushingFormProps> = ({
  mode, patientInfo, values, handlePatientChange, setToxValue, executeAnalysis, saveImg, result
}) => {
  const t = useText(CUSHING_TEXT);
  return (
    <div className="cushing-form-container">
      {/* 환자 정보 - 모바일에서 1열, PC에서 2열 배치 */}
      <div className="tool-card-container">
        <div className="tool-card-title">{t.patient}</div>
        <div className="patient-grid">
          <div className="pf">
            <label>{t.name}</label>
            <input type="text" id="pt_name" value={patientInfo.name} onChange={handlePatientChange} placeholder={t.namePh} />
          </div>
          <div className="pf">
            <label>{t.breed}</label>
            <input type="text" id="pt_breed" value={patientInfo.breed} onChange={handlePatientChange} placeholder={t.breedPh} />
          </div>
          <div className="pf">
            <label>{t.sex}</label>
            <select id="pt_sex" value={patientInfo.sex} onChange={handlePatientChange}>
              <option value="">{t.select}</option>
              {Object.entries(t.sexes).map(([v, label]) => <option key={v} value={v}>{label}</option>)}
            </select>
          </div>
          <div className="pf">
            <label>{t.age}</label>
            <input type="text" id="pt_age" value={patientInfo.age} onChange={handlePatientChange} placeholder={t.agePh} />
          </div>
        </div>
      </div>

      <div className="tool-card-container">
        <div className="tool-card-title">
          {mode === 'acth' ? t.inputActh : t.inputPre}
        </div>

        <div className="cat-title">{t.appetite}</div>
        <div className="opt-group-cushing">
          {mode === 'acth' && (
            <button className={`opt-btn-cushing ${values.food === 'dec' ? 'sel-food-dec' : ''}`} onClick={() => setToxValue('food', 'dec')}>
              <strong>{t.food.dec}</strong><small>{t.decHint}</small>
            </button>
          )}
          <button className={`opt-btn-cushing ${values.food === 'norm' ? 'sel-food-norm' : ''}`} onClick={() => setToxValue('food', 'norm')}>
            <strong>{t.food.norm}</strong>
          </button>
          <button className={`opt-btn-cushing ${values.food === 'inc' ? 'sel-food-inc' : ''}`} onClick={() => setToxValue('food', 'inc')}>
            <strong>{t.food.inc}</strong><small>{t.incHint}</small>
          </button>
        </div>

        <div className="cat-title">{t.pupdTitle}</div>
        <div className="opt-group-cushing">
          <button className={`opt-btn-cushing ${values.pupd === 'no' ? 'sel-pupd-no' : ''}`} onClick={() => setToxValue('pupd', 'no')}>
            <strong>{t.pupd.no}</strong>
          </button>
          <button className={`opt-btn-cushing ${values.pupd === 'yes' ? 'sel-pupd-yes' : ''}`} onClick={() => setToxValue('pupd', 'yes')}>
            <strong>{t.pupd.yes}</strong>
          </button>
        </div>

        <div className="cat-title">{t.cortisolTitle(mode === 'acth' ? 'Post' : 'Pre-Pill')}</div>
        <div className="cortisol-input-row">
          <label>{mode === 'acth' ? 'Post' : 'Pre-Pill'} Cortisol</label>
          <div className="input-wrap-cushing">
            <input 
              type="number" 
              value={values.cortisol} 
              onChange={(e) => setToxValue('cortisol', e.target.value)}
              placeholder="0.00" 
              step="0.01"
            />
            <span className="unit">ug/dL</span>
          </div>
        </div>

        <div className="action-area-common">
          <button className="btn-primary-action" onClick={executeAnalysis}>
            <Search size={20} /> {t.analyze}
          </button>
          {result && (
            <button className="btn-secondary-action" onClick={saveImg}>
              <Camera size={20} /> {t.saveImg}
            </button>
          )}
        </div>
      </div>

      <style>{`
        .patient-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .pf { display: flex; flex-direction: column; gap: 6px; }
        .pf label { font-size: .8rem; color: #64748b; font-weight: 700; }
        .pf input, .pf select {
          padding: 10px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          font-size: 1rem;
          outline: none;
          transition: all 0.2s;
          background: #fff;
        }
        .pf input:focus, .pf select:focus { border-color: #3498db; box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1); }

        .cat-title { font-size: 0.95rem; font-weight: 700; color: #1e293b; margin: 1.5rem 0 0.75rem; display: flex; align-items: center; gap: 6px; }
        .cat-title::before { content: ''; width: 4px; height: 14px; background: #3498db; border-radius: 2px; }

        .opt-group-cushing {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }
        .opt-btn-cushing {
          padding: 10px 4px;
          border-radius: 12px;
          border: 1.5px solid #e2e8f0;
          background: #fff;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 64px;
        }
        .opt-btn-cushing strong { font-size: 0.95rem; color: #475569; margin-bottom: 2px; }
        .opt-btn-cushing small { font-size: 0.65rem; color: #94a3b8; line-height: 1.2; word-break: keep-all; }
        
        .sel-food-dec { background: #fff9db !important; border-color: #f59e0b !important; }
        .sel-food-dec strong { color: #b45309 !important; }
        .sel-food-norm { background: #ecfdf5 !important; border-color: #10b981 !important; }
        .sel-food-norm strong { color: #047857 !important; }
        .sel-food-inc { background: #fef2f2 !important; border-color: #ef4444 !important; }
        .sel-food-inc strong { color: #b91c1c !important; }
        .sel-pupd-no { background: #ecfdf5 !important; border-color: #10b981 !important; }
        .sel-pupd-no strong { color: #047857 !important; }
        .sel-pupd-yes { background: #fef2f2 !important; border-color: #ef4444 !important; }
        .sel-pupd-yes strong { color: #b91c1c !important; }

        .cortisol-input-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #f8fafc;
          padding: 12px 16px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          margin-top: 0.5rem;
        }
        .cortisol-input-row label { font-weight: 700; color: #1e293b; font-size: 0.9rem; }
        .input-wrap-cushing { display: flex; align-items: center; gap: 8px; }
        .input-wrap-cushing input {
          width: 90px;
          height: 40px;
          padding: 0 10px;
          border-radius: 8px;
          border: 1.5px solid #cbd5e1;
          text-align: right;
          font-weight: 800;
          font-size: 1.1rem;
          color: #0f172a;
          outline: none;
        }
        .input-wrap-cushing input:focus { border-color: #3498db; }
        .input-wrap-cushing .unit { font-weight: 700; color: #64748b; font-size: 0.8rem; }

        @media (max-width: 640px) {
          .patient-grid { grid-template-columns: 1fr; }
          .opt-group-cushing { grid-template-columns: repeat(2, 1fr); }
          /* 식욕 항목 3개일 때 3열 유지 또는 적절히 배치 */
          .opt-group-cushing:has(.opt-btn-cushing:nth-child(3)) { grid-template-columns: repeat(3, 1fr); }
          
          .opt-btn-cushing { min-height: 60px; padding: 6px 2px; }
          .opt-btn-cushing strong { font-size: 0.85rem; }
          .opt-btn-cushing small { font-size: 0.6rem; }
          
          .cortisol-input-row { flex-direction: column; align-items: stretch; gap: 10px; padding: 16px; }
          .input-wrap-cushing { justify-content: flex-end; }
          .input-wrap-cushing input { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default CushingForm;
