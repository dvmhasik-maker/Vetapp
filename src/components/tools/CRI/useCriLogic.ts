import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import html2canvas from 'html2canvas';
import type { CriInput, DrugEntry, Method, Species } from './types';
import { TLK_IDS } from './data/drugs';
import { applySpecies, customEntry, libraryEntry } from './logic/entries';
import { calculateCri } from './logic/calculate';
import { calculateInsulin } from './logic/insulin';
import { num } from './logic/units';
import { buildSaveFilename, saveImageFile } from '../../common/saveImageFile';

/** 수액 계산기에서 넘어온 값: ?species=dog&weight=5&rate=12.3&bag=500 */
const initialInput = (params: URLSearchParams): CriInput => {
  const species: Species = params.get('species') === 'cat' ? 'cat' : 'dog';
  return {
    species,
    weight: params.get('weight') ?? '',
    method: 'bag',
    bagVolume: params.get('bag') ?? '500',
    fluidRate: params.get('rate') ?? '',
    syringeVolume: '50',
    pumpRate: '2',
    insulinConc: '100',
    drugs: TLK_IDS.map(id => libraryEntry(id, species)),
  };
};

export const useCriLogic = () => {
  const [params] = useSearchParams();
  const [input, setInput] = useState<CriInput>(() => initialInput(params));
  const fromFluid = params.has('rate');
  const resultRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof CriInput>(key: K, value: CriInput[K]) => setInput(prev => ({ ...prev, [key]: value }));

  const setSpecies = (species: Species) =>
    setInput(prev => ({ ...prev, species, drugs: applySpecies(prev.drugs, species) }));
  const setMethod = (method: Method) => set('method', method);

  const addDrug = (libId: string | null) =>
    setInput(prev => ({ ...prev, drugs: [...prev.drugs, libId ? libraryEntry(libId, prev.species) : customEntry()] }));
  const updateDrug = (key: string, patch: Partial<DrugEntry>) =>
    setInput(prev => ({ ...prev, drugs: prev.drugs.map(d => (d.key === key ? { ...d, ...patch } : d)) }));
  const removeDrug = (key: string) => setInput(prev => ({ ...prev, drugs: prev.drugs.filter(d => d.key !== key) }));

  const result = useMemo(() => calculateCri(input), [input]);
  const insulin = useMemo(
    () => (input.method === 'insulin' ? calculateInsulin(input.species, num(input.weight), num(input.insulinConc)) : null),
    [input],
  );

  const saveImg = () => {
    if (!resultRef.current) return;
    html2canvas(resultRef.current, { background: '#ffffff', scale: 2, useCORS: true, logging: false } as any).then(canvas => {
      saveImageFile(canvas.toDataURL('image/jpeg', 0.9), buildSaveFilename(input.method === 'insulin' ? 'DKA인슐린' : 'CRI'));
    });
  };

  return { input, set, setSpecies, setMethod, addDrug, updateDrug, removeDrug, result, insulin, fromFluid, resultRef, saveImg };
};
