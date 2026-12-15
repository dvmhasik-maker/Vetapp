import { useState, useRef, useEffect } from 'react';
import { PatientData, FluidInput, FluidResult, KSupplementResult } from './types';
import { useLang } from '../../../i18n/lang';
import { FLUID_TEXT } from './i18n';

export const useFluidLogic = () => {
  const lang = useLang();
  const t = FLUID_TEXT[lang];
  const [patient, setPatient] = useState<PatientData>({
    species: 'dog',
    weight: '5.0'
  });
  const [input, setInput] = useState<FluidInput>({
    dehydration: 0,
    ongoingLoss: '0',
    potassium: '4.0',
    bagSize: 500
  });
  const [result, setResult] = useState<FluidResult | null>(null);

  const resultRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    calculateFluid();
  }, [patient, input, lang]);

  const calculateFluid = () => {
    const weight = parseFloat(patient.weight);
    if (isNaN(weight) || weight <= 0) return;

    const dehydPct = input.dehydration;
    const ongoingLoss = parseFloat(input.ongoingLoss) || 0;
    const kSerum = parseFloat(input.potassium) || 4.0;

    // 1. Maintenance (AAHA Guidelines)
    const maintenanceDaily = patient.species === 'dog'
        ? 132 * Math.pow(weight, 0.75)
        : 80 * Math.pow(weight, 0.75);

    // 2. Deficit (ml) = weight(kg) * %dehydration * 10
    const dehydrationDaily = weight * dehydPct * 10;

    // 3. Total 24h & Hourly Rate
    const totalDailyFluid = maintenanceDaily + dehydrationDaily + ongoingLoss;
    const hourlyFluidRate = totalDailyFluid / 24;

    // 4. Bag Duration
    const duration = input.bagSize / hourlyFluidRate;

    // 5. K+ Logic
    let kTarget = 0;
    let kStatusText = '';
    let kStatusClass = '';

    if (kSerum >= 3.5) {
      kTarget = 0;
      kStatusText = t.kStatus[0];
      kStatusClass = 'status-normal';
    } else if (kSerum >= 3.0) {
      kTarget = 20;
      kStatusText = t.kStatus[1];
      kStatusClass = 'status-warning';
    } else if (kSerum >= 2.5) {
      kTarget = 30;
      kStatusText = t.kStatus[2];
      kStatusClass = 'status-danger-soft';
    } else if (kSerum >= 2.0) {
      kTarget = 40;
      kStatusText = t.kStatus[3];
      kStatusClass = 'status-danger';
    } else {
      kTarget = 60;
      kStatusText = t.kStatus[4];
      kStatusClass = 'status-critical';
    }

    const mEqPerMl = 2; // KCL-40: 2mEq/mL
    
    const kSupplements: KSupplementResult[] = [
      {
        bagName: t.bags[0],
        volume: 100,
        addAmount: kTarget === 0 ? '0.0' : ((kTarget * 100 / 1000) / mEqPerMl).toFixed(1),
        totalK: kTarget === 0 ? '0.0' : (kTarget * 100 / 1000).toFixed(1),
        isLRS: false
      },
      {
        bagName: t.bags[1],
        volume: 500,
        addAmount: kTarget === 0 ? '0.0' : ((kTarget * 500 / 1000) / mEqPerMl).toFixed(1),
        totalK: kTarget === 0 ? '0.0' : (kTarget * 500 / 1000).toFixed(1),
        isLRS: false
      },
      {
        bagName: t.bags[2],
        volume: 500,
        addAmount: kTarget === 0 ? '0.0' : (Math.max(0, (kTarget * 500 / 1000) - 2) / mEqPerMl).toFixed(1),
        totalK: kTarget === 0 ? '2.0' : (kTarget * 500 / 1000).toFixed(1),
        isLRS: true
      }
    ];

    // 6. Safety Warning
    const maxSafeK = 0.5 * weight;
    const currentKRate = (hourlyFluidRate / 1000) * kTarget;
    const showSafetyWarning = kTarget > 0 && currentKRate >= maxSafeK;

    setResult({
      maintenance: Math.round(maintenanceDaily),
      deficit: Math.round(dehydrationDaily),
      ongoing: Math.round(ongoingLoss),
      total24h: Math.round(totalDailyFluid),
      hourlyRate: parseFloat(hourlyFluidRate.toFixed(1)),
      mlPerKgH: hourlyFluidRate / weight,
      bagSize: input.bagSize,
      bagDuration: duration.toFixed(1),
      kTarget,
      kStatusText,
      kStatusClass,
      kSupplements,
      maxSafeK,
      currentKRate,
      showSafetyWarning,
      species: patient.species,
      date: new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'ko-KR')
    });
  };

  return {
    patient,
    setPatient,
    input,
    setInput,
    result,
    resultRef
  };
};