import React from 'react';

const AcvimMmvdGuidelineStyles: React.FC = () => (
  <style>{`
    .acvim-mmvd {
      margin-top: 12px;
      margin-bottom: 24px;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid #c7d2fe;
      background: #fff;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    .acvim-mmvd-summary {
      list-style: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      background: #eef2ff;
      font-weight: 700;
      font-size: 0.9rem;
      color: #4338ca;
      user-select: none;
    }
    .acvim-mmvd-summary::-webkit-details-marker { display: none; }
    .acvim-mmvd-summary-left { display: flex; align-items: center; gap: 8px; }
    .acvim-mmvd-chevron { transition: transform 0.2s ease; color: #4f46e5; flex-shrink: 0; }
    .acvim-mmvd[open] > .acvim-mmvd-summary .acvim-mmvd-chevron { transform: rotate(180deg); }

    .acvim-mmvd-body { padding: 16px; }
    .acvim-mmvd-desc { font-size: 0.8rem; color: #64748b; margin: 0 0 14px; }

    /* 하위(중첩) 아코디언 */
    .acvim-sub {
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      margin-bottom: 10px;
      overflow: hidden;
      background: #fff;
    }
    .acvim-sub:last-child { margin-bottom: 0; }
    .acvim-sub-summary {
      list-style: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 14px;
      background: #f8fafc;
      font-weight: 700;
      font-size: 0.84rem;
      color: #1e293b;
      user-select: none;
    }
    .acvim-sub-summary::-webkit-details-marker { display: none; }
    .acvim-sub[open] > .acvim-sub-summary { border-bottom: 1px solid #e2e8f0; }
    .acvim-sub-title { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; }
    .acvim-sub-side { font-size: 0.7rem; font-weight: 500; color: #94a3b8; }
    .acvim-sub-chevron { transition: transform 0.2s ease; color: #64748b; flex-shrink: 0; }
    .acvim-sub[open] > .acvim-sub-summary .acvim-sub-chevron { transform: rotate(180deg); }
    .acvim-sub-body { padding: 14px 16px; }

    .acvim-mmvd h3 {
      margin: 14px 0 6px;
      font-size: 0.82rem;
      font-weight: 700;
      color: #1e293b;
    }
    .acvim-mmvd h3:first-child { margin-top: 0; }

    /* 병기 카드 */
    .acvim-stages { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
    .acvim-stg { border: 1px solid #e2e8f0; border-top: 3px solid #e2e8f0; padding: 9px 10px; border-radius: 6px; }
    .acvim-stg.a { border-top-color: #5b6b78; }
    .acvim-stg.b1 { border-top-color: #3f7f9a; }
    .acvim-stg.b2 { border-top-color: #2f7a6f; }
    .acvim-stg.c { border-top-color: #b07a1f; }
    .acvim-stg.d { border-top-color: #a4493a; }
    .acvim-stg .acvim-stg-nm { font-weight: 700; font-size: 0.85rem; margin-bottom: 3px; color: #1e293b; }
    .acvim-stg p { margin: 0; font-size: 0.74rem; color: #64748b; line-height: 1.45; }

    /* 권고등급/근거수준 범례 */
    .acvim-gradekey { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 6px; }
    .acvim-gradekey .col { border: 1px solid #e2e8f0; border-radius: 6px; padding: 9px 12px; }
    .acvim-gradekey .ttl { font-size: 0.7rem; font-weight: 700; color: #64748b; margin-bottom: 5px; }
    .acvim-gradekey .row { display: flex; align-items: center; gap: 6px; font-size: 0.72rem; margin-bottom: 3px; color: #1e293b; }
    .acvim-gradekey .row:last-child { margin-bottom: 0; }
    .acvim-gradekey .row .cap { color: #64748b; font-size: 0.68rem; }

    /* 권고등급 막대 (RecBadge) */
    .acvim-rec { display: inline-flex; align-items: center; vertical-align: middle; }
    .acvim-rec i {
      display: inline-block; width: 11px; height: 15px; flex: 0 0 11px;
      border-width: 1px; border-radius: 1px;
    }

    /* 두 칸 / 세 칸 레이아웃 */
    .acvim-crit, .acvim-two, .acvim-three { display: grid; gap: 14px; }
    .acvim-crit { grid-template-columns: 1.2fr 1fr; }
    .acvim-two { grid-template-columns: 1fr 1fr; }
    .acvim-three { grid-template-columns: 1fr 1fr 1fr; }

    .acvim-mmvd ul.acvim-tight { margin: 0; padding-left: 16px; font-size: 0.78rem; color: #334155; line-height: 1.6; }
    .acvim-mmvd ul.acvim-tight li { margin-bottom: 4px; }
    .acvim-mmvd ul.acvim-tight ul { margin: 3px 0 0; padding-left: 15px; }

    .acvim-callout {
      background: #eef3f2; border: 1px solid #cfe0dc; border-left: 3px solid #2f7a6f;
      padding: 9px 12px; font-size: 0.75rem; color: #2b4741; margin-top: 8px; border-radius: 4px;
    }
    .acvim-note { font-size: 0.72rem; color: #64748b; margin-top: 8px; line-height: 1.55; }

    /* 표 스크롤 래퍼 (모바일 대응) */
    .acvim-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }

    /* 치료표 */
    table.acvim-tx { border-collapse: collapse; width: 100%; font-size: 0.72rem; min-width: 480px; }
    table.acvim-tx th {
      text-align: left; background: #f5f7f8; border-bottom: 1px solid #e2e8f0;
      padding: 5px 8px; font-size: 0.66rem; font-weight: 700; color: #64748b; white-space: nowrap;
    }
    table.acvim-tx td { border-bottom: 1px solid #f1f5f9; padding: 6px 8px; vertical-align: top; color: #334155; }
    table.acvim-tx td.drug { font-weight: 700; white-space: nowrap; color: #1e293b; }
    table.acvim-tx th.cls, table.acvim-tx td.cls { white-space: nowrap; text-align: right; }
    table.acvim-tx tr.neg td.drug { color: #a4493a; }

    /* 약물 매트릭스 */
    table.acvim-mx { border-collapse: collapse; width: 100%; font-size: 0.7rem; min-width: 640px; }
    table.acvim-mx th {
      background: #f5f7f8; border: 1px solid #e2e8f0; padding: 5px 6px;
      font-size: 0.64rem; font-weight: 700; color: #64748b; text-align: center;
    }
    table.acvim-mx th.lft { text-align: left; }
    table.acvim-mx td { border: 1px solid #eef1f3; padding: 5px 7px; vertical-align: middle; color: #334155; }
    table.acvim-mx td.drug { font-weight: 700; white-space: nowrap; color: #1e293b; }
    table.acvim-mx td.dose { color: #64748b; font-size: 0.66rem; }
    table.acvim-mx td.m { text-align: center; font-size: 0.76rem; white-space: nowrap; }
    table.acvim-mx td.m .y { color: #2f7a6f; font-weight: 700; }
    table.acvim-mx td.m .p { color: #b07a1f; font-weight: 700; }
    table.acvim-mx td.m .n { color: #a4493a; font-weight: 700; }
    table.acvim-mx td.m .z { color: #b6bfc6; }
    table.acvim-mx td.m small { display: block; font-size: 0.58rem; color: #64748b; line-height: 1.3; margin-top: 1px; white-space: normal; }
    table.acvim-mx tr.grp td { background: #f8fafb; font-weight: 700; font-size: 0.66rem; color: #64748b; }

    .acvim-legend { display: flex; gap: 14px; flex-wrap: wrap; font-size: 0.7rem; color: #64748b; margin-top: 8px; }

    .acvim-footer-src {
      margin-top: 14px; font-size: 0.68rem; color: #94a3b8; line-height: 1.6;
      border-top: 1px solid #e2e8f0; padding-top: 10px;
    }

    @media (max-width: 720px) {
      .acvim-stages { grid-template-columns: repeat(2, 1fr); }
      .acvim-crit, .acvim-two, .acvim-three, .acvim-gradekey { grid-template-columns: 1fr; }
      .acvim-mmvd-summary { font-size: 0.82rem; padding: 10px 12px; }
      .acvim-mmvd-body { padding: 12px; }
      .acvim-sub-summary { font-size: 0.8rem; padding: 9px 12px; }
      .acvim-sub-body { padding: 12px; }
    }
  `}</style>
);

export default AcvimMmvdGuidelineStyles;
