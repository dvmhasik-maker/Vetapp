import { useState, useRef } from 'react';
import { Species, Toxin, PoisonResult } from './types';
import { toxinDatabase } from './data';
import html2canvas from 'html2canvas';
import { useLang } from '../../../i18n/lang';

export const usePoisoningLogic = () => {
  const lang = useLang();
  const locale = lang === 'en' ? 'en-US' : 'ko-KR';
  const [species, setSpecies] = useState<Species>('dog');
  const [selectedToxin, setSelectedToxin] = useState<Toxin | null>(null);
  const [result, setResult] = useState<PoisonResult | null>(null);
  
  const resultRef = useRef<HTMLDivElement>(null);
  const captureRef = useRef<HTMLDivElement>(null);

  const selectToxin = (toxinId: string) => {
    const toxin = toxinDatabase.find(t => t.id === toxinId);
    if (!toxin) return;
    
    setSelectedToxin(toxin);
    const newResult: PoisonResult = {
      toxin,
      species,
      date: new Date().toLocaleDateString(locale)
    };
    setResult(newResult);

    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  };

  const handleSpeciesChange = (newSpecies: Species) => {
    setSpecies(newSpecies);
    if (selectedToxin) {
      // Update result if species changes
      setResult({
        toxin: selectedToxin,
        species: newSpecies,
        date: new Date().toLocaleDateString(locale)
      });
    }
  };

  const saveImg = () => {
    if (!captureRef.current || !selectedToxin) return;
    
    html2canvas(captureRef.current, { 
      background: species === 'dog' ? '#fffbeb' : '#eff6ff',
      scale: 2,
      useCORS: true,
      logging: false
    } as any).then((canvas) => {
      const link = document.createElement('a');
      const speciesName = lang === 'en' ? species : species === 'dog' ? '개' : '고양이';
      link.download = lang === 'en'
        ? `VETAPP_Toxicology_${selectedToxin.en.replace(/\s+/g, '-')}_(${speciesName})_${new Date().getTime()}.jpg`
        : `VETAPP_중독분석_${selectedToxin.ko}_(${speciesName})_${new Date().getTime()}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.9);
      link.click();
    });
  };

  return {
    species,
    setSpecies: handleSpeciesChange,
    selectedToxin,
    setSelectedToxin,
    result,
    resultRef,
    captureRef,
    selectToxin,
    saveImg
  };
};
