// 영어 화면용 약물 문구 — 용량·농도 등 숫자는 drugs.ts 하나만 사용한다
import type { DrugDef, Species } from '../types';
import type { Lang } from '../../../../i18n/lang';
import { DRUG_BY_ID } from './drugs';

type Sp = Partial<Record<Species, string>>;
interface DrugEn { name?: string; route?: string; note?: Sp; contraindicated?: Sp; alt?: Sp }

const GROUP_EN: Record<string, string> = {
  '항암제': 'Chemotherapy',
  '항암 보조': 'Chemo support',
  '진정 (개 라벨)': 'Sedation (dog label)',
  '면역억제': 'Immunosuppression',
  '마취 유도': 'Induction',
  '진정': 'Sedation',
  '오피오이드': 'Opioids',
  '국소마취제': 'Local anesthetics',
  '근이완제': 'Neuromuscular blockers',
};

const SOURCE_EN: Record<string, string> = {
  'Dexdomitor® (dexmedetomidine) 제품 라벨 — 개 용량 µg/m²': 'Dexdomitor® (dexmedetomidine) product label — canine dose in µg/m²',
  'Domitor® (medetomidine) 제품 라벨 — 개 용량 µg/m²': 'Domitor® (medetomidine) product label — canine dose in µg/m²',
};

const both = (s: string): Sp => ({ dog: s, cat: s });

const DRUG_EN: Record<string, DrugEn> = {
  doxorubicin: {
    note: { dog: 'Cardiotoxicity risk above cumulative 180–240 mg/m² — monitor with echocardiography', cat: 'Monitor for nephrotoxicity in cats' },
    alt: { dog: 'Dogs < 15 kg: 1 mg/kg', cat: 'Cats: 1 mg/kg' },
  },
  vincristine: { note: both('Perivascular extravasation causes tissue necrosis — use a clean IV catheter') },
  cyclophosphamide: { note: { dog: 'To prevent sterile hemorrhagic cystitis, give in the morning with diuretic/free water access' } },
  lomustine: { note: { dog: 'Oral capsules — round to available capsule size; monitor liver enzymes', cat: 'Oral capsules — commonly 10 mg/cat' } },
  dexrazoxane: { note: { dog: '10× the doxorubicin dose (10:1) — give within 30 min before doxorubicin' } },
  dexmed_iv: {
    note: { dog: 'Label sedation/analgesia dose. Lower µg/kg doses (weight-based section) are also common in practice' },
    contraindicated: { cat: 'Cats are dosed in µg/kg — use the weight-based dexmedetomidine entry' },
  },
  dexmed_im: {
    note: { dog: 'Label: sedation/analgesia 500 µg/m²; preanesthetic 125–375 µg/m² IM' },
    contraindicated: { cat: 'Cats are dosed in µg/kg — use the weight-based dexmedetomidine entry' },
  },
  medetomidine_iv: { contraindicated: { cat: 'Use µg/kg dosing in cats' } },
  medetomidine_im: { contraindicated: { cat: 'Use µg/kg dosing in cats' } },
  prednisolone_is: {
    name: 'Prednisolone (immunosuppressive)', route: 'PO, total daily dose',
    note: { dog: 'Dosing large dogs (≥ 25 kg) on m² rather than mg/kg reduces overdosing' },
    contraindicated: { cat: 'Use mg/kg dosing in cats (2–4 mg/kg/day)' },
    alt: { dog: 'Dogs < 25 kg: 2 mg/kg/day' },
  },
  azathioprine: {
    route: 'PO, once daily',
    note: { dog: '≈ 2 mg/kg — monitor for myelosuppression and hepatotoxicity (CBC, liver enzymes)' },
    contraindicated: { cat: 'Contraindicated in cats — severe myelosuppression' },
  },
  propofol: { route: 'IV, titrate to effect' },
  alfaxalone: { route: 'IV, titrate to effect' },
  ketamine: { name: 'Ketamine (induction)', route: 'IV, with a benzodiazepine' },
  fentanyl: { name: 'Fentanyl (bolus)' },
  lidocaine_iv: {
    name: 'Lidocaine IV bolus', route: 'IV, slowly',
    note: {
      dog: '2 mg/kg slowly IV, repeated — up to a cumulative 8 mg/kg (ventricular tachycardia)',
      cat: 'Antiarrhythmic: slowly IV, may repeat once or twice (no feline cumulative maximum listed). Very sensitive to CNS and cardiovascular depression — several sources advise against injectable analgesic use; monitor closely',
    },
  },
  bupivacaine_infil: {
    name: 'Bupivacaine local infiltration',
    note: { dog: 'Never give IV — cardiotoxic', cat: 'Most experts consider 1 mg/kg appropriate (one study safely used 2 mg/kg) · never give IV' },
  },
  bupivacaine_ip: {
    name: 'Bupivacaine intraperitoneal (OVH)',
    note: { dog: '3 mg/kg — 4.4 mg/kg using 0.25% solution also reported effective', cat: 'Divide into 3–4 sites' },
  },
  bupivacaine_epi: {
    name: 'Bupivacaine epidural',
    note: {
      dog: '0.5% solution, 1.25 mg/kg alone reported · higher doses (esp. with dexmedetomidine) risk cranial spread and respiratory compromise from intercostal block',
      cat: '0.5% solution, lumbosacral epidural — caudal epidural 0.22 mg/kg reported',
    },
  },
  rocuronium: { note: both('Requires controlled ventilation and neuromuscular monitoring') },
  atracurium: { note: both('Requires controlled ventilation and neuromuscular monitoring') },
};

/** 현재 언어로 표시할 약물 정의 (숫자 값은 원본 그대로) */
export const getDrug = (id: string, lang: Lang): DrugDef => {
  const d = DRUG_BY_ID[id];
  if (lang === 'ko') return d;
  const e = DRUG_EN[id] ?? {};
  const alt = d.altMgKg
    ? (Object.fromEntries(Object.entries(d.altMgKg).map(([s, v]) => [s, { ...v!, label: e.alt?.[s as Species] ?? v!.label }])) as DrugDef['altMgKg'])
    : undefined;
  return {
    ...d,
    name: e.name ?? d.name,
    group: GROUP_EN[d.group] ?? d.group,
    route: e.route ?? d.route,
    note: e.note ?? (d.note ? {} : undefined),
    contraindicated: e.contraindicated ?? d.contraindicated,
    altMgKg: alt,
    source: SOURCE_EN[d.source] ?? d.source,
  };
};
