import React from 'react';
import { Camera } from 'lucide-react';
import ToolGuideSection from '../../common/ToolGuideSection';
import AdSlot from '../../common/AdSlot';
import { useSEO } from '../../common/useSEO';
import { useObesityDosingLogic } from './useObesityDosingLogic';
import PatientCard from './form/PatientCard';
import DrugEditor from './form/DrugEditor';
import ResultView from './result/ResultView';
import ObesityDosingGuide from './ObesityDosingGuide';
import ObesityStyles from './styles';
import ObesityDosingGuideEn from './ObesityDosingGuideEn';
import ToolNav from '../../common/ToolNav';
import { useLang } from '../../../i18n/lang';
import { OBESITY_TEXT } from './i18n';

const ObesityDosing: React.FC = () => {
  const lang = useLang();
  const t = OBESITY_TEXT[lang];
  useSEO(t.seoTitle, t.seoDesc);
  const { input, set, setSpecies, drugs, addDrug, updateDrug, removeDrug, reset, result, resultRef, saveImg } = useObesityDosingLogic();
  const editorProps = { species: input.species, drugs, addDrug, updateDrug, removeDrug };

  return (
    <div className="tool-page">
      <ToolNav />

      <div className="page-header-tool-white">
        <div className="icon">⚖️</div>
        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </div>

      <div className="ob-layout">
        <div>
          <PatientCard input={input} set={set} setSpecies={setSpecies} />
          <DrugEditor basis="bsa" {...editorProps} />
          <DrugEditor basis="kg" {...editorProps} />
          <button type="button" className="ob-reset" onClick={reset}>{t.reset}</button>
        </div>

        <div className="ob-result-col">
          {result && input.bcs !== null ? (
            <>
              <div className="tool-card-container ob-result" ref={resultRef}>
                <div className="tool-card-title">{t.resultTitle}</div>
                <ResultView result={result} species={input.species} patientName={input.patientName} bcs={input.bcs} />
                <p className="ob-small">{t.disclaimer}</p>
              </div>
              <div className="action-area-common">
                <button className="btn-secondary-action" onClick={saveImg}>
                  <Camera size={20} /> {t.saveImg}
                </button>
              </div>
            </>
          ) : (
            <div className="tool-card-container">
              <p className="ob-empty">{t.empty}</p>
            </div>
          )}
        </div>
      </div>

      <AdSlot className="mt-8" />

      <ToolGuideSection reviewedDate="2026-12-15">
        {lang === 'en' ? <ObesityDosingGuideEn /> : <ObesityDosingGuide />}
      </ToolGuideSection>

      <ObesityStyles />
    </div>
  );
};

export default ObesityDosing;
