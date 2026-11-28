import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import ToolArticleLink from '../../common/ToolArticleLink';
import ToolGuideSection from '../../common/ToolGuideSection';
import AdSlot from '../../common/AdSlot';
import { useSEO } from '../../common/useSEO';
import { usePreAnestheticLogic } from './usePreAnestheticLogic';
import PaForm from './form/PaForm';
import PaResultView from './result/PaResultView';
import PreAnestheticGuide from './PreAnestheticGuide';

const PreAnesthetic: React.FC = () => {
  useSEO('마취 전 평가', '강아지·고양이의 기저 질환과 혈액검사로 ASA 등급, 프로토콜 조정, 금식 기준(AAHA 2020), 체중별 응급약 용량을 정리합니다.');
  const { input, setInput, result, asaOverride, setAsaOverride, error, calculate, saveImg, saveDrugImg, resultRef, drugRef } = usePreAnestheticLogic();

  return (
    <div className="tool-page">
      <div className="tool-nav">
        <Link to="/" className="back-btn-prominent">
          <ChevronLeft size={18} /> 대시보드
        </Link>
      </div>

      <div className="page-header-tool-white">
        <div className="icon">💉</div>
        <div>
          <h1>마취 전 평가</h1>
          <p>ASA 등급 · 프로토콜 조정 · 금식 · 응급약 용량</p>
        </div>
      </div>

      <ToolArticleLink
        articlePath="/articles/pre-anesthetic"
        description="ASA 분류, 마취 전 검사, 금식 기준, 고위험 환자의 프로토콜 조정 원칙을 정리한 가이드입니다."
      />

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
          <PreAnestheticGuide />
        </ToolGuideSection>
      </div>
    </div>
  );
};

export default PreAnesthetic;
