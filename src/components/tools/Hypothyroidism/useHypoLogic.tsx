import { useState, useRef, useMemo } from 'react';
import html2canvas from 'html2canvas';
import { Mode, PatientData, ValueData, AnalysisResult } from './types';
import React from 'react';
import { saveImageFile, buildSaveFilename } from '../../common/saveImageFile';
import { useLang } from '../../../i18n/lang';
import { HYPO_TEXT, type ScenarioKey } from './i18n';

export const useHypoLogic = () => {
  const lang = useLang();
  const t = HYPO_TEXT[lang];
  const [mode, setMode] = useState<Mode>('diag');
  const [patient, setPatient] = useState<PatientData>({
    name: '',
    breed: '',
    sex: '',
    age: ''
  });
  const [values, setValues] = useState<ValueData>({
    t4: '',
    tsh: '',
    diagSymptom: '있음',
    manageSymptom: '개선됨'
  });
  const [raw, setRaw] = useState<{ key: ScenarioKey; mode: Mode; date: Date } | null>(null);
  
  const resultRef = useRef<HTMLDivElement>(null);
  const patientCardRef = useRef<HTMLDivElement>(null);
  const inputPanelRef = useRef<HTMLDivElement>(null);

  const handlePatientChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    const field = id.replace('pt_', '');
    setPatient(prev => ({ ...prev, [field]: value }));
  };

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, id, value } = e.target;
    if (name === 'diag_symptom') setValues(prev => ({ ...prev, diagSymptom: value }));
    else if (name === 'manage_symptom') setValues(prev => ({ ...prev, manageSymptom: value }));
    else setValues(prev => ({ ...prev, [id.replace('val_', '')]: value }));
  };

  const executeAnalysis = () => {
    if (values.t4 === "" || values.tsh === "") {
      alert(t.needValues);
      return;
    }

    const t4 = parseFloat(values.t4);
    const tsh = parseFloat(values.tsh);
    let key: ScenarioKey;

    if (mode === 'diag') {
      const hasSymptoms = values.diagSymptom === "있음";
      const isT4Low = t4 < 1.0;
      const isTshHigh = tsh > 0.5;
      if (isT4Low && isTshHigh) key = hasSymptoms ? 'confirmed' : 'asymptomaticAbnormal';
      else if (isT4Low && !isTshHigh) key = hasSymptoms ? 'equivocal' : 'ess';
      else if (!isT4Low && isTshHigh) key = hasSymptoms ? 'earlyCompensated' : 'asymptomaticCompensated';
      else key = 'euthyroid';
    } else {
      const isImproved = values.manageSymptom === '개선됨';
      const isT4Low = t4 < 1.0;
      const isT4High = t4 > 4.5;
      const isT4Normal = (t4 >= 1.0 && t4 <= 4.5);
      const isTshHigh = tsh > 0.5;
      const isTshNormalOrLow = tsh <= 0.5;
      if (isImproved) key = isT4Normal && isTshNormalOrLow ? 'goodControl' : isT4High ? 'overdose' : 'stable';
      else key = isT4Low || isTshHigh ? 'underdose' : isT4High ? 'toxicMisdiagnosis' : 'discordant';
    }

    setRaw({ key, mode, date: new Date() });

    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // 결과는 시나리오 키만 저장하고, 문구는 현재 언어로 매번 만든다
  const result: AnalysisResult | null = useMemo(() => {
    if (!raw) return null;
    const sc = t.scenarios[raw.key];
    return {
      resultClass: sc.cls,
      title: sc.title,
      actionMsg: sc.action,
      guideHtml: (
        <>
          {sc.body}
          {sc.bullets && (
            <ul>
              {sc.bullets.map(([label, text]) => <li key={label}><strong>{label}:</strong> {text}</li>)}
            </ul>
          )}
        </>
      ),
      modeLabel: t.modeLabel[raw.mode],
      today: raw.date.toLocaleDateString(lang === 'en' ? 'en-US' : 'ko-KR'),
    };
  }, [raw, t, lang]);
  const setResult = (v: null) => setRaw(v);

  const saveImg = (targetType: 'input' | 'result') => {
    const target = targetType === 'result' ? resultRef.current : inputPanelRef.current;
    if (!target || (targetType === 'result' && !result)) {
      alert(t.noScreen);
      return;
    }

    const modeLabelStr = t.fileMode[mode];
    const label = `${modeLabelStr}_${targetType === 'result' ? t.fileResult : t.fileInput}`;
    const filename = buildSaveFilename(`${t.fileTool}_${label}`, patient.name);

    html2canvas(patientCardRef.current!, { background: '#ffffff', scale: 2 } as any).then((ptCanvas: HTMLCanvasElement) => {
      html2canvas(target, { background: '#ffffff', scale: 2 } as any).then((mainCanvas: HTMLCanvasElement) => {
        if (targetType === 'result') {
          saveImageFile(mainCanvas.toDataURL('image/jpeg', 1.0), filename);
        } else {
          const combined = document.createElement('canvas');
          combined.width = mainCanvas.width;
          combined.height = ptCanvas.height + mainCanvas.height;
          const ctx = combined.getContext('2d');
          if (ctx) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, combined.width, combined.height);
            ctx.drawImage(ptCanvas, 0, 0);
            ctx.drawImage(mainCanvas, 0, ptCanvas.height);
            saveImageFile(combined.toDataURL('image/jpeg', 1.0), filename);
          }
        }
      });
    });
  };

  return {
    mode,
    setMode,
    patient,
    values,
    result,
    setResult,
    resultRef,
    patientCardRef,
    inputPanelRef,
    handlePatientChange,
    handleValueChange,
    executeAnalysis,
    saveImg
  };
};
