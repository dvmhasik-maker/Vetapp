import { useMemo, useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import type { Basis, DrugEntry, ObesityInput, Species } from './types';
import { applySpecies, customEntry, libraryEntry } from './logic/entries';
import { calculateObesity } from './logic/calculate';
import { buildSaveFilename, saveImageFile } from '../../common/saveImageFile';
import { useLang } from '../../../i18n/lang';
import { OBESITY_TEXT } from './i18n';

const INITIAL: ObesityInput = { species: 'dog', patientName: '', weight: '', bcs: null, manualIdeal: '' };

export const useObesityDosingLogic = () => {
  const lang = useLang();
  const t = OBESITY_TEXT[lang];
  const [input, setInput] = useState<ObesityInput>(INITIAL);
  const [drugs, setDrugs] = useState<DrugEntry[]>([]);
  const resultRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof ObesityInput>(key: K, value: ObesityInput[K]) => setInput(prev => ({ ...prev, [key]: value }));
  const setSpecies = (species: Species) => {
    set('species', species);
    setDrugs(prev => applySpecies(prev, species));
  };

  const addDrug = (basis: Basis, libId: string | null) =>
    setDrugs(prev => [...prev, libId ? libraryEntry(libId, input.species) : customEntry(basis)]);
  const updateDrug = (key: string, patch: Partial<DrugEntry>) =>
    setDrugs(prev => prev.map(d => (d.key === key ? { ...d, ...patch } : d)));
  const removeDrug = (key: string) => setDrugs(prev => prev.filter(d => d.key !== key));

  const reset = () => {
    setInput(INITIAL);
    setDrugs([]);
  };

  const result = useMemo(() => calculateObesity(input, drugs, lang, t), [input, drugs, lang, t]);

  const saveImg = () => {
    if (!resultRef.current) return;
    html2canvas(resultRef.current, { background: '#ffffff', scale: 2, useCORS: true, logging: false } as any).then(canvas => {
      saveImageFile(canvas.toDataURL('image/jpeg', 0.9), buildSaveFilename(t.saveName, input.patientName));
    });
  };

  return { input, set, setSpecies, drugs, addDrug, updateDrug, removeDrug, reset, result, resultRef, saveImg };
};
