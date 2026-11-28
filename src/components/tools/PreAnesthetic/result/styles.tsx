import React from 'react';

const PaResultStyles: React.FC = () => (
  <style>{`
    .pa-result { display: flex; flex-direction: column; gap: 14px; margin-top: 1.5rem; }
    .pa-result > .tool-card-title { margin-bottom: 0; }

    .pa-patient {
      display: flex; flex-wrap: wrap; gap: 6px 18px; font-size: 0.85rem; color: #475569;
      background: #f8fafc; border-left: 4px solid #3b82f6; border-radius: 8px; padding: 12px 14px;
    }
    .pa-date { color: #94a3b8; }
    .pa-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .pa-tag { font-size: 0.75rem; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: #fff7ed; color: #c2410c; border: 1px solid #fed7aa; }

    /* ASA */
    .pa-asa { border-radius: 12px; padding: 16px 18px; border: 1px solid; border-top-width: 4px; }
    .pa-asa.asa-1 { background: #f0fdf4; border-color: #86efac; --asa: #15803d; }
    .pa-asa.asa-2 { background: #ecfeff; border-color: #67e8f9; --asa: #0e7490; }
    .pa-asa.asa-3 { background: #fffbeb; border-color: #fcd34d; --asa: #b45309; }
    .pa-asa.asa-4 { background: #fff7ed; border-color: #fb923c; --asa: #c2410c; }
    .pa-asa.asa-5 { background: #fef2f2; border-color: #f87171; --asa: #b91c1c; }
    .pa-asa-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; }
    .pa-kicker { font-size: 0.72rem; font-weight: 700; color: #64748b; }
    .pa-asa-grade { font-size: 1.8rem; font-weight: 900; color: var(--asa); line-height: 1.2; margin-top: 2px; }
    .pa-asa-label { font-size: 0.85rem; font-weight: 700; color: #334155; }
    .pa-asa-note { font-size: 0.75rem; color: #64748b; margin-top: 4px; }
    .pa-asa-override { display: flex; flex-direction: column; gap: 4px; }
    .pa-asa-override label { font-size: 0.72rem; font-weight: 700; color: #64748b; }
    .pa-asa-override select { padding: 7px 10px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 0.9rem; background: #fff; }
    .pa-reasons { list-style: none; margin: 12px 0 0; padding: 0; display: flex; flex-direction: column; gap: 5px; }
    .pa-reasons li { font-size: 0.82rem; color: #1e293b; display: flex; align-items: center; gap: 8px; }
    .pa-reason-grade {
      flex-shrink: 0; min-width: 30px; text-align: center; font-size: 0.68rem; font-weight: 800;
      padding: 2px 6px; border-radius: 4px; background: #fff; border: 1px solid #e2e8f0; color: #475569;
    }

    /* 패널 */
    .pa-two { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .pa-panel { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px 16px; }
    .pa-panel h4 { margin: 0 0 10px; font-size: 0.95rem; font-weight: 800; color: #1e293b; }
    .pa-sub-inline { font-size: 0.75rem; font-weight: 600; color: #94a3b8; margin-left: 6px; }
    .pa-empty { margin: 0; font-size: 0.82rem; color: #94a3b8; }
    .pa-small { margin: 10px 0 0; font-size: 0.72rem; color: #94a3b8; line-height: 1.5; }

    .pa-lab-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
    .pa-lab-top { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; font-size: 0.84rem; }
    .pa-lab-val { font-weight: 800; }
    .pa-lab-val.hi { color: #dc2626; }
    .pa-lab-val.lo { color: #2563eb; }
    .pa-lab-ref { font-size: 0.72rem; color: #94a3b8; }
    .pa-lab-concern { font-size: 0.76rem; color: #64748b; margin-top: 1px; }

    .pa-adj-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
    .pa-adj { border: 1px solid #f1f5f9; background: #f8fafc; border-radius: 10px; padding: 10px 12px; }
    .pa-adj-title { font-size: 0.82rem; font-weight: 800; color: #0369a1; margin-bottom: 4px; }
    .pa-adj ul, .pa-fast-notes { margin: 0; padding-left: 16px; font-size: 0.8rem; color: #334155; line-height: 1.6; }

    .pa-test-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 16px; }
    .pa-test-list li { display: flex; gap: 8px; align-items: flex-start; font-size: 0.82rem; color: #1e293b; }
    .pa-check { flex-shrink: 0; width: 14px; height: 14px; border: 2px solid #94a3b8; border-radius: 3px; margin-top: 2px; }
    .pa-test-reason { display: block; font-size: 0.74rem; color: #64748b; }

    .pa-fast-cat { font-size: 0.8rem; font-weight: 800; color: #0369a1; margin-bottom: 8px; }
    .pa-fast-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px; }
    .pa-fast-grid div { background: #f0f9ff; border-radius: 8px; padding: 8px 10px; }
    .pa-fast-grid span { display: block; font-size: 0.7rem; color: #64748b; font-weight: 700; }
    .pa-fast-grid strong { font-size: 0.88rem; color: #0c4a6e; }
    .pa-fast-feed { font-size: 0.8rem; font-weight: 700; color: #334155; margin-bottom: 6px; }
    .pa-link {
      display: inline-block; margin-top: 10px; font-size: 0.82rem; font-weight: 700; color: #2563eb; text-decoration: none;
    }
    .pa-link:hover { text-decoration: underline; }

    /* 응급약 표 */
    .pa-table-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
    .pa-drug-table { width: 100%; border-collapse: collapse; font-size: 0.8rem; table-layout: fixed; }
    .pa-drug-table th { background: #f8fafc; color: #64748b; font-size: 0.72rem; padding: 7px 6px; border-bottom: 1px solid #e2e8f0; text-align: left; }
    /* 용량·농도 / 투여량 / 주입량 칸은 같은 너비 */
    .pa-drug-table th:nth-child(1) { width: 40%; }
    .pa-drug-table th:nth-child(2), .pa-drug-table th:nth-child(3), .pa-drug-table th:nth-child(4) { width: 20%; }
    .pa-drug-table th:nth-child(3), .pa-drug-table th:nth-child(4) { text-align: right; }
    .pa-drug-table td { padding: 7px 6px; border-bottom: 1px solid #f1f5f9; vertical-align: top; color: #334155; }
    .pa-drug { font-weight: 700; color: #1e293b; }
    .pa-drug-ind, .pa-drug-conc { display: block; font-size: 0.7rem; font-weight: 400; color: #64748b; margin-top: 2px; }
    .pa-drug-table .pa-drug-dose-m { display: none; font-size: 0.7rem; color: #0369a1; font-weight: 700; margin-top: 2px; }
    .pa-drug-amt, .pa-drug-vol { text-align: right; font-weight: 800; white-space: nowrap; }
    .pa-vol-num { color: #dc2626; font-size: 0.95rem; font-weight: 900; }
    .pa-vol-unit { color: #2563eb; font-size: 0.72rem; font-weight: 800; margin-left: 3px; }
    .pa-drug-group td { background: #f1f5f9; font-size: 0.7rem; font-weight: 800; color: #475569; }
    .pa-defib-title { font-size: 0.82rem; font-weight: 800; color: #1e293b; margin: 12px 0 4px; }

    .pa-disclaimer { margin: 4px 0 0; font-size: 0.75rem; color: #94a3b8; text-align: center; font-style: italic; }

    @media (max-width: 720px) {
      .pa-two, .pa-adj-grid, .pa-test-list { grid-template-columns: 1fr; }
      .pa-asa-grade { font-size: 1.5rem; }
      .pa-drug-table { font-size: 0.75rem; }
      .pa-drug-table th:nth-child(1) { width: 50%; }
      .pa-drug-table th:nth-child(3), .pa-drug-table th:nth-child(4) { width: 25%; }
      .pa-vol-num { font-size: 0.88rem; }
      .pa-vol-unit { display: block; margin-left: 0; }
      .pa-drug-table .pa-drug-dose { display: none; }
      .pa-drug-table .pa-drug-dose-m { display: block; }
      .pa-drug-amt, .pa-drug-vol { white-space: normal; }
    }
  `}</style>
);

export default PaResultStyles;
