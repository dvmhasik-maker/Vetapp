import React, { useRef } from 'react';
import { Download } from 'lucide-react';
import ToolNav from '../../common/ToolNav';
import { useLang } from '../../../i18n/lang';
import { HSX_TEXT } from './i18n';
import { HeartSizeGuideKo, HeartSizeGuideEn } from './HeartSizeGuide';
import { useHeartSizeLogic } from './useHeartSizeLogic';
import ImageCanvas, { ImageCanvasHandle } from './ImageCanvas';
import MeasurementPanel from './MeasurementPanel';
import ResultView from './ResultView';
import { GuideStyles } from '../../common/GuideKit';
import ToolArticleLink from '../../common/ToolArticleLink';
import ToolGuideSection from '../../common/ToolGuideSection';
import AdSlot from '../../common/AdSlot';
import { useSEO } from '../../common/useSEO';

const HeartSizeXray: React.FC = () => {
  const lang = useLang();
  const en = lang === 'en';
  const t = HSX_TEXT[lang];
  useSEO(t.seo[0], t.seo[1]);

  const {
    species, setSpecies,
    imageSrc, loadImage,
    mainPoints, vertebrae, step,
    canFinishVertebrae,
    locked, toggleLock, confirmPosition,
    addPoint, drawShortAxis, undoLast, resetPoints, skipVLASStep,
    updateMainPoint, updateVertebra,
    calculate, result
  } = useHeartSizeLogic();

  const canvasRef = useRef<ImageCanvasHandle>(null);

  return (
    <div className="tool-page">
      <ToolNav />

      <div className="page-header-tool-white">
        <div className="icon">📏</div>
        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </div>

      {!en && <ToolArticleLink
        articlePath="/articles/heart-size-xray"
        description="VHS·VLAS 측정 원리, 정상범위, 심초음파와의 관계 및 임상적 한계를 정리한 가이드입니다."
      />}

      <div className="tool-content-standard hsx-page">
        <div className="tab-container-tool">
          <button className={`tab-btn-tool ${species === 'dog' ? 'active' : ''}`} onClick={() => setSpecies('dog')}>
            {t.dog}
          </button>
          <button className={`tab-btn-tool ${species === 'cat' ? 'active' : ''}`} onClick={() => setSpecies('cat')}>
            {t.cat}
          </button>
        </div>

        <div className="hsx-main-grid">
          <div className="hsx-canvas-col">
            {imageSrc && (
              <ImageCanvas
                ref={canvasRef}
                imageSrc={imageSrc}
                step={step}
                mainPoints={mainPoints}
                vertebrae={vertebrae}
                result={result}
                canFinishVertebrae={canFinishVertebrae}
                locked={locked}
                onToggleLock={toggleLock}
                onAddPoint={addPoint}
                onDrawShortAxis={drawShortAxis}
                onUpdateMainPoint={updateMainPoint}
                onUpdateVertebra={updateVertebra}
              />
            )}
            {imageSrc && (
              <button
                type="button"
                className="btn-secondary-action hsx-save-btn"
                onClick={() => canvasRef.current?.exportImage()}
              >
                <Download size={18} /> {t.saveImg}
              </button>
            )}
          </div>

          <div className="hsx-panel-col">
            <MeasurementPanel
              imageSrc={imageSrc}
              step={step}
              vertebraCountPlaced={vertebrae.length}
              canFinishVertebrae={canFinishVertebrae}
              hasResult={!!result}
              onUpload={loadImage}
              onUndo={undoLast}
              onReset={resetPoints}
              onSkipVLAS={skipVLASStep}
              onCalculate={calculate}
              onConfirmPosition={confirmPosition}
            />
            {result && <ResultView result={result} />}
          </div>
        </div>

        <AdSlot className="mt-8" />

        <ToolGuideSection reviewedDate="2026-09-08">
          {en ? <HeartSizeGuideEn /> : <HeartSizeGuideKo />}
          <GuideStyles />
        </ToolGuideSection>
      </div>

      <style>{`
        .tool-content-standard { margin: 0 auto; }

        .tab-container-tool { display: flex; gap: 10px; margin-bottom: 1.5rem; }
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
        .tab-btn-tool.active { background: #3498db; color: #fff; box-shadow: 0 4px 6px rgba(52, 152, 219, 0.2); }
        .tab-btn-tool:hover:not(.active) { background: #cbd5e1; }

        .hsx-main-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.6fr) minmax(280px, 1fr);
          gap: 1.5rem;
          align-items: start;
        }
        .hsx-save-btn { margin-top: 12px; }

        @media (max-width: 900px) {
          .hsx-main-grid { grid-template-columns: 1fr; }
          .hsx-panel-col { display: contents; }
          .hsx-panel, .hsx-upload { order: 1; }
          .hsx-canvas-col { order: 2; }
          .hsx-result { order: 3; }
        }
      `}</style>
    </div>
  );
};

export default HeartSizeXray;
