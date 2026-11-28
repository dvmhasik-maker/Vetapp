import React from 'react';

interface Row { drug: string; text: React.ReactNode; neg?: boolean }

const TxTable: React.FC<{ rows: Row[] }> = ({ rows }) => (
  <div className="acvim-scroll">
    <table className="acvim-tx">
      <thead>
        <tr><th style={{ width: '20%' }}>약물 · 항목</th><th>용법 및 요점</th></tr>
      </thead>
      <tbody>
        {rows.map(r => (
          <tr key={r.drug} className={r.neg ? 'neg' : undefined}>
            <td className="drug">{r.drug}</td>
            <td>{r.text}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const StageBTreatment: React.FC = () => (
  <>
    <h3>Stage B1</h3>
    <TxTable rows={[
      { drug: '모니터링', text: '일반적으로 치료 불필요. 매년 좌심방 중등도~중증 확장으로 진행하는지 재평가' },
      { drug: 'Atenolol', text: <>심한 DLVOTO 시 고려 가능. 단, 무증상 HCM에서 <b>5년 생존율에 영향 없음</b></> },
    ]} />
    <h3>Stage B2</h3>
    <TxTable rows={[
      { drug: 'Clopidogrel', text: 'ATE 위험 고양이에서 18.75 mg/cat PO q24h' },
      { drug: 'Atenolol / Sotalol', text: '복합 심실 이소성 박동 시 atenolol 6.25 mg/cat PO q12h 또는 sotalol 10–20 mg/cat PO q12h' },
      { drug: '심방세동', text: '빠른 심실 반응 시 diltiazem, atenolol 또는 sotalol 고려' },
      { drug: 'ACEI · Spironolactone · Pimobendan', text: '무증상 심근병증에서 근거 없음', neg: true },
      { drug: '재택 관리', text: '수면 시 호흡수 측정법 교육' },
    ]} />
  </>
);

export const StageCTreatment: React.FC = () => (
  <>
    <h3>급성기 (입원)</h3>
    <TxTable rows={[
      { drug: 'Furosemide', text: '1–2 mg/kg IV bolus 반복 또는 CRI' },
      { drug: '보조 치료', text: '산소 공급, butorphanol 진정. 흉수가 있으면 흉강천자' },
      { drug: 'Pimobendan', text: '저심박출 소견이 있고 DLVOTO가 없을 때 PO' },
      { drug: 'Dobutamine', text: 'pimobendan 후에도 호전이 없으면 CRI' },
      { drug: 'Nitroglycerin · ACEI', text: '경피 nitroglycerin 권장하지 않음. 비대상기에 ACEI 적응 아님', neg: true },
    ]} />
    <h3>만성기 (재택)</h3>
    <TxTable rows={[
      { drug: 'Furosemide', text: '0.5–2 mg/kg PO q8–12h (흔히 1–2 mg/kg q12h로 시작). 수면 호흡수 < 30회/분 유지를 목표로 조절' },
      { drug: 'Clopidogrel', text: 'CHF 병력 + 좌심방 중등도~중증 확장 시 18.75 mg/cat PO q24h' },
      { drug: 'Pimobendan', text: 'DLVOTO가 없으면 0.625–1.25 mg/cat PO q12h' },
      { drug: 'Benazepril', text: '치료 실패를 지연시키지 못함', neg: true },
    ]} />
  </>
);

export const StageDTreatment: React.FC = () => (
  <TxTable rows={[
    { drug: 'Torsemide', text: 'furosemide > 6 mg/kg/day가 필요할 때 0.1–0.2 mg/kg PO q24h로 전환' },
    { drug: 'Spironolactone', text: '1–2 mg/kg PO q12–24h' },
    { drug: 'Pimobendan', text: '전반적 LV 수축기능 저하 시' },
    { drug: 'Taurine', text: '전반적 LV 수축기능 저하 시 250 mg PO q12h (혈장 taurine 정상이면 제외)' },
  ]} />
);

export const AteTreatment: React.FC = () => (
  <TxTable rows={[
    { drug: 'Clopidogrel', text: '부하용량 75 mg PO, 이후 18.75 mg PO q24h' },
    { drug: '항응고제', text: 'heparin 또는 경구 factor Xa 억제제' },
    { drug: '혈전용해', text: '권장하지 않음', neg: true },
  ]} />
);
