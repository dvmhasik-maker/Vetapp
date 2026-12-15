// 비만 보정 용량 약물 목록 — 농도는 흔한 시판 제제 기준(화면에서 변경 가능)
import type { Basis, DrugDef, Species } from '../types';

const SRC_ONC = "Withrow & MacEwen's Small Animal Clinical Oncology 6th ed. · Plumb's Veterinary Drug Handbook 10th ed.";
const SRC_DEX = 'Dexdomitor® (dexmedetomidine) 제품 라벨 — 개 용량 µg/m²';
const SRC_MED = 'Domitor® (medetomidine) 제품 라벨 — 개 용량 µg/m²';
const SRC_IMHA = 'Swann JW, et al. ACVIM consensus statement on the treatment of IMHA in dogs. JVIM 2019;33:1141–1172';
const SRC_WSAVA = 'WSAVA 2022 Pain Guidelines (Monteiro et al., JSAP 2023)';
const SRC_AAHA = '2020 AAHA Anesthesia and Monitoring Guidelines (Grubb et al., JAAHA 2020)';
const SRC_PLUMB_LIDO = "Plumb's Veterinary Drug Handbook 10th ed. (2023) — Lidocaine, p.758";
const SRC_PLUMB_BUPI = "Plumb's Veterinary Drug Handbook 10th ed. (2023) — Bupivacaine, pp.145–146";
const SRC_LJ ="Lumb & Jones' Veterinary Anesthesia and Analgesia 6th ed.";

const both = (lo: number, hi: number, def: number) => ({ dog: { lo, hi, def }, cat: { lo, hi, def } });

