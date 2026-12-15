import { Calculator, Camera } from 'lucide-react';
import { Species, PatientInfo, DogInput, CatInput } from './types';
import CatEchoForm from './cat/form/CatEchoForm';
import DogEchoForm from './dog/DogEchoForm';
import { useTr } from './ui';

interface EchoFormProps {
  species: Species;
  setSpecies: (s: Species) => void;
  patientInfo: PatientInfo;
  setPatientInfo: (p: PatientInfo) => void;
  dogInput: DogInput;
  setDogInput: (d: DogInput) => void;
  catInput: CatInput;
  setCatInput: (c: CatInput) => void;
  calculateEcho: () => void;
  saveImg: () => void;
  result: boolean;
}

const EchoForm: React.FC<EchoFormProps> = ({
  species, setSpecies,
  patientInfo, setPatientInfo,
  dogInput, setDogInput,
  catInput, setCatInput,
  calculateEcho, saveImg, result
}) => {
  const tr = useTr();
  const handlePatientChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setPatientInfo({ ...patientInfo, [e.target.id.replace('pt_', '')]: e.target.value });
  };

  return (
    <div className="echo-form-container">
      {/* 종 선택 탭 */}
      <div className="tab-container-tool">
        <button 
          className={`tab-btn-tool ${species === 'dog' ? 'active' : ''}`}
          onClick={() => setSpecies('dog')}
        >
          {tr('🐶 강아지')}
        </button>
        <button 
          className={`tab-btn-tool ${species === 'cat' ? 'active' : ''}`}
          onClick={() => setSpecies('cat')}
        >
          {tr('🐱 고양이')}
        </button>
      </div>

      {/* 환자 정보 - 갑기저와 동일하게 수정 */}
      <div className="tool-card-container">
        <div className="tool-card-title">{tr('🐾 환자 정보')}</div>
        <div className="patient-grid">
          <div className="pf">
            <label>{tr('이름')}</label>
            <input type="text" id="pt_name" value={patientInfo.name} onChange={handlePatientChange} placeholder={tr('예: 초코')} />
          </div>
          <div className="pf">
            <label>{tr('품종')}</label>
            <input type="text" id="pt_breed" value={patientInfo.breed} onChange={handlePatientChange} placeholder={tr('예: 말티즈')} />
          </div>
          <div className="pf">
            <label>{tr('성별')}</label>
            <select id="pt_sex" value={patientInfo.sex} onChange={handlePatientChange}>
              <option value="">{tr('선택')}</option>
              <option value="남">{tr('남')}</option>
              <option value="중성화 남">{tr('중성화 남')}</option>
              <option value="여">{tr('여')}</option>
              <option value="중성화 여">{tr('중성화 여')}</option>
            </select>
          </div>
          <div className="pf">
            <label>{tr('나이')}</label>
            <input type="text" id="pt_age" value={patientInfo.age} onChange={handlePatientChange} placeholder={tr('예: 5세')} />
          </div>
        </div>
      </div>

      {/* 강아지 입력 폼 */}
      {species === 'dog' && <DogEchoForm dogInput={dogInput} setDogInput={setDogInput} />}

      {/* 고양이 입력 폼 */}
      {species === 'cat' && <CatEchoForm catInput={catInput} setCatInput={setCatInput} />}

      <div className="action-area-common">
        <button className="btn-primary-action" onClick={calculateEcho}>
          <Calculator size={20} /> {tr('심장 초음파 분석 실행')}
        </button>
        {result && (
          <button className="btn-secondary-action" onClick={saveImg}>
            <Camera size={20} /> {tr('분석 결과 리포트 이미지 저장')}
          </button>
        )}
      </div>

      <style>{`
        .tab-container-tool {
          display: flex;
          gap: 10px;
          margin-bottom: 1.5rem;
        }
        .tab-btn-tool {
          flex: 1;
          padding: 14px;
          font-size: 1rem;
          font-weight: 700;
          background: #e2e8f0;
          color: #4a5568;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .tab-btn-tool.active {
          background: #3498db;
          color: #fff;
          box-shadow: 0 4px 6px rgba(52, 152, 219, 0.2);
        }
        .tab-btn-tool:hover:not(.active) {
          background: #cbd5e1;
        }

        .tool-card-container {
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          padding: 20px;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(0,0,0,0.05);
        }
        .tool-card-title {
          font-size: 1rem;
          font-weight: 700;
          color: #3498db;
          margin-bottom: 1.25rem;
          padding-bottom: 10px;
          border-bottom: 2px solid #f0f7ff;
        }

        .patient-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
        .vertical-form { display: flex; flex-direction: column; gap: 15px; }
        .pf { display: flex; flex-direction: column; gap: 6px; }
        .pf-horizontal {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 8px 0;
          border-bottom: 1px solid #f1f5f9;
        }
        .pf-horizontal:last-child { border-bottom: none; }
        .pf-horizontal label { font-size: .9rem; color: #4a5568; font-weight: 700; flex: 1; }
        .pf-horizontal input, .pf-horizontal select {
          width: 140px;
          padding: 8px 12px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.2s;
          background: #fffdf0;
          text-align: center;
          text-align-last: center;
        }
        .pf-horizontal input:focus, .pf-horizontal select:focus { border-color: #3498db; }
        .pf label { font-size: .85rem; color: #4a5568; font-weight: 700; }
        .pf input, .pf select {
          padding: 10px 12px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.2s;
          background: #fffdf0;
        }
        .pf input:focus, .pf select:focus { border-color: #3498db; }


        .cat-title {
          font-size: .95rem;
          font-weight: 700;
          color: #2c3e50;
          background: #f0f7ff;
          padding: 10px 14px;
          border-radius: 8px;
          margin: 20px 0 12px;
          border-left: 4px solid #3498db;
        }
        
        .pair-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .chk-label {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px;
          border: 2px solid #f1f5f9;
          border-radius: 10px;
          background: #f8fafc;
          cursor: pointer;
          transition: all 0.2s;
          font-size: .8rem;
          color: #475569;
          min-height: 52px;
          line-height: 1.3;
        }
        .chk-label input { width: 18px; height: 18px; }
        .chk-label.checked {
          background: #e0f2fe;
          border-color: #3498db;
          color: #2980b9;
          font-weight: 700;
        }

        .lv-form-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-top: 5px;
        }
        .lv-col {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        /* 측정값 입력 2열 (모바일 1열) — 강아지·고양이 공통 */
        .echo-field-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 28px;
        }
        .echo-field-grid .pf-horizontal:last-child { border-bottom: 1px solid #f1f5f9; }

        @media (max-width: 640px) {
          .patient-grid, .pair-grid, .lv-form-grid, .echo-field-grid { grid-template-columns: 1fr; }
          .echo-field-grid .pf-horizontal input, .echo-field-grid .pf-horizontal select { width: 120px; }
        }
      `}</style>
    </div>
  );
};

export default EchoForm;
