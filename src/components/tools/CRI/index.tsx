import React from 'react';
import { ChevronLeft, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import ToolGuideSection from '../../common/ToolGuideSection';
import AdSlot from '../../common/AdSlot';
import { useSEO } from '../../common/useSEO';
import { useCriLogic } from './useCriLogic';
import SetupCard from './form/SetupCard';
import DrugEditor from './form/DrugEditor';
import CriResultView from './result/CriResultView';
import InsulinResultView from './result/InsulinResultView';
import CriGuide from './CriGuide';
import CriStyles from './styles';

const CRI: React.FC = () => {
  useSEO('CRI 계산기', '강아지·고양이 CRI(지속 정맥 주입) 계산기 — 수액 백 첨가(TLK), 시린지 펌프 희석, 승압제·fentanyl, DKA 인슐린 CRI.');
  const { input, set, setSpecies, setWeight, setFluidRate, resetFluidRate, rateAuto, setMethod, addDrug, updateDrug, removeDrug, result, insulin, fromFluid, resultRef, saveImg } = useCriLogic();
  const hasResult = input.method === 'insulin' ? !!insulin : !!result;

  return (
    <div className="tool-page">
      <div className="tool-nav">
        <Link to="/" className="back-btn-prominent">
          <ChevronLeft size={18} /> 대시보드
        </Link>
      </div>

      <div className="page-header-tool-white">
        <div className="icon">🧪</div>
        <div>
          <h1>CRI 계산기</h1>
          <p>수액 백 첨가(TLK) · 시린지 펌프 · DKA 인슐린</p>
        </div>
      </div>

      <div className="cri-layout">
        <div>
          <SetupCard input={input} set={set} setSpecies={setSpecies} setWeight={setWeight} setFluidRate={setFluidRate}
            resetFluidRate={resetFluidRate} rateAuto={rateAuto} setMethod={setMethod} fromFluid={fromFluid} />
          {input.method !== 'insulin' && (
            <DrugEditor drugs={input.drugs} addDrug={addDrug} updateDrug={updateDrug} removeDrug={removeDrug} />
          )}
        </div>

        <div className="cri-result-col">
          {hasResult ? (
            <>
              <div className="tool-card-container cri-result" ref={resultRef}>
                <div className="tool-card-title">📋 CRI 계산 결과</div>
                {input.method === 'insulin'
                  ? insulin && <InsulinResultView result={insulin} weight={input.weight} species={input.species} />
                  : result && <CriResultView result={result} weight={input.weight} />}
                <p className="cri-small">※ 참고용 계산입니다. 최종 용량과 투여 방법은 수의사가 판단해야 합니다.</p>
              </div>
              <div className="action-area-common">
                <button className="btn-secondary-action" onClick={saveImg}>
                  <Camera size={20} /> 결과 이미지 저장
                </button>
              </div>
            </>
          ) : (
            <div className="tool-card-container">
              <p className="cri-empty">
                체중과 {input.method === 'bag' ? '수액 속도' : input.method === 'syringe' ? '펌프 속도' : '인슐린 농도'}를 입력하면 결과가 바로 계산됩니다.
              </p>
            </div>
          )}
        </div>
      </div>

      <AdSlot className="mt-8" />

      <ToolGuideSection reviewedDate="2026-11-28">
        <CriGuide />
      </ToolGuideSection>

      <CriStyles />
    </div>
  );
};

export default CRI;
