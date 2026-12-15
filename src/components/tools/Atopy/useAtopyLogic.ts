import { useState, useRef } from 'react';
import { atopyBreedData } from './data';
import { useLang } from '../../../i18n/lang';

export const useAtopyLogic = () => {
  const [selectedBreedId, setSelectedBreedId] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const en = useLang() === 'en';
  const sortedBreeds = [...atopyBreedData].sort((a, b) => (en ? a.en.localeCompare(b.en, 'en') : a.ko.localeCompare(b.ko, 'ko')));

  const selectedBreed = atopyBreedData.find(b => b.id === selectedBreedId) || null;

  const selectBreed = (id: string) => {
    setSelectedBreedId(id);
  };

  return {
    sortedBreeds,
    selectedBreed,
    selectBreed,
    resultRef
  };
};
