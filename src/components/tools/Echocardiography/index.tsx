import React from 'react';
import ToolNav from '../../common/ToolNav';
import { useLang } from '../../../i18n/lang';
import EchoGuideEn from './EchoGuideEn';
import { useEchoLogic } from './useEchoLogic';
import EchoForm from './EchoForm';
import EchoResultView from './EchoResultView';
import ToolArticleLink from '../../common/ToolArticleLink';
import ToolGuideSection from '../../common/ToolGuideSection';
import AdSlot from '../../common/AdSlot';
import { useSEO } from '../../common/useSEO';
import EchoGuide from './EchoGuide';

const Echocardiography: React.FC = () => {
  const en = useLang() === 'en';
  useSEO(
    en ? 'Echocardiography Calculator' : '심초음파',
    en
      ? 'Veterinary echocardiography calculator for dogs and cats — LA/Ao, LVIDDN, FS, EPSS, diastolic and PH indices with ACVIM MMVD staging, and ACVIM 2020 feline cardiomyopathy phenotype and stage.'
      : '강아지와 고양이 심장초음파 데이터를 입력하여 좌심방/대동맥 비율(LA/Ao) 및 주요 심장 지표를 분석합니다.',
  );
  const {
    species,
    setSpecies,
    patientInfo,
    setPatientInfo,
    dogInput,
    setDogInput,
    catInput,
    setCatInput,
    result,
    resultRef,
    calculateEcho,
    saveImg
  } = useEchoLogic();

  return (
    <div className="tool-page">
      <ToolNav />

      <div className="page-header-tool-white">
        <div className="icon">❤️</div>
        <div>
          <h1>{en ? 'Echocardiography Analyzer for Dogs & Cats' : '반려동물 심초음파 분석기'}</h1>
          <p>{en ? 'Calculate and interpret echocardiographic indices' : '심장 초음파 지표 계산 및 해석'}</p>
        </div>
      </div>

      {!en && <ToolArticleLink
        articlePath="/articles/echocardiography"
        description="LA/Ao·LVIDd·FS·EPSS 정상 범위와 ACVIM MMVD·HCM 병기 결정 기준을 정리한 가이드입니다."
      />}

      <div className="tool-content-standard">

        <EchoForm
          species={species}
          setSpecies={setSpecies}
          patientInfo={patientInfo}
          setPatientInfo={setPatientInfo}
          dogInput={dogInput}
          setDogInput={setDogInput}
          catInput={catInput}
          setCatInput={setCatInput}
          calculateEcho={calculateEcho}
          saveImg={saveImg}
          result={Boolean(result)}
        />

        {result && (
          <EchoResultView
            result={result}
            resultRef={resultRef}
          />
        )}

        <AdSlot className="mt-8" />

        <ToolGuideSection reviewedDate="2026-09-08">
          {en ? <EchoGuideEn /> : <EchoGuide />}
        </ToolGuideSection>
      </div>

      <style>{`
        .tool-content-standard {
          margin: 0 auto;
        }
      `}</style>
    </div>
  );
};

export default Echocardiography;
