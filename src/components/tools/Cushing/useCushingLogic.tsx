import React, { useState, useRef, useMemo } from 'react';
import { CushingMode, PatientInfo, CushingValues, CushingResult } from './types';
import html2canvas from 'html2canvas';
import { saveImageFile, buildSaveFilename } from '../../common/saveImageFile';
import { useLang } from '../../../i18n/lang';
import { buildBanner, type BannerKey } from './banners';
import { CUSHING_TEXT } from './i18n';

const initialPatientInfo: PatientInfo = { name: '', breed: '', sex: '', age: '' };
const initialValues: CushingValues = { food: null, pupd: null, cortisol: '' };

export const useCushingLogic = () => {
  const lang = useLang();
  const t = CUSHING_TEXT[lang];
  const [mode, setMode] = useState<CushingMode>('acth');
  const [patientInfo, setPatientInfo] = useState<PatientInfo>(initialPatientInfo);
  const [values, setValues] = useState<CushingValues>(initialValues);
  const [raw, setRaw] = useState<{ mode: CushingMode; patientInfo: PatientInfo; clinCat: 'poor' | 'well' | 'hc'; key: BannerKey; food: 'dec' | 'norm' | 'inc'; pupd: 'no' | 'yes'; cortisol: number; date: Date } | null>(null);

  const resultRef = useRef<HTMLDivElement>(null);
  const captureRef = useRef<HTMLDivElement>(null);

  const handlePatientChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setPatientInfo({ ...patientInfo, [e.target.id.replace('pt_', '')]: e.target.value });
  };

  const setToxValue = (type: keyof CushingValues, val: any) => {
    setValues({ ...values, [type]: val });
  };

  const executeAnalysis = () => {
    const { food, pupd, cortisol: cortisolStr } = values;
    const cortisol = parseFloat(cortisolStr);

    if (!food) { alert(t.needFood); return; }
    if (!pupd) { alert(t.needPupd); return; }
    if (isNaN(cortisol) || cortisol < 0) { alert(t.needCortisol); return; }

    let clinCat: 'poor' | 'well' | 'hc';
    let key: BannerKey;

    if (mode === 'acth') {
      clinCat = food === 'dec' ? 'poor' : food === 'norm' && pupd === 'no' ? 'well' : 'hc';
      if (clinCat === 'poor') key = cortisol < 1.5 ? 'acthPoorLow' : 'acthPoorHigh';
      else if (clinCat === 'well') key = cortisol >= 1.5 && cortisol <= 5.5 ? 'acthWellTarget' : cortisol < 1.5 ? 'acthWellLow' : 'acthWellHigh';
      else key = cortisol <= 5.5 ? 'acthHcLow' : 'acthHcHigh';
    } else {
      clinCat = (food === 'norm' && pupd === 'no') ? 'well' : (food === 'dec' ? 'poor' : 'hc');
      if (clinCat === 'hc') key = cortisol >= 5.5 ? 'preHcHigh' : cortisol >= 1.5 ? 'preHcMid' : 'preHcLow';
      else if (clinCat === 'poor') key = 'prePoor';
      else key = cortisol === 0 ? 'preWellZero' : cortisol <= 1.5 ? 'preWellLow' : cortisol <= 5.5 ? 'preWellTarget' : 'preWellHigh';
    }

    setRaw({ mode, patientInfo: { ...patientInfo }, clinCat, key, food, pupd, cortisol, date: new Date() });
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // 판정 키만 저장하고 문구는 현재 언어로 만든다
  const result: CushingResult | null = useMemo(() => {
    if (!raw) return null;
    const symptom = t.symptomLabel(t.food[raw.food], t.pupd[raw.pupd]);
    const catLabel = raw.mode === 'acth' ? t.clinActh[raw.clinCat] : t.clinPre[raw.clinCat];
    return {
      mode: raw.mode,
      patientInfo: raw.patientInfo,
      clinCat: raw.clinCat,
      clinLabel: `${catLabel} (${symptom})`,
      cortisol: raw.cortisol,
      banner: buildBanner(raw.key, lang),
      date: raw.date.toLocaleDateString(lang === 'en' ? 'en-US' : 'ko-KR'),
    };
  }, [raw, t, lang]);
  const setResult = (v: null) => setRaw(v);

  const saveImg = () => {
    if (!resultRef.current) return;
    html2canvas(resultRef.current, { background: '#f8fafc', scale: 2 } as any).then(canvas => {
      saveImageFile(canvas.toDataURL('image/jpeg', 0.9), buildSaveFilename(t.saveName, patientInfo.name));
    });
  };

  return {
    mode, setMode, patientInfo, setPatientInfo, values, setValues, result, setResult,
    resultRef, captureRef, handlePatientChange, setToxValue, executeAnalysis, saveImg
  };
};
