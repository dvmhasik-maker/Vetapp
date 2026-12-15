import { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { saveImageFile, buildSaveFilename } from '../../common/saveImageFile';
import { CatObesityResult, ObesityCategory, ObesityBanner } from './types';
import { useLang, type Lang } from '../../../i18n/lang';
import { CAT_OBESITY_TEXT } from './i18n';

// FBMI(체지방률 %) = ((가슴둘레 / 0.7062) - 뒷다리길이) / 0.9156 - 뒷다리길이
function calcFbmi(chest: number, leg: number): number {
  return ((chest / 0.7062) - leg) / 0.9156 - leg;
}

const THEME: Record<ObesityCategory, Pick<ObesityBanner, 'theme' | 'icon'>> = {
  under: { theme: 'blue', icon: '⚠️' },
  normal: { theme: 'green', icon: '✅' },
  over: { theme: 'orange', icon: '📈' },
  obese: { theme: 'red', icon: '🔺' },
};

function classify(fbmi: number, lang: Lang): { category: ObesityCategory; label: string; banner: ObesityBanner } {
  const category: ObesityCategory = fbmi < 15 ? 'under' : fbmi < 30 ? 'normal' : fbmi < 42 ? 'over' : 'obese';
  const c = CAT_OBESITY_TEXT[lang].categories[category];
  return { category, label: c.label, banner: { ...THEME[category], ...c.banner } };
}

export const useCatObesityLogic = () => {
  const lang = useLang();
  const [chestInput, setChestInput] = useState('');
  const [legInput, setLegInput] = useState('');
  const [result, setResult] = useState<CatObesityResult | null>(null);

  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chest = parseFloat(chestInput);
    const leg = parseFloat(legInput);

    if (isNaN(chest) || chest <= 0 || isNaN(leg) || leg <= 0 || leg >= chest) {
      setResult(null);
      return;
    }

    const fbmi = calcFbmi(chest, leg);
    const { category, label, banner } = classify(fbmi, lang);

    setResult({ chest, leg, fbmi, category, categoryLabel: label, banner });
  }, [chestInput, legInput, lang]);

  const saveImg = () => {
    if (!resultRef.current) return;
    html2canvas(resultRef.current, { background: '#f8fafc', scale: 2 } as any).then(canvas => {
      saveImageFile(canvas.toDataURL('image/jpeg', 0.9), buildSaveFilename(CAT_OBESITY_TEXT[lang].saveName));
    });
  };

  return {
    chestInput, setChestInput,
    legInput, setLegInput,
    result,
    resultRef, saveImg
  };
};
