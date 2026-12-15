import { Camera } from 'lucide-react';
import ToolNav from '../../common/ToolNav';
import { useLang } from '../../../i18n/lang';
import { CAT_OBESITY_TEXT } from './i18n';
import { CatObesityGuideKo, CatObesityGuideEn } from './CatObesityGuide';
import { useCatObesityLogic } from './useCatObesityLogic';
import CatObesityForm from './CatObesityForm';
import CatObesityHeroCard from './CatObesityHeroCard';
import CatObesityGuideline from './CatObesityGuideline';
import { GuideStyles } from '../../common/GuideKit';
import ToolArticleLink from '../../common/ToolArticleLink';
import ToolGuideSection from '../../common/ToolGuideSection';
import AdSlot from '../../common/AdSlot';
import { useSEO } from '../../common/useSEO';

const CatObesity = () => {
  const lang = useLang();
  const en = lang === 'en';
  const t = CAT_OBESITY_TEXT[lang];
  useSEO(t.seo[0], t.seo[1]);
  const {
    chestInput, setChestInput,
    legInput, setLegInput,
    result, saveImg, resultRef
  } = useCatObesityLogic();

  return (
    <div className="tool-page">
      <ToolNav />

      <header className="page-header-tool-white">
        <div className="icon">🐱</div>
        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </header>

      <div className="tool-content-standard">
        {!en && <ToolArticleLink
          articlePath="/articles/cat-obesity"
          description="FBMI 측정 원리, BCS와의 관계, 저체중 감별 진단과 비만 관리 프로토콜을 정리한 가이드입니다."
        />}

        <div className="cat-report-wrap" ref={resultRef}>
          <div className="layout-grid-cat">
            <CatObesityForm
              chestInput={chestInput}
              setChestInput={setChestInput}
              legInput={legInput}
              setLegInput={setLegInput}
            />

            <CatObesityHeroCard result={result} />
          </div>

          {result && <CatObesityGuideline result={result} />}
        </div>

        {result && (
          <button className="btn-secondary-action" onClick={saveImg}>
            <Camera size={20} /> {t.saveImg}
          </button>
        )}

        <AdSlot className="mt-8" />

        <ToolGuideSection reviewedDate="2026-09-08">
          {en ? <CatObesityGuideEn /> : <CatObesityGuideKo />}
          <GuideStyles />
        </ToolGuideSection>
      </div>

      <style>{`
        .tool-content-standard {
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .cat-report-wrap {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .layout-grid-cat {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          align-items: stretch;
        }

        @media (max-width: 900px) {
          .layout-grid-cat { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default CatObesity;
