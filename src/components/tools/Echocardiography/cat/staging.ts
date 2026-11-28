// ACVIM 2020 고양이 심근병증 병기 (A / B1 / B2 / C / D)
// - C/D는 임상 소견(CHF·ATE)으로만 결정
// - B1/B2는 좌심방 확장 정도로 구분 (중등도 이상 = B2)
import type { CatInput } from '../types';
import type { LaAssessment, PhenotypeResult, RiskFactor, StageResult } from './types';
import { RISK } from './thresholds';
import { isLaModerateOrMore, num, SEVERITY_LABEL } from './structure';

const CLOPIDOGREL = 'Clopidogrel 18.75 mg/cat PO q24h (ATE 예방)';
const SIROLIMUS = 'Sirolimus 서방정(Felycin-CA1, 2025 FDA 조건부 승인) 0.3 mg/kg PO 주 1회 — 무증상 HCM의 심실비대 관리 옵션 (간질환·당뇨 환자 금기)';

export const determineStage = (
  input: CatInput,
  la: LaAssessment,
  phenotype: PhenotypeResult,
  risks: RiskFactor[],
  ateHighRisk: boolean,
): StageResult => {
  const reasons: string[] = [];
  const advice: string[] = [];
  const rr = num(input.RR);
  const hasCardiomyopathy = !['NORMAL', 'INSUFFICIENT', 'EQUIVOCAL'].includes(phenotype.code);
  const hadChf = input.chfStatus === '현재' || input.chfStatus === '과거';
  const hadAte = input.ateHistory === '있음';

  if (rr > RISK.restingRR.value && !hadChf) {
    advice.push(`안정 시 호흡수 ${rr}회/분 (> ${RISK.restingRR.value}) — CHF 여부 평가 필요 (흉부 방사선·POCUS)`);
  }

  // Stage D
  if (hadChf && input.refractory === '있음') {
    reasons.push('표준 치료에 불응하는 CHF');
    advice.push('Torsemide 0.1–0.2 mg/kg PO q24h (furosemide > 6 mg/kg/day 필요 시)');
    advice.push('Spironolactone 1–2 mg/kg PO q12–24h 추가 고려');
    advice.push('전반적 LV 수축기능 저하 시 pimobendan, taurine 250 mg PO q12h 고려');
    if (ateHighRisk) advice.push(CLOPIDOGREL);
    return { code: 'D', label: 'Stage D', reasons, advice };
  }

  // Stage C
  if (hadChf || hadAte) {
    if (hadChf) reasons.push(`CHF ${input.chfStatus === '현재' ? '현재 있음' : '병력 있음'} (증상이 소실돼도 C 유지)`);
    if (hadAte) reasons.push('ATE 병력');
    if (input.chfStatus === '현재') {
      advice.push('급성기: 산소, butorphanol 진정, furosemide 1–2 mg/kg IV bolus 또는 CRI, 흉수 시 흉강천자');
      advice.push('저심박출 소견이 있고 DLVOTO가 없으면 pimobendan 고려');
    }
    advice.push('만성기: furosemide 0.5–2 mg/kg PO q8–12h (흔히 1–2 mg/kg q12h로 시작)');
    advice.push('재택 수면 호흡수 < 30회/분 유지 목표');
    if (!phenotype.lvoto) advice.push('DLVOTO가 없으면 pimobendan 0.625–1.25 mg/cat PO q12h 고려');
    if (ateHighRisk || hadAte) advice.push(CLOPIDOGREL);
    return { code: 'C', label: 'Stage C', reasons, advice };
  }

  // 표현형 회색지대
  if (phenotype.code === 'EQUIVOCAL') {
    reasons.push('벽두께 5–6 mm 회색지대 — 심근병증 확진 전');
    advice.push('phenocopy(갑상선기능항진증·고혈압 등) 배제 후 6–12개월 내 재평가');
    if (ateHighRisk) advice.push(CLOPIDOGREL);
    return { code: 'EQUIVOCAL', label: '판정 보류', reasons, advice };
  }

  // Stage B1 / B2
  if (hasCardiomyopathy) {
    if (isLaModerateOrMore(la)) {
      reasons.push(`무증상 심근병증 + 좌심방 ${SEVERITY_LABEL[la.severity]}`);
      reasons.push(la.basis);
      if (ateHighRisk) advice.push(CLOPIDOGREL);
      advice.push('복합 심실 이소성 박동 시 atenolol 6.25 mg/cat PO q12h 또는 sotalol 10–20 mg/cat PO q12h');
      advice.push('ACEI·spironolactone·pimobendan은 무증상 단계에서 근거 없음');
      advice.push('재택 수면 호흡수 모니터링 교육');
      if (phenotype.code === 'HCM') advice.push(SIROLIMUS);
      return { code: 'B2', label: 'Stage B2', reasons, advice };
    }
    reasons.push(`무증상 심근병증 + 좌심방 ${la.severity === 'unknown' ? '미측정' : SEVERITY_LABEL[la.severity]}`);
    const other = risks.filter(r => r.id !== 'la');
    if (other.length) {
      reasons.push(`단, 추가 위험 인자 ${other.length}개 동반 → 위험도 상향(B2 수준 관리) 고려`);
    }
    if (ateHighRisk) advice.push(CLOPIDOGREL);
    advice.push('일반적으로 치료 불필요 — 매년 좌심방 확장 진행 여부 재평가');
    if (phenotype.lvoto) advice.push('심한 DLVOTO 시 atenolol 고려 가능 (5년 생존율 개선 근거는 없음)');
    if (phenotype.code === 'HCM') advice.push(SIROLIMUS);
    if (la.severity === 'unknown') {
      advice.unshift('LA:Ao 또는 LA 지름을 입력해야 B1/B2를 구분할 수 있습니다');
      return { code: 'B1', label: 'Stage B (LA 미측정)', reasons, advice };
    }
    return { code: 'B1', label: 'Stage B1', reasons, advice };
  }

  // Stage A / 정상
  if (input.predisposed === '있음') {
    reasons.push('HCM 소인(품종·가족력·유전자 변이) 있음, 심근 질환 증거 없음');
    advice.push('정기적인 심초음파 선별 검사');
    return { code: 'A', label: 'Stage A', reasons, advice };
  }

  reasons.push(phenotype.code === 'INSUFFICIENT' ? '벽두께 측정값이 없어 병기 판정 불가' : '심근병증 소견 없음');
  return { code: 'NONE', label: phenotype.code === 'INSUFFICIENT' ? '판정 불가' : '해당 없음', reasons, advice };
};
