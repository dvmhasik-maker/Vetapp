import { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { Species, PatientInfo, DogInput, CatInput, EchoResult, EchoResultItem } from './types';
import { calculateCat } from './cat/calculateCat';
import { saveImageFile, buildSaveFilename } from '../../common/saveImageFile';
import { useLang } from '../../../i18n/lang';
import { dogItemsToEnglish } from './dogEn';
import { catToEnglish } from './cat/en';

const initialPatientInfo: PatientInfo = {
  name: '',
  breed: '',
  sex: '',
  age: ''
};

const initialDogInput: DogInput = {
  weight: '', LVOT_len: '', LVIDd: '', LVIDs: '', FS: '', EPSS: '',
  LA_Ao: '', Ao: '', MPA_Ao: '', RPAD: '', TAPSE: '', PA_vel: '', PV_AT: '', PV_ET: '', PR_vel: '', MV_E: '', DTE: '',
  MV_A: '', MCO: '', MV_Eprime: '', MV_Sprime: '', MR_Vol: '',
  MR_V1V3: '', TR_vel: '', LVOT_VTI: '', AV_vel: '', LV_ET: '',
  LV_PEP: '', HR: '', IVRT: ''
};

const initialCatInput: CatInput = {
  weight: '', HR: '',
  predisposed: '', chfStatus: '', ateHistory: '', refractory: '', gallop: '', arrhythmia: '', syncope: '', RR: '',
  LVform: [], SEC: '', thrombus: '', D2_IVSd: '', D2_LVPWd: '', LA_len: '', RA_RV_dilation: '', EM_scar: '', RWMA: '',
  LVOT_len: '', LVOT_turb: '', SAM: '',
  D2_LVwall: '', PM: '', M_IVSd: '', M_LVIDd: '', M_LVPWd: '', M_LVIDs: '', FS: '', EPSS: '',
  LA_Ao: '', M_LAFS: '', LAA_vel: '', PA_turb: '', PA_vel: '', PR_vel: '',
  MV_E: '', MV_A: '', MV_Eprime: '', MV_Aprime: '', MV_Sprime: '', MR_vel: '', TR_vel: '',
  LVOT_vel: '', LVOT_VTI: '', AV_vel: '', ET: '', PEP: ''
};

export const useEchoLogic = () => {
  const lang = useLang();
  const en = lang === 'en';
  const locale = en ? 'en-US' : 'ko-KR';
  const [species, setSpecies] = useState<Species>('dog');
  const [patientInfo, setPatientInfo] = useState<PatientInfo>(initialPatientInfo);
  const [dogInput, setDogInput] = useState<DogInput>(initialDogInput);
  const [catInput, setCatInput] = useState<CatInput>(initialCatInput);
  const [result, setResult] = useState<EchoResult | null>(null);
  
  const resultRef = useRef<HTMLDivElement>(null);
  const captureRef = useRef<HTMLDivElement>(null);

  // 결과 문구는 분석 시점 언어로 만들어지므로 언어가 바뀌면 지운다
  useEffect(() => { setResult(null); }, [lang]);

  const v = (val: string) => {
    const n = parseFloat(val);
    return isNaN(n) ? 0 : n;
  };

  const calculateDog = () => {
    const weight = v(dogInput.weight);
    const lvotLen = v(dogInput.LVOT_len);
    const lvotVTI = v(dogInput.LVOT_VTI);
    const r = lvotLen * 10 / 2 * 0.1;
    const SV = Math.PI * r * r * lvotVTI;
    const CO = SV * v(dogInput.HR);
    const LVIDDN = (weight > 0) ? v(dogInput.LVIDd) / Math.pow(weight, 0.294) : 0;
    const mrVol = v(dogInput.MR_Vol);
    const mrFrac = ((mrVol + SV) > 0) ? (mrVol / (mrVol + SV)) * 100 : 0;
    const mvE = v(dogInput.MV_E);
    const ivrt = v(dogInput.IVRT);
    const EIVRT = (ivrt > 0) ? (mvE * 100) / ivrt : 0;
    const lvET = v(dogInput.LV_ET);
    const PEPET = (lvET > 0) ? v(dogInput.LV_PEP) / lvET : 0;
    const TEI = (lvET > 0) ? (v(dogInput.MCO) - lvET) / lvET : 0;
    const mrV1V3 = v(dogInput.MR_V1V3);
    const dPdt = (mrV1V3 > 0) ? 32000 / mrV1V3 : 0;
    const mvA = v(dogInput.MV_A);
    const EA = (mvA > 0) ? mvE / mvA : 0;
    const mvEp = v(dogInput.MV_Eprime);
    const EEp = (mvEp > 0) ? (mvE * 100) / mvEp : 0;
    const tapse = v(dogInput.TAPSE);
    const ao = v(dogInput.Ao);
    const tapseAo = (ao > 0 && tapse > 0) ? tapse / ao : 0;
    const pvAT = v(dogInput.PV_AT);
    const pvET = v(dogInput.PV_ET);
    const atEtRatio = (pvET > 0) ? pvAT / pvET : 0;

    const normLVIDd = (weight > 0) ? 1.53 * Math.pow(weight, 0.294) : null;
    const normLVIDs = (weight > 0) ? 0.95 * Math.pow(weight, 0.315) : null;
    const normSV = (weight > 0) ? 2 * weight : null;
    const normCO = (weight > 0) ? 250 * weight : null;

    const items: EchoResultItem[] = [
      { group: 'Volume Overload', name: 'LVIDDN', val: LVIDDN, normal: 1.7, range: null, inv: false, lo: '정상', hi: 'DMVD 의심' },
      { group: 'Volume Overload', name: 'MV E wave', val: mvE, normal: null, range: [0.7, 1.0], inv: false, lo: 'LV 충만기압 감소', hi: 'LV 충만기압 증가 (1.25이상→DMVD)', loColor: '#e67e22' },
      { group: 'Volume Overload', name: 'MR Fraction(PISA)', val: mrFrac, normal: null, range: [5, 33], inv: false, lo: '정상', mid: '경미한 MR', hi: 'MR 존재', normalLabel: '< 5' },
      { group: 'Volume Overload', name: 'E/IVRT ratio', val: EIVRT, normal: 1.25, range: null, inv: false, lo: '정상', hi: 'LV 충만기압 증가 (2.5이상→DMVD)' },
      { group: 'Volume Overload', name: 'LA/Ao ratio', val: v(dogInput.LA_Ao), normal: 1.6, range: null, inv: false, lo: '정상', hi: 'LA 비대' },
      
      { group: 'Myocardial Failure', name: 'LVIDd', val: v(dogInput.LVIDd), normal: normLVIDd, range: null, inv: false, lo: '정상', hi: 'Preload 증가 / 수축능력 저하' },
      { group: 'Myocardial Failure', name: 'LVIDs', val: v(dogInput.LVIDs), normal: normLVIDs, range: null, inv: false, lo: '정상', hi: 'Afterload 증가 & 수축능력 저하' },
      // FS 정상 25~45%, <15% 중증 저하, 15~25% 경도~중등도 저하, >45% 과역동성(용적과부하 등에서 심근기능저하를 가릴 수 있음)
      { group: 'Myocardial Failure', name: 'FS (%)', val: v(dogInput.FS), normal: null, range: [15, 45], splits: [25], midLabels: ['경도~중등도 저하 (FS 감소)', '정상'], inv: true, lo: '중증 저하 (FS 감소)', hi: '과역동성 (Hyperdynamic)', hiColor: '#e67e22', normalLabel: '25 ~ 45' },
      // EPSS 정상 상한 0.6cm(6mm) — 0.65cm(6.5mm)는 도베르만 DCM 특이적 컷오프였음, 범용 기준은 0.6cm이 더 통상적
      { group: 'Myocardial Failure', name: 'EPSS', val: v(dogInput.EPSS), normal: 0.6, range: null, inv: false, lo: '정상', hi: '수축능력 저하 (EPSS 증가)' },
      { group: 'Myocardial Failure', name: 'LV PEP/ET', val: PEPET, normal: 0.41, range: null, inv: false, lo: '정상', hi: '수축능력 저하' },
      { group: 'Myocardial Failure', name: 'Tei : LV IMP', val: TEI, normal: 0.48, range: null, inv: false, lo: '정상', hi: '수축능력 저하' },
      { group: 'Myocardial Failure', name: 'dP/dt', val: dPdt, normal: 1200, range: null, inv: true, lo: '수축능력 저하', hi: '정상' },
      { group: 'Myocardial Failure', name: "MV S' wave", val: v(dogInput.MV_Sprime), normal: 7.6, range: null, inv: true, lo: '심실 수축 기능 저하', hi: '정상' },
      { group: 'Myocardial Failure', name: 'SV', val: SV, normal: normSV, range: null, inv: true, lo: '심박출량 저하', hi: '정상 이상' },
      { group: 'Myocardial Failure', name: 'CO', val: CO, normal: normCO, range: null, inv: true, lo: '심박출량 저하', hi: '정상 이상' },
      
      { group: 'Diastolic Failure', name: 'MV E/A ratio', val: EA, normal: null, range: [1.0, 2.0], inv: false, lo: '이완기능부전 stage 1', hi: '이완기능부전 stage 3', loColor: '#e67e22' },
      { group: 'Diastolic Failure', name: 'DTE', val: v(dogInput.DTE), normal: null, range: [60, 100], inv: false, lo: '이완기능부전 stage 3', hi: '이완기능부전 stage 1', hiColor: '#e67e22' },
      { group: 'Diastolic Failure', name: "MV E/E' ratio", val: EEp, normal: 12.0, range: null, inv: false, lo: '정상', hi: '이완기능부전 stage 1b 이상' },
      { group: 'Diastolic Failure', name: 'IVRT', val: ivrt, normal: null, range: [41, 65], inv: false, lo: '이완기능부전 stage 3', hi: '이완기능부전 stage 1', hiColor: '#e67e22' },
      
      // MPA/Ao: 1.0 미만 정상, 1.0~1.15 경미한 폐동맥 확장, 1.15 이상 명확한 폐동맥 확장
      { group: 'Pulmonary Hypertension', name: 'MPA/Ao ratio', val: v(dogInput.MPA_Ao), normal: null, range: [1.0, 1.15], inv: false, lo: '정상', mid: '경미한 폐동맥 확장', hi: '명확한 폐동맥 확장', normalLabel: '< 1.0' },
      // RPAD index 30%: <30%가 TRPG>50mmHg 예측 (Visser 등)
      { group: 'Pulmonary Hypertension', name: 'RPAD index', val: v(dogInput.RPAD), normal: 30, range: null, inv: true, lo: 'PAH 의심', hi: '정상' },
      // AT/ET ratio <0.30: TRPG>50mmHg 예측 특이도 0.97 (단일 컷오프, 기존 0.25/0.42 이중 기준보다 근거 명확)
      { group: 'Pulmonary Hypertension', name: 'PV AT/ET ratio', val: atEtRatio, normal: 0.3, range: null, inv: true, lo: 'PAH 강력히 의심 (특이도 높음)', hi: '정상' },
      { group: 'Pulmonary Hypertension', name: 'TR 속도', val: v(dogInput.TR_vel), normal: null, range: [2.8, 3.4], inv: false, lo: '정상', mid: 'PAH 중등도 가능성 (추가 소견 확인)', hi: 'PAH 고확률 (수축기)', normalLabel: '< 2.8' },
      { group: 'Pulmonary Hypertension', name: 'PR 속도', val: v(dogInput.PR_vel), normal: 2.0, range: null, inv: false, lo: '정상', hi: 'PAH (이완기) / PDA' },
      // TAPSE:Ao > 0.65가 정상 (체중 대신 대동맥 직경으로 정규화, 체중 오차 영향 적고 중증 PH 감별에 검증됨)
      { group: 'Pulmonary Hypertension', name: 'TAPSE:Ao', val: tapseAo, normal: 0.65, range: null, inv: true, lo: '우심실 수축기능 저하 (중증 PH 의심)', hi: '정상' },

      // AS: 정상<2.0, 경계 2.0~2.5, 경증 2.5~3.5, 중등도 3.5~4.5, 중증 >4.5 m/s (Bonagura/Crofton 등 SAS grading)
      { group: 'Valvular Stenosis', name: 'AV 속도 (대동맥협착)', val: v(dogInput.AV_vel), normal: null, range: [2.0, 4.5], splits: [2.5, 3.5], midLabels: ['AS 의심 (경계/애매)', 'AS 의심 (경증)', 'AS 의심 (중등도)'], midColors: ['#f39c12', '#e67e22', '#d35400'], inv: false, lo: '정상', hi: '중증 AS 의심', normalLabel: '< 2.0' },
      // PS: 정상<1.5, 경증 1.5~3.0, 중등도 3.0~4.0, 중증 >4.0 m/s (Bussadori 등 PS grading, SAS와 별도 기준)
      { group: 'Valvular Stenosis', name: 'PV 속도 (폐동맥협착)', val: v(dogInput.PA_vel), normal: null, range: [1.5, 4.0], splits: [3.0], midLabels: ['PS 의심 (경증)', 'PS 의심 (중등도)'], midColors: ['#e67e22', '#d35400'], inv: false, lo: '정상', hi: '중증 PS 의심', normalLabel: '< 1.5' },
    ];

    setResult({
      species: 'dog',
      patientInfo,
      items: en ? dogItemsToEnglish(items) : items,
      date: new Date().toLocaleDateString(locale)
    });
  };

  const runCatAnalysis = () => {
    setResult({
      species: 'cat',
      patientInfo,
      items: [],
      cat: en ? catToEnglish(calculateCat(catInput)) : calculateCat(catInput),
      date: new Date().toLocaleDateString(locale)
    });
  };

  const calculateEcho = () => {
    if (species === 'dog') calculateDog();
    else runCatAnalysis();
    
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const saveImg = () => {
    if (!resultRef.current) return;

    html2canvas(resultRef.current, { background: '#ffffff', scale: 2, useCORS: true, logging: false } as any)
      .then((canvas) => {
        saveImageFile(canvas.toDataURL('image/jpeg', 0.9), buildSaveFilename(en ? 'Echocardiography' : '심초음파분석', patientInfo.name));
      });
  };

  return {
    species, setSpecies,
    patientInfo, setPatientInfo,
    dogInput, setDogInput,
    catInput, setCatInput,
    result, setResult,
    resultRef, captureRef,
    calculateEcho,
    saveImg
  };
};
