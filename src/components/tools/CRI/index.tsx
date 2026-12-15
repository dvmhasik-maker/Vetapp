import React from 'react';
import { Camera } from 'lucide-react';
import ToolNav from '../../common/ToolNav';
import { useText } from '../../../i18n/lang';
import { CRI_TEXT } from './i18n';
import ToolGuideSection from '../../common/ToolGuideSection';
import AdSlot from '../../common/AdSlot';
import { useSEO } from '../../common/useSEO';
import { useCriLogic } from './useCriLogic';
import SetupCard from './form/SetupCard';
import DrugEditor from './form/DrugEditor';
import CriResultView from './result/CriResultView';
import InsulinResultView from './result/InsulinResultView';
import CriGuide from './CriGuide';
import CriGuideEn from './CriGuideEn';
import CriStyles from './styles';

const CRI: React.FC = () => {
  const t = useText(CRI_TEXT);
  useSEO(t.seoTitle, t.seoDesc);
  const { input, set, setSpecies, setWeight, setFluidRate, resetFluidRate, rateAuto, setMethod, addDrug, updateDrug, removeDrug, result, insulin, fromFluid, resultRef, saveImg } = useCriLogic();
  const hasResult = input.method === 'insulin' ? !!insulin : !!result;

  return (
    <div className="tool-page">
      <ToolNav />

      <div className="page-header-tool-white">
        <div className="icon">🧪</div>
        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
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
                <div className="tool-card-title">{t.resultTitle}</div>
                {input.method === 'insulin'
                  ? insulin && <InsulinResultView result={insulin} weight={input.weight} species={input.species} />
                  : result && <CriResultView result={result} weight={input.weight} species={input.species} />}
                <p className="cri-small">{t.disclaimer}</p>
              </div>
              <div className="action-area-common">
                <button className="btn-secondary-action" onClick={saveImg}>
                  <Camera size={20} /> {t.saveImg}
                </button>
              </div>
            </>
          ) : (
            <div className="tool-card-container">
              <p className="cri-empty">{t.empty(input.method)}</p>
            </div>
          )}
        </div>
      </div>

      <AdSlot className="mt-8" />

      <ToolGuideSection reviewedDate="2026-11-28">
        {t === CRI_TEXT.en ? <CriGuideEn /> : <CriGuide />}
      </ToolGuideSection>

      <CriStyles />
    </div>
  );
};

export default CRI;
