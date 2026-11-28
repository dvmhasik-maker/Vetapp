import React from 'react';

const CatResultStyles: React.FC = () => (
  <style>{`
    .cat-result { display: flex; flex-direction: column; gap: 16px; }

    /* 요약 카드 */
    .cat-summary { display: grid; grid-template-columns: 1.4fr 1fr; gap: 12px; }
    .cat-summary-card {
      background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 12px; padding: 16px 18px;
    }
    .cat-summary-kicker { font-size: 0.72rem; font-weight: 700; color: #64748b; letter-spacing: 0.02em; }
    .cat-summary-main { font-size: 1.35rem; font-weight: 900; color: #0369a1; margin: 4px 0 6px; line-height: 1.3; word-break: keep-all; }
    .cat-summary-desc { margin: 0; font-size: 0.8rem; color: #475569; line-height: 1.5; }
    .cat-notes { margin: 8px 0 0; padding-left: 16px; font-size: 0.78rem; color: #334155; line-height: 1.55; }

    .cat-stage { border-top-width: 4px; }
    .cat-stage.stg-a { background: #f8fafc; border-color: #cbd5e1; }
    .cat-stage.stg-a .cat-summary-main { color: #475569; }
    .cat-stage.stg-b1 { background: #ecfeff; border-color: #67e8f9; }
    .cat-stage.stg-b1 .cat-summary-main { color: #0e7490; }
    .cat-stage.stg-b2 { background: #fffbeb; border-color: #fcd34d; }
    .cat-stage.stg-b2 .cat-summary-main { color: #b45309; }
    .cat-stage.stg-c { background: #fff7ed; border-color: #fb923c; }
    .cat-stage.stg-c .cat-summary-main { color: #c2410c; }
    .cat-stage.stg-d { background: #fef2f2; border-color: #f87171; }
    .cat-stage.stg-d .cat-summary-main { color: #b91c1c; }
    .cat-stage.stg-eq { background: #f5f3ff; border-color: #c4b5fd; }
    .cat-stage.stg-eq .cat-summary-main { color: #6d28d9; }
    .cat-stage.stg-none { background: #f0fdf4; border-color: #86efac; }
    .cat-stage.stg-none .cat-summary-main { color: #15803d; }

    /* 칩 */
    .cat-chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .cat-chip {
      font-size: 0.78rem; font-weight: 700; padding: 6px 10px; border-radius: 999px;
      background: #f1f5f9; color: #334155; border: 1px solid #e2e8f0;
    }
    .cat-chip.warn, .cat-chip.wall-equivocal, .cat-chip.la-mild { background: #fffbeb; color: #b45309; border-color: #fde68a; }
    .cat-chip.wall-hypertrophy, .cat-chip.la-moderate, .cat-chip.la-severe { background: #fef2f2; color: #b91c1c; border-color: #fecaca; }
    .cat-chip.wall-normal, .cat-chip.la-normal { background: #f0fdf4; color: #15803d; border-color: #bbf7d0; }

    .cat-flags {
      background: #fff1f2; border: 1px solid #fecdd3; border-radius: 10px; padding: 10px 14px;
      font-size: 0.82rem; font-weight: 600; color: #be123c; display: flex; flex-direction: column; gap: 4px;
    }

    /* 패널 */
    .cat-two { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .cat-panel {
      background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px 16px;
      box-shadow: 0 1px 2px rgba(0,0,0,0.04);
    }
    .cat-panel h4 { margin: 0 0 10px; font-size: 0.95rem; font-weight: 800; color: #1e293b; display: flex; align-items: center; gap: 6px; }
    .cat-count { font-size: 0.72rem; background: #e2e8f0; color: #475569; border-radius: 999px; padding: 1px 8px; }
    .cat-empty { font-size: 0.8rem; color: #94a3b8; margin: 0; }
    .cat-small { font-size: 0.72rem; color: #94a3b8; margin: 10px 0 0; line-height: 1.5; }
    .cat-alert { font-size: 0.82rem; font-weight: 700; border-radius: 8px; padding: 8px 10px; margin-bottom: 10px; }
    .cat-alert.danger { background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; }

    .cat-risk-list, .cat-pheno-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
    .cat-risk-list li, .cat-pheno-list li { display: flex; gap: 10px; align-items: flex-start; font-size: 0.82rem; color: #1e293b; }
    .cat-risk-detail { font-size: 0.75rem; color: #64748b; margin-top: 1px; }
    .cat-kind {
      flex-shrink: 0; font-size: 0.66rem; font-weight: 800; padding: 2px 6px; border-radius: 4px; min-width: 34px; text-align: center;
    }
    .kind-ate { background: #fee2e2; color: #b91c1c; }
    .kind-chf { background: #ffedd5; color: #c2410c; }
    .kind-sudden { background: #ede9fe; color: #6d28d9; }
    .cat-pheno-list { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 20px; }
    .pheno-icon { flex-shrink: 0; }
    .pheno-flag strong { color: #b91c1c; }

    .cat-advice-list { margin: 0; padding-left: 18px; font-size: 0.82rem; color: #1e293b; line-height: 1.6; }
    .cat-advice-list li { margin-bottom: 4px; }

    .cat-src {
      display: inline-block; font-size: 0.6rem; font-weight: 800; padding: 1px 5px; border-radius: 4px;
      vertical-align: 1px; white-space: nowrap;
    }
    .cat-src-consensus { background: #dbeafe; color: #1d4ed8; }
    .cat-src-lit { background: #f1f5f9; color: #64748b; border: 1px solid #e2e8f0; }

    /* 측정값 표 */
    .cat-table-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
    .cat-table { width: 100%; border-collapse: collapse; font-size: 0.82rem; table-layout: fixed; }
    .cat-table th:nth-child(1) { width: 42%; }
    .cat-table th:nth-child(2) { width: 36%; }
    .cat-table th:nth-child(3) { width: 22%; }
    .cat-table th { background: #f8fafc; color: #64748b; font-size: 0.75rem; padding: 8px 6px; border-bottom: 1px solid #e2e8f0; text-align: center; }
    .cat-table td { padding: 8px 6px; border-bottom: 1px solid #f1f5f9; text-align: center; color: #334155; }
    .cat-table td:first-child { text-align: left; font-weight: 600; }
    .cat-table-group td { background: #f8fafc; font-size: 0.72rem; font-weight: 800; color: #64748b; text-align: left !important; }
    .cat-unit { font-weight: 400; color: #94a3b8; font-size: 0.72rem; }
    .val-ok { color: #16a34a !important; font-weight: 800; }
    .val-hi { color: #dc2626 !important; font-weight: 800; }
    .val-lo { color: #2563eb !important; font-weight: 800; }
    .val-na { color: #334155; font-weight: 700; }

    .cat-legend { text-align: center; margin-top: 0; }

    @media (max-width: 720px) {
      .cat-summary, .cat-two { grid-template-columns: 1fr; }
      .cat-summary-main { font-size: 1.15rem; }
      .cat-pheno-list { grid-template-columns: 1fr; }
      .cat-panel { padding: 12px; }
      .cat-table { font-size: 0.78rem; }
      .cat-table td, .cat-table th { padding: 7px 4px; }
      .cat-table th:nth-child(1) { width: 40%; }
      .cat-table th:nth-child(2) { width: 38%; }
      .cat-table td .cat-src { display: block; width: fit-content; margin: 2px auto 0; }
      .cat-unit { display: block; }
    }
  `}</style>
);

export default CatResultStyles;
