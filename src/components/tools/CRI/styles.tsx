import React from 'react';

const CriStyles: React.FC = () => (
  <style>{`
    .cri-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; align-items: start; }
    .cri-result-col { position: sticky; top: calc(env(safe-area-inset-top, 0px) + 12px); }

    /* 입력 */
    .cri-from-fluid { background: #ecfeff; border: 1px solid #a5f3fc; color: #0e7490; border-radius: 8px; padding: 8px 12px; font-size: 0.82rem; font-weight: 600; margin-bottom: 12px; }
    .cri-species { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px; }
    .cri-species-btn, .cri-chip, .cri-method {
      border: 1.5px solid #e2e8f0; background: #f8fafc; color: #475569; border-radius: 10px; cursor: pointer; transition: all 0.15s;
    }
    .cri-species-btn { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 10px; font-weight: 700; font-size: 0.92rem; }
    .cri-species-btn.active, .cri-chip.active, .cri-method.active { background: #e0f2fe; border-color: #3498db; color: #0369a1; }

    .cri-field { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 0; border-bottom: 1px solid #f1f5f9; }
    .cri-field label { font-size: 0.9rem; font-weight: 700; color: #4a5568; flex: 1; }
    .cri-field input, .cri-drug-grid input, .cri-drug-grid select, .cri-add select {
      padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 1rem; background: #fffdf0; text-align: center; outline: none;
    }
    .cri-field input { width: 140px; }
    .cri-field input:focus, .cri-drug-grid input:focus { border-color: #3498db; }
    .cri-required { background: #eff6ff !important; border: 2px solid #60a5fa !important; font-weight: 700; }
    .cri-req { display: inline-block; margin-left: 6px; padding: 1px 6px; border-radius: 4px; font-size: 0.65rem; font-weight: 800; color: #fff; background: #3b82f6; vertical-align: 1px; }
    .cri-rate-reset { display: block; margin: -4px 0 12px auto; background: none; border: none; color: #0e7490; font-size: 0.8rem; font-weight: 600; text-decoration: underline; cursor: pointer; padding: 4px 0; }
    .cri-hint { display: block; font-size: 0.72rem; font-weight: 500; color: #94a3b8; margin-top: 2px; }

    .cri-methods { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 16px 0 6px; }
    .cri-method { padding: 10px 6px; text-align: center; display: flex; flex-direction: column; gap: 2px; }
    .cri-method strong { font-size: 0.88rem; }
    .cri-method span { font-size: 0.68rem; color: #94a3b8; }
    .cri-sub-label { font-size: 0.75rem; font-weight: 700; color: #64748b; margin: 12px 0 6px; }
    .cri-chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .cri-chip { padding: 6px 12px; font-size: 0.85rem; font-weight: 700; }

    .cri-drug { border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; margin-bottom: 10px; background: #fff; }
    .cri-drug.warn { border-color: #fca5a5; background: #fff7f7; }
    .cri-drug-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
    .cri-drug-name { font-size: 0.98rem; font-weight: 800; color: #1e293b; display: flex; align-items: center; gap: 6px; }
    .cri-drug-group { font-size: 0.65rem; font-weight: 700; color: #64748b; background: #f1f5f9; border-radius: 4px; padding: 1px 6px; }
    .cri-name-input { flex: 1; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 0.95rem; font-weight: 700; background: #fffdf0; }
    .cri-remove { border: none; background: none; color: #94a3b8; cursor: pointer; padding: 6px; border-radius: 6px; }
    .cri-remove:hover { color: #dc2626; background: #fef2f2; }
    .cri-drug-grid { display: grid; grid-template-columns: 90px 1fr; gap: 8px 10px; align-items: center; }
    .cri-drug-grid > label { font-size: 0.8rem; font-weight: 700; color: #64748b; }
    .cri-inline { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .cri-inline input { flex: 1; min-width: 0; width: 0; }
    .cri-inline select { flex: 0 0 auto; font-size: 0.82rem; padding: 8px 6px; }
    .cri-inline input[readonly] { background: #f8fafc; color: #64748b; }
    .cri-unit { font-size: 0.8rem; color: #64748b; font-weight: 700; white-space: nowrap; }
    .cri-range-warn { margin-top: 8px; font-size: 0.8rem; font-weight: 700; color: #b91c1c; }
    .cri-add select { width: 100%; font-weight: 700; color: #0369a1; background: #f0f9ff; border-style: dashed; }
    .cri-empty { font-size: 0.85rem; color: #94a3b8; margin: 0 0 10px; }

    /* 결과 */
    .cri-result { display: flex; flex-direction: column; gap: 10px; }
    .cri-hero { background: linear-gradient(135deg, #1e3a8a, #2563eb); color: #fff; border-radius: 14px; padding: 16px 18px; }
    .cri-hero-label { font-size: 0.8rem; font-weight: 700; opacity: 0.85; margin-bottom: 10px; }
    .cri-hero-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px 16px; }
    .cri-hero-grid span { display: block; font-size: 0.7rem; opacity: 0.75; }
    .cri-hero-grid strong { font-size: 1.1rem; font-weight: 800; }
    .cri-hero-hl { color: #fde68a; }

    .cri-alert { background: #fffbeb; border: 1px solid #fde68a; color: #92400e; border-radius: 10px; padding: 9px 12px; font-size: 0.82rem; font-weight: 600; }
    .cri-res { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px 14px; }
    .cri-res-head { display: flex; justify-content: space-between; gap: 10px; align-items: flex-start; }
    .cri-res-name { font-size: 1rem; font-weight: 800; color: #1e293b; }
    .cri-res-dose { font-size: 0.82rem; color: #334155; font-weight: 600; }
    .cri-res-dose span { color: #94a3b8; font-weight: 500; }
    .cri-res-main { text-align: right; flex-shrink: 0; }
    .cri-res-num { font-size: 1.5rem; font-weight: 900; color: #dc2626; }
    .cri-res-unit { font-size: 0.85rem; font-weight: 800; color: #2563eb; margin-left: 3px; }
    .cri-res-cap { font-size: 0.68rem; color: #94a3b8; }
    .cri-res-meta { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 8px; font-size: 0.78rem; color: #475569; }
    .cri-res-ld { margin-top: 8px; background: #f8fafc; border-radius: 8px; padding: 8px 10px; font-size: 0.78rem; color: #334155; }
    .cri-res-ld b { display: block; font-size: 0.72rem; color: #64748b; margin-bottom: 2px; }
    .cri-res-note { margin-top: 6px; font-size: 0.76rem; color: #0369a1; }
    .cri-res-warn { margin-top: 6px; font-size: 0.78rem; font-weight: 700; color: #b91c1c; }
    .cri-small { font-size: 0.72rem; color: #94a3b8; line-height: 1.5; margin: 0; }

    .cri-table-scroll { overflow-x: auto; }
    .cri-table { width: 100%; border-collapse: collapse; font-size: 0.82rem; }
    .cri-table th { background: #f8fafc; color: #64748b; font-size: 0.72rem; padding: 7px 6px; border-bottom: 1px solid #e2e8f0; }
    .cri-table td { padding: 8px 6px; border-bottom: 1px solid #f1f5f9; text-align: center; color: #334155; }
    .cri-strong { font-weight: 900; color: #dc2626 !important; }
    .cri-list { margin: 10px 0 0; padding-left: 18px; font-size: 0.78rem; color: #475569; line-height: 1.6; }

    @media (max-width: 860px) {
      .cri-layout { grid-template-columns: 1fr; }
      .cri-result-col { position: static; }
    }
    @media (max-width: 640px) {
      .cri-field input { width: 120px; }
      .cri-method span { display: none; }
      .cri-drug-grid { grid-template-columns: 74px 1fr; }
    }
  `}</style>
);

export default CriStyles;
