import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import type { AsaGrade, PaInput, PaResult } from './types';
import { calculatePreAnesthetic } from './logic/calculate';
import { initialPaInput } from './initialInput';
import { saveImageFile, buildSaveFilename } from '../../common/saveImageFile';

export const usePreAnestheticLogic = () => {
  const [input, setInput] = useState<PaInput>(initialPaInput);
  const [result, setResult] = useState<PaResult | null>(null);
  const [asaOverride, setAsaOverride] = useState<AsaGrade | null>(null);
  const [error, setError] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);
  const drugRef = useRef<HTMLDivElement>(null);

  const calculate = () => {
    if (!(parseFloat(input.weight) > 0)) {
      setError('체중을 입력해 주세요. 응급약 용량 계산에 필요합니다.');
      return;
    }
    setError('');
    setResult(calculatePreAnesthetic(input));
    setAsaOverride(null);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const capture = (el: HTMLElement | null, toolName: string) => {
    if (!el) return;
    html2canvas(el, { background: '#ffffff', scale: 2, useCORS: true, logging: false } as any).then(canvas => {
      saveImageFile(canvas.toDataURL('image/jpeg', 0.9), buildSaveFilename(toolName, input.name));
    });
  };
  const saveImg = () => capture(resultRef.current, '마취전평가');
  const saveDrugImg = () => capture(drugRef.current, '응급약용량');

  return { input, setInput, result, asaOverride, setAsaOverride, error, calculate, saveImg, saveDrugImg, resultRef, drugRef };
};
