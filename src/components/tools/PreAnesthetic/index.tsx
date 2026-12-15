import React from 'react';
import ToolNav from '../../common/ToolNav';
import { useLang } from '../../../i18n/lang';
import PreAnestheticGuideEn from './PreAnestheticGuideEn';
import ToolArticleLink from '../../common/ToolArticleLink';
import ToolGuideSection from '../../common/ToolGuideSection';
import AdSlot from '../../common/AdSlot';
import { useSEO } from '../../common/useSEO';
import { usePreAnestheticLogic } from './usePreAnestheticLogic';
import PaForm from './form/PaForm';
import PaResultView from './result/PaResultView';
import PreAnestheticGuide from './PreAnestheticGuide';

const PreAnesthetic: React.FC = () => {
  const en = useLang() === 'en';
  useSEO(
    en ? 'Pre-Anesthetic Assessment' : '마취 전 평가',
    en
      ? 'Pre-anesthetic assessment for dogs and cats — suggested ASA grade, risk-based protocol adjustments, AAHA 2020 fasting times and weight-based RECOVER CPR emergency drug doses.'
      : '강아지·고양이의 기저 질환과 혈액검사로 ASA 등급, 프로토콜 조정, 금식 기준(AAHA 2020), 체중별 응급약 용량을 정리합니다.',
  );
  const { input, setInput, result, asaOverride, setAsaOverride, error, calculate, saveImg, saveDrugImg, resultRef, drugRef } = usePreAnestheticLogic();

  return (
    <div className="tool-page">
      <ToolNav />

      <div className="page-header-tool-white">
        <div className="icon">💉</div>
        <div>
          <h1>{en ? 'Pre-Anesthetic Assessment' : '마취 전 평가'}</h1>
          <p>{en ? 'ASA grade · protocol adjustments · fasting · emergency drugs' : 'ASA 등급 · 프로토콜 조정 · 금식 · 응급약 용량'}</p>
        </div>
      </div>

      {!en && <ToolArticleLink
        articlePath="/articles/pre-anesthetic"
        description="ASA 분류, 마취 전 검사, 금식 기준, 고위험 환자의 프로토콜 조정 원칙을 정리한 가이드입니다."
      />}

      <div className="tool-content-standard">
        <PaForm
          input={input}
          setInput={setInput}
          calculate={calculate}
          error={error}
          hasResult={Boolean(result)}
          saveImg={saveImg}
          saveDrugImg={saveDrugImg}
        />

        {result && (
          <PaResultView
            result={result}
            resultRef={resultRef}
            override={asaOverride}
            setOverride={setAsaOverride}
            drugRef={drugRef}
          />
        )}

        <AdSlot className="mt-8" />

        <ToolGuideSection reviewedDate="2026-11-28">
          {en ? <PreAnestheticGuideEn /> : <PreAnestheticGuide />}
        </ToolGuideSection>
      </div>
    </div>
  );
};

export default PreAnesthetic;
