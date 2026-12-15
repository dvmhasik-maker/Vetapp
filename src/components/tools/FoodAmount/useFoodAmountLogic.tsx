import { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { ResultData, Product } from './types';
import { statusConfig, brandProductPreset } from './data';
import { saveImageFile, buildSaveFilename } from '../../common/saveImageFile';
import { useLang } from '../../../i18n/lang';
import { FOOD_TEXT } from './i18n';

const formatFeedingUnitCount = (count: number, unit: string, and: string): string => {
  const quarters = Math.round(count * 4);
  if (quarters <= 0) return `0${unit}`;
  const whole = Math.floor(quarters / 4);
  const remainder = quarters % 4;
  const fractionText: Record<number, string> = { 1: '1/4', 2: '1/2', 3: '3/4' };
  if (remainder === 0) return `${whole}${unit}`;
  if (whole === 0) return `${fractionText[remainder]}${unit}`;
  return `${whole}${and}${fractionText[remainder]}${unit}`;
};

export const useFoodAmountLogic = () => {
  const lang = useLang();
  const t = FOOD_TEXT[lang];
  const [species, setSpecies] = useState<'dog' | 'cat'>('dog');
  const [petName, setPetName] = useState('');
  const [petAge, setPetAge] = useState('');
  const [petWeight, setPetWeight] = useState('');
  // 동일한 factor 값을 가진 항목이 있어 값 대신 인덱스로 선택 상태를 관리
  const [petStatus, setPetStatus] = useState<number>(2);
  const [brand, setBrand] = useState('royal_canin');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [result, setResult] = useState<ResultData | null>(null);

  const captureZoneRef = useRef<HTMLDivElement>(null);
  const resultColRef = useRef<HTMLDivElement>(null);

  const visibleProducts = brandProductPreset[species][brand] || [];

  useEffect(() => {
    setPetStatus(2);
  }, [species]);

  // 언어가 바뀌면 결과를 지우고, 해당 언어에 없는 제조사는 기본값으로
  useEffect(() => {
    setResult(null);
    if (!t.brandIds.includes(brand)) setBrand('royal_canin');
  }, [lang]);

  useEffect(() => {
    const products = brandProductPreset[species][brand] || [];
    setSelectedProduct(products[0] || null);
  }, [species, brand]);

  const calculateNutrition = () => {
    const weight = parseFloat(petWeight);
    if (isNaN(weight) || weight <= 0) {
      alert(t.needWeight);
      return;
    }

    if (!selectedProduct) {
      alert(t.needProduct);
      return;
    }

    const productKcal = selectedProduct.kcal;
    const rer = species === 'dog' ? (weight * 30) + 70 : weight * 40;
    const activeStatus = statusConfig[species][petStatus];
    const statusFactor = activeStatus.val;
    const der = rer * statusFactor;
    const totalFoodG = der / productKcal;

    const activeStatusText = t.statuses[species][petStatus] ?? activeStatus.text;
    const activeProductName = lang === 'en' ? (selectedProduct.englishName ?? selectedProduct.name) : selectedProduct.name;
    const brandNameMap = t.brandShort;

    let feedingUnitLabel: string;
    let feedingUnitSub: string;
    let feedingUnitValue: string;

    if (selectedProduct.form === 'wet' && selectedProduct.packageSizeG) {
      const unit = t.unit[selectedProduct.unit || '캔'];
      const unitCount = totalFoodG / selectedProduct.packageSizeG;
      feedingUnitLabel = t.unitLabel(unit);
      feedingUnitSub = t.unitSub(unit, selectedProduct.packageSizeG);
      feedingUnitValue = formatFeedingUnitCount(unitCount, lang === 'en' ? ` ${unit}` : unit, t.and);
    } else {
      const paperCupConvert = totalFoodG / 75;
      feedingUnitLabel = t.cupLabel;
      feedingUnitSub = t.cupSub;
      feedingUnitValue = t.cupValue(paperCupConvert.toFixed(1));
    }

    setResult({
      name: petName || t.petDefault,
      der: Math.round(der),
      kcalPerG: productKcal.toFixed(2),
      foodG: Math.round(totalFoodG),
      profile: `${t.speciesLabel[species]} / ${petAge || t.ageNone} / ${weight.toFixed(2)} kg`,
      status: `${activeStatusText} [Factor: ${statusFactor.toFixed(1)}]`,
      rer: Math.round(rer),
      foodInfo: `[${brandNameMap[brand]}] ${activeProductName}`,
      feedingUnitLabel,
      feedingUnitSub,
      feedingUnitValue,
      date: new Date().toLocaleDateString(t.dateLocale, { year: 'numeric', month: 'long', day: 'numeric' })
    });

    if (window.innerWidth < 1024) {
      setTimeout(() => {
        resultColRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  const exportToImage = () => {
    if (!captureZoneRef.current) return;
    html2canvas(captureZoneRef.current, { scale: 2.5, useCORS: true, backgroundColor: '#ffffff' } as any)
      .then((canvas: HTMLCanvasElement) => {
        saveImageFile(canvas.toDataURL('image/jpeg', 0.9), buildSaveFilename(t.saveName, petName));
      })
      .catch(() => alert(t.saveError));
  };

  return {
    species,
    setSpecies,
    petName,
    setPetName,
    petAge,
    setPetAge,
    petWeight,
    setPetWeight,
    petStatus,
    setPetStatus,
    brand,
    setBrand,
    visibleProducts,
    selectedProduct,
    setSelectedProduct,
    result,
    captureZoneRef,
    resultColRef,
    calculateNutrition,
    exportToImage
  };
};
