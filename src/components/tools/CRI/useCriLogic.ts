import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import html2canvas from 'html2canvas';
import type { CriInput, DrugEntry, Method, Species } from './types';
import { TLK_IDS } from './data/drugs';
import { applySpecies, customEntry, libraryEntry } from './logic/entries';
import { calculateCri } from './logic/calculate';
import { calculateInsulin } from './logic/insulin';
import { num } from './logic/units';
import { maintenanceRate } from './logic/maintenance';
import { buildSaveFilename, saveImageFile } from '../../common/saveImageFile';
import { useText } from '../../../i18n/lang';
import { CRI_TEXT } from './i18n';

/** 수액 계산기에서 넘어온 값: ?species=dog&weight=5&rate=12.3&bag=500 */
const initialInput = (params: URLSearchParams): CriInput => {
  const species: Species = params.get('species') === 'cat' ? 'cat' : 'dog';
  const weight = params.get('weight') ?? '';
  return {
    species,
    weight,
    method: 'bag',
    bagVolume: params.get('bag') ?? '500',
    fluidRate: params.get('rate') ?? maintenanceRate(species, num(weight)),
    syringeVolume: '50',
    pumpRate: '2',
    insulinConc: '100',
    drugs: TLK_IDS.map(id => libraryEntry(id, species)),
  };
};

export const useCriLogic = () => {
  const t = useText(CRI_TEXT);
  const [params] = useSearchParams();
  const [input, setInput] = useState<CriInput>(() => initialInput(params));
  const fromFluid = params.has('rate');
  // 수액 속도를 직접 입력하기 전까지는 체중·종에 맞춘 유지 수액 속도를 자동으로 채움
  const [rateAuto, setRateAuto] = useState(!fromFluid);
  const resultRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof CriInput>(key: K, value: CriInput[K]) => setInput(prev => ({ ...prev, [key]: value }));

  const autoRate = (prev: CriInput, species: Species, weight: string) =>
    rateAuto ? maintenanceRate(species, num(weight)) : prev.fluidRate;

  const setSpecies = (species: Species) =>
    setInput(prev => ({ ...prev, species, drugs: applySpecies(prev.drugs, species), fluidRate: autoRate(prev, species, prev.weight) }));
  const setWeight = (weight: string) =>
    setInput(prev => ({ ...prev, weight, fluidRate: autoRate(prev, prev.species, weight) }));
  const setFluidRate = (fluidRate: string) => {
    setRateAuto(false);
    set('fluidRate', fluidRate);
  };
  const resetFluidRate = () => {
    setRateAuto(true);
    setInput(prev => ({ ...prev, fluidRate: maintenanceRate(prev.species, num(prev.weight)) }));
  };
  const setMethod = (method: Method) => set('method', method);

  const addDrug = (libId: string | null) =>
    setInput(prev => ({ ...prev, drugs: [...prev.drugs, libId ? libraryEntry(libId, prev.species) : customEntry()] }));
  const updateDrug = (key: string, patch: Partial<DrugEntry>) =>
    setInput(prev => ({ ...prev, drugs: prev.drugs.map(d => (d.key === key ? { ...d, ...patch } : d)) }));
  const removeDrug = (key: string) => setInput(prev => ({ ...prev, drugs: prev.drugs.filter(d => d.key !== key) }));

  const result = useMemo(() => calculateCri(input, t.w), [input, t]);
  const insulin = useMemo(
    () => (input.method === 'insulin' ? calculateInsulin(input.species, num(input.weight), num(input.insulinConc)) : null),
    [input],
  );

  const saveImg = () => {
    if (!resultRef.current) return;
    html2canvas(resultRef.current, { background: '#ffffff', scale: 2, useCORS: true, logging: false } as any).then(canvas => {
      saveImageFile(canvas.toDataURL('image/jpeg', 0.9), buildSaveFilename(input.method === 'insulin' ? t.saveName.insulin : t.saveName.cri));
    });
  };

  return { input, set, setSpecies, setWeight, setFluidRate, resetFluidRate, rateAuto, setMethod, addDrug, updateDrug, removeDrug, result, insulin, fromFluid, resultRef, saveImg };
};