export const DRUGS: DrugDef[] = [
  // ── BSA 기준 (mg/m², µg/m²) ─────────────────────────────
  {
    id: 'doxorubicin', name: 'Doxorubicin', basis: 'bsa', group: '항암제', doseUnit: 'mg/m²', conc: 2, concUnit: 'mg/mL', step: 1,
    range: { dog: { lo: 25, hi: 30, def: 30 }, cat: { lo: 20, hi: 25, def: 25 } },
    reducible: true,
    altMgKg: {
      dog: { dose: 1, below: 15, label: '15 kg 미만 개는 1 mg/kg' },
      cat: { dose: 1, below: Infinity, label: '고양이는 1 mg/kg' },
    },
    note: { dog: '누적 용량(180–240 mg/m²) 이상에서 심독성 위험 — 심초음파 모니터링', cat: '고양이는 신독성 주의' },
    source: SRC_ONC,
  },
  {
    id: 'vincristine', name: 'Vincristine', basis: 'bsa', group: '항암제', doseUnit: 'mg/m²', conc: 1, concUnit: 'mg/mL', step: 0.05,
    range: { dog: { lo: 0.5, hi: 0.75, def: 0.7 }, cat: { lo: 0.5, hi: 0.7, def: 0.7 } },
    reducible: true, note: { dog: '혈관외 유출 시 조직 괴사 — 깨끗한 IV 라인', cat: '혈관외 유출 시 조직 괴사 — 깨끗한 IV 라인' },
    source: SRC_ONC,
  },
  {
    id: 'vinblastine', name: 'Vinblastine', basis: 'bsa', group: '항암제', doseUnit: 'mg/m²', conc: 1, concUnit: 'mg/mL', step: 0.1,
    range: { dog: { lo: 2, hi: 3, def: 2.5 }, cat: { lo: 2, hi: 2, def: 2 } },
    reducible: true, source: SRC_ONC,
  },
  {
    id: 'cyclophosphamide', name: 'Cyclophosphamide', basis: 'bsa', group: '항암제', doseUnit: 'mg/m²', conc: 20, concUnit: 'mg/mL', step: 10,
    range: { dog: { lo: 200, hi: 250, def: 250 }, cat: { lo: 200, hi: 200, def: 200 } },
    reducible: true, note: { dog: '무균성 출혈성 방광염 예방 — 오전 투여, 이뇨제·음수 권장' },
    source: SRC_ONC,
  },
  {
    id: 'carboplatin', name: 'Carboplatin', basis: 'bsa', group: '항암제', doseUnit: 'mg/m²', conc: 10, concUnit: 'mg/mL', step: 10,
    range: { dog: { lo: 250, hi: 300, def: 300 }, cat: { lo: 200, hi: 240, def: 240 } },
    reducible: true, source: SRC_ONC,
  },
  {
    id: 'lomustine', name: 'Lomustine (CCNU)', basis: 'bsa', group: '항암제', doseUnit: 'mg/m²', concUnit: 'mg/mL', step: 5, route: 'PO',
    range: { dog: { lo: 60, hi: 90, def: 70 }, cat: { lo: 50, hi: 60, def: 50 } },
    reducible: true, note: { dog: '경구 캡슐 — 가까운 캡슐 용량으로 조정, 간 수치 모니터링', cat: '경구 캡슐 — 흔히 10 mg/두 사용' },
    source: SRC_ONC,
  },
  {
    id: 'mitoxantrone', name: 'Mitoxantrone', basis: 'bsa', group: '항암제', doseUnit: 'mg/m²', conc: 2, concUnit: 'mg/mL', step: 0.5,
    range: { dog: { lo: 5, hi: 5.5, def: 5.5 }, cat: { lo: 6, hi: 6.5, def: 6 } },
    reducible: true, source: SRC_ONC,
  },
  {
    id: 'dexrazoxane', name: 'Dexrazoxane', basis: 'bsa', group: '항암 보조', doseUnit: 'mg/m²', conc: 10, concUnit: 'mg/mL', step: 10,
    range: { dog: { lo: 250, hi: 300, def: 300 } },
    reducible: true,
    note: { dog: '독소루비신 용량의 10배(10:1) — 독소루비신 투여 30분 이내 선행' },
    source: SRC_ONC,
  },
  {
    id: 'dexmed_iv', name: 'Dexmedetomidine IV', basis: 'bsa', group: '진정 (개 라벨)', doseUnit: 'µg/m²', conc: 500, concUnit: 'µg/mL', step: 25,
    range: { dog: { lo: 125, hi: 375, def: 375 } }, route: 'IV', reversalFactor: 10,
    note: { dog: '라벨 진정·진통 용량. 실제 임상에서는 µg/kg 저용량(보정 체중 탭)도 흔히 사용' },
    contraindicated: { cat: '고양이는 µg/kg 용량 — 보정 체중 기준 dexmedetomidine을 사용하세요' },
    source: SRC_DEX,
  },
  {
    id: 'dexmed_im', name: 'Dexmedetomidine IM', basis: 'bsa', group: '진정 (개 라벨)', doseUnit: 'µg/m²', conc: 500, concUnit: 'µg/mL', step: 25,
    range: { dog: { lo: 125, hi: 500, def: 500 } }, route: 'IM', reversalFactor: 10,
    note: { dog: '라벨: 진정·진통 500 µg/m², 마취 전 투약 125–375 µg/m² IM' },
    contraindicated: { cat: '고양이는 µg/kg 용량 — 보정 체중 기준 dexmedetomidine을 사용하세요' },
    source: SRC_DEX,
  },
  {
    id: 'medetomidine_iv', name: 'Medetomidine IV', basis: 'bsa', group: '진정 (개 라벨)', doseUnit: 'µg/m²', conc: 1000, concUnit: 'µg/mL', step: 50,
    range: { dog: { lo: 750, hi: 750, def: 750 } }, route: 'IV', reversalFactor: 5,
    contraindicated: { cat: '고양이는 µg/kg 용량을 사용하세요' },
    source: SRC_MED,
  },
  {
    id: 'medetomidine_im', name: 'Medetomidine IM', basis: 'bsa', group: '진정 (개 라벨)', doseUnit: 'µg/m²', conc: 1000, concUnit: 'µg/mL', step: 50,
    range: { dog: { lo: 1000, hi: 1000, def: 1000 } }, route: 'IM', reversalFactor: 5,
    contraindicated: { cat: '고양이는 µg/kg 용량을 사용하세요' },
    source: SRC_MED,
  },
  {
    id: 'prednisolone_is', name: 'Prednisolone (면역억제)', basis: 'bsa', group: '면역억제', doseUnit: 'mg/m²', concUnit: 'mg/mL', step: 5, route: 'PO, 1일 총량',
    range: { dog: { lo: 50, hi: 60, def: 60 } },
    altMgKg: { dog: { dose: 2, below: 25, label: '25 kg 미만 개는 2 mg/kg/일' } },
    note: { dog: '25 kg 이상 대형견은 mg/kg 대신 m² 기준으로 과량 투여를 줄임' },
    contraindicated: { cat: '고양이는 mg/kg 용량(2–4 mg/kg/일)을 사용하세요' },
    source: SRC_IMHA,
  },
  {
    id: 'azathioprine', name: 'Azathioprine', basis: 'bsa', group: '면역억제', doseUnit: 'mg/m²', concUnit: 'mg/mL', step: 5, route: 'PO, 1일 1회',
    range: { dog: { lo: 50, hi: 50, def: 50 } },
    note: { dog: '≈ 2 mg/kg — 골수억제·간독성 모니터링 (CBC·간 수치)' },
    contraindicated: { cat: '고양이 금기 — 심한 골수억제' },
    source: SRC_IMHA,
  },

  // ── 보정 체중 기준 (mg/kg, µg/kg) ──────────────────────
  {
    id: 'propofol', name: 'Propofol', basis: 'kg', group: '마취 유도', doseUnit: 'mg/kg', conc: 10, concUnit: 'mg/mL', step: 0.5, route: 'IV, 효과 보며 적정',
    range: both(2, 6, 4), source: SRC_AAHA,
  },
  {
    id: 'alfaxalone', name: 'Alfaxalone', basis: 'kg', group: '마취 유도', doseUnit: 'mg/kg', conc: 10, concUnit: 'mg/mL', step: 0.5, route: 'IV, 효과 보며 적정',
    range: { dog: { lo: 1, hi: 3, def: 2 }, cat: { lo: 2, hi: 5, def: 3 } }, source: SRC_AAHA,
  },
  {
    id: 'ketamine', name: 'Ketamine (유도)', basis: 'kg', group: '마취 유도', doseUnit: 'mg/kg', conc: 50, concUnit: 'mg/mL', step: 0.5, route: 'IV, 벤조디아제핀 병용',
    range: both(3, 10, 5), source: SRC_AAHA,
  },
  {
    id: 'dexmed_kg', name: 'Dexmedetomidine', basis: 'kg', group: '진정', doseUnit: 'µg/kg', conc: 500, concUnit: 'µg/mL', step: 0.5, route: 'IM/IV',
    range: { dog: { lo: 1, hi: 5, def: 3 }, cat: { lo: 3, hi: 10, def: 5 } }, reversalFactor: 10, source: SRC_WSAVA,
  },
  {
    id: 'acepromazine', name: 'Acepromazine', basis: 'kg', group: '진정', doseUnit: 'mg/kg', conc: 10, concUnit: 'mg/mL', step: 0.005, route: 'IM/IV',
    range: { dog: { lo: 0.01, hi: 0.03, def: 0.02 }, cat: { lo: 0.02, hi: 0.05, def: 0.03 } }, source: SRC_WSAVA,
  },
  {
    id: 'midazolam', name: 'Midazolam', basis: 'kg', group: '진정', doseUnit: 'mg/kg', conc: 5, concUnit: 'mg/mL', step: 0.05, route: 'IM/IV',
    range: both(0.1, 0.3, 0.2), source: SRC_AAHA,
  },
  {
    id: 'diazepam', name: 'Diazepam', basis: 'kg', group: '진정', doseUnit: 'mg/kg', conc: 5, concUnit: 'mg/mL', step: 0.05, route: 'IV',
    range: both(0.2, 0.5, 0.25), source: SRC_AAHA,
  },
  {
    id: 'methadone', name: 'Methadone', basis: 'kg', group: '오피오이드', doseUnit: 'mg/kg', conc: 10, concUnit: 'mg/mL', step: 0.05, route: 'IM/IV',
    range: { dog: { lo: 0.2, hi: 0.5, def: 0.3 }, cat: { lo: 0.2, hi: 0.3, def: 0.2 } }, source: SRC_WSAVA,
  },
  {
    id: 'morphine', name: 'Morphine', basis: 'kg', group: '오피오이드', doseUnit: 'mg/kg', conc: 10, concUnit: 'mg/mL', step: 0.05, route: 'IM',
    range: { dog: { lo: 0.2, hi: 0.5, def: 0.3 }, cat: { lo: 0.1, hi: 0.2, def: 0.1 } }, source: SRC_WSAVA,
  },
  {
    id: 'hydromorphone', name: 'Hydromorphone', basis: 'kg', group: '오피오이드', doseUnit: 'mg/kg', conc: 2, concUnit: 'mg/mL', step: 0.005, route: 'IM/IV',
    range: { dog: { lo: 0.05, hi: 0.1, def: 0.1 }, cat: { lo: 0.025, hi: 0.05, def: 0.05 } }, source: SRC_WSAVA,
  },
  {
    id: 'butorphanol', name: 'Butorphanol', basis: 'kg', group: '오피오이드', doseUnit: 'mg/kg', conc: 10, concUnit: 'mg/mL', step: 0.05, route: 'IM/IV',
    range: both(0.2, 0.4, 0.2), source: SRC_WSAVA,
  },
  {
    id: 'buprenorphine', name: 'Buprenorphine', basis: 'kg', group: '오피오이드', doseUnit: 'mg/kg', conc: 0.3, concUnit: 'mg/mL', step: 0.005, route: 'IM/IV',
    range: { dog: { lo: 0.01, hi: 0.02, def: 0.02 }, cat: { lo: 0.02, hi: 0.03, def: 0.02 } }, source: SRC_WSAVA,
  },
  {
    id: 'fentanyl', name: 'Fentanyl (볼루스)', basis: 'kg', group: '오피오이드', doseUnit: 'µg/kg', conc: 50, concUnit: 'µg/mL', step: 0.5, route: 'IV',
    range: both(2, 5, 3), source: SRC_WSAVA,
  },
  {
    id: 'lidocaine_iv', name: 'Lidocaine IV 볼루스', basis: 'kg', group: '국소마취제', doseUnit: 'mg/kg', conc: 20, concUnit: 'mg/mL', step: 0.05, route: 'IV, 천천히',
    range: { dog: { lo: 2, hi: 2, def: 2 }, cat: { lo: 0.2, hi: 0.7, def: 0.25 } },
    cumulativeMax: { dog: 8 },
    note: {
      dog: '2 mg/kg씩 천천히 IV 반복 — 누적 8 mg/kg까지 (심실빈맥 항목)',
      cat: '항부정맥: 천천히 IV, 1–2회 반복 가능 (고양이 누적 최대량 표기 없음). CNS 부작용·심혈관 억제에 매우 민감 — 진통 목적 주사는 권하지 않는 자료 다수, 사용 시 면밀히 모니터링',
    },
    source: SRC_PLUMB_LIDO,
  },
  {
    id: 'bupivacaine_infil', name: 'Bupivacaine 국소 침윤', basis: 'kg', group: '국소마취제', doseUnit: 'mg/kg', conc: 5, concUnit: 'mg/mL', step: 0.1,
    range: { dog: { lo: 1, hi: 2, def: 1 }, cat: { lo: 1, hi: 2, def: 1 } },
    note: { dog: 'IV 투여 금지 — 심독성', cat: '대부분 1 mg/kg을 적정 용량으로 봄 (2 mg/kg 안전 사용 보고 1건) · IV 투여 금지' },
    source: SRC_PLUMB_BUPI,
  },
  {
    id: 'bupivacaine_ip', name: 'Bupivacaine 복강내 (OVH)', basis: 'kg', group: '국소마취제', doseUnit: 'mg/kg', conc: 5, concUnit: 'mg/mL', step: 0.1,
    range: { dog: { lo: 3, hi: 4.4, def: 3 }, cat: { lo: 2, hi: 2, def: 2 } },
    note: { dog: '3 mg/kg — 0.25% 제제로 4.4 mg/kg까지 효과 보고', cat: '3–4곳에 나눠 투여' },
    source: SRC_PLUMB_BUPI,
  },
  {
    id: 'bupivacaine_epi', name: 'Bupivacaine 경막외', basis: 'kg', group: '국소마취제', doseUnit: 'mg/kg', conc: 5, concUnit: 'mg/mL', step: 0.1,
    range: { dog: { lo: 1, hi: 2, def: 1 }, cat: { lo: 1.5, hi: 2.5, def: 1.5 } },
    note: { dog: '0.5% 제제, 단독 1.25 mg/kg 보고 · 고용량(특히 dexmedetomidine 병용)은 두개 쪽 확산으로 늑간신경이 차단돼 호흡 억제 위험', cat: '0.5% 제제, 요천추 경막외 — 미추(caudal) 경막외는 0.22 mg/kg 보고' },
    source: SRC_PLUMB_BUPI,
  },
  {
    id: 'rocuronium', name: 'Rocuronium', basis: 'kg', group: '근이완제', doseUnit: 'mg/kg', conc: 10, concUnit: 'mg/mL', step: 0.05, route: 'IV',
    range: both(0.1, 0.6, 0.5), note: { dog: '조절 환기·신경근 모니터링 필수', cat: '조절 환기·신경근 모니터링 필수' }, source: SRC_LJ,
  },
  {
    id: 'atracurium', name: 'Atracurium', basis: 'kg', group: '근이완제', doseUnit: 'mg/kg', conc: 10, concUnit: 'mg/mL', step: 0.05, route: 'IV',
    range: both(0.1, 0.2, 0.2), note: { dog: '조절 환기·신경근 모니터링 필수', cat: '조절 환기·신경근 모니터링 필수' }, source: SRC_LJ,
  },
];

export const DRUG_BY_ID = Object.fromEntries(DRUGS.map(d => [d.id, d])) as Record<string, DrugDef>;

/** 종·기준별 약물 그룹 (목록 순서 유지) — 표시 언어는 localize로 변환 */
export const drugGroups = (basis: Basis, species: Species, localize: (d: DrugDef) => DrugDef = d => d) => {
  const list = DRUGS.filter(d => d.basis === basis && d.range[species]).map(localize);
  const groups = Array.from(new Set(list.map(d => d.group)));
  return groups.map(g => ({ group: g, drugs: list.filter(d => d.group === g) }));
};

export const ATIPAMEZOLE_CONC_UG = 5000; // 5 mg/mL
