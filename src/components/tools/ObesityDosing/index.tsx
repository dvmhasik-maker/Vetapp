import React from 'react';
import { ChevronLeft, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import ToolGuideSection from '../../common/ToolGuideSection';
import AdSlot from '../../common/AdSlot';
import { useSEO } from '../../common/useSEO';
import { useObesityDosingLogic } from './useObesityDosingLogic';
import PatientCard from './form/PatientCard';
import DrugEditor from './form/DrugEditor';
import ResultView from './result/ResultView';
import ObesityDosingGuide from './ObesityDosingGuide';
import ObesityStyles from './styles';

const ObesityDosing: React.FC = () => {
  useSEO('비만 보정 용량 계산기', '강아지·고양이 비만 환자 약물 용량 — BCS로 이상체중을 추정해 항암제 등 mg/m² 약물은 보정 BSA, 마취·진통제 등 mg/kg 약물은 보정 체중으로 계산.');
  const { input, set, setSpecies, drugs, addDrug, updateDrug, removeDrug, reset, result, resultRef, saveImg } = useObesityDosingLogic();
  const editorProps = { species: input.species, drugs, addDrug, updateDrug, removeDrug };

  return (
    <div className="tool-page">
      <div className="tool-nav">
        <Link to="/" className="back-btn-prominent">
          <ChevronLeft size={18} /> 대시보드
        </Link>
      </div>

      <div className="page-header-tool-white">
        <div className="icon">⚖️</div>
        <div>
          <h1>비만 보정 용량 계산기</h1>
          <p>보정 BSA (mg/m²) · 보정 체중 (mg/kg)</p>
        </div>
      </div>

      <div className="ob-layout">
        <div>
          <PatientCard input={input} set={set} setSpecies={setSpecies} />
          <DrugEditor basis="bsa" {...editorProps} />
          <DrugEditor basis="kg" {...editorProps} />
          <button type="button" className="ob-reset" onClick={reset}>초기화</button>
        </div>

        <div className="ob-result-col">
          {result && input.bcs !== null ? (
            <>
              <div className="tool-card-container ob-result" ref={resultRef}>
                <div className="tool-card-title">📋 비만 보정 용량 결과</div>
                <ResultView result={result} species={input.species} patientName={input.patientName} bcs={input.bcs} />
                <p className="ob-small">※ 참고용 계산입니다. 최종 용량과 투여 방법은 수의사가 판단해야 합니다.</p>
              </div>
              <div className="action-area-common">
                <button className="btn-secondary-action" onClick={saveImg}>
                  <Camera size={20} /> 결과 이미지 저장
                </button>
              </div>
            </>
          ) : (
            <div className="tool-card-container">
              <p className="ob-empty">현재 체중과 BCS를 입력하면 보정 체중과 보정 BSA가 바로 계산됩니다.</p>
            </div>
          )}
        </div>
      </div>

      <AdSlot className="mt-8" />

      <ToolGuideSection reviewedDate="2026-12-15">
        <ObesityDosingGuide />
      </ToolGuideSection>

      <ObesityStyles />
    </div>
  );
};

export default ObesityDosing;
