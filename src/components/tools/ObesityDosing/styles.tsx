import React from 'react';

// 색 구분: 보정 체중(mg/kg) = teal, 보정 BSA(mg/m²) = violet
const ObesityStyles: React.FC = () => (
  <style>{`
    .ob-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; align-items: start; }
    .ob-result-col { position: sticky; top: calc(env(safe-area-inset-top, 0px) + 12px); }

    /* 입력 */
    .ob-species { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px; }
    .ob-species-btn, .ob-bcs-btn {
      border: 1.5px solid #e2e8f0; background: #f8fafc; color: #475569; border-radius: 10px; cursor: pointer; transition: all 0.15s;
    }
    .ob-species-btn { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 10px; font-weight: 700; font-size: 0.92rem; }
    .ob-species-btn.active, .ob-bcs-btn.active { background: #e0f2fe; border-color: #3498db; color: #0369a1; }
    .ob-bcs-btn.over.active { background: #fff7ed; border-color: #f97316; color: #c2410c; }

    .ob-field { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 0; border-bottom: 1px solid #f1f5f9; }
    .ob-field label { font-size: 0.9rem; font-weight: 700; color: #4a5568; flex: 1; }
    .ob-field input, .ob-drug-grid input, .ob-drug-grid select, .ob-add select {
      padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 1rem; background: #fffdf0; text-align: center; outline: none;
    }
    .ob-field input { width: 140px; }
    .ob-field input:focus, .ob-drug-grid input:focus { border-color: #3498db; }
    .ob-required { background: #eff6ff !important; border: 2px solid #60a5fa !important; font-weight: 700; }
    .ob-req { display: inline-block; margin-left: 6px; padding: 1px 6px; border-radius: 4px; font-size: 0.65rem; font-weight: 800; color: #fff; background: #3b82f6; vertical-align: 1px; }
    .ob-hint { display: block; font-size: 0.72rem; font-weight: 500; color: #94a3b8; margin-top: 2px; }
    .ob-sub-label { font-size: 0.9rem; font-weight: 700; color: #4a5568; margin: 12px 0 8px; }
    .ob-bcs { display: grid; grid-template-columns: repeat(9, 1fr); gap: 4px; }
    .ob-bcs-btn { padding: 9px 0; font-weight: 800; font-size: 0.95rem; }
    .ob-help { font-size: 0.75rem; color: #94a3b8; margin: 6px 0 4px; }

    .ob-editor-sub { font-size: 0.78rem; font-weight: 600; margin: -4px 0 12px; }
    .ob-editor-bsa .tool-card-title { color: #6d28d9; }
    .ob-editor-bsa .ob-editor-sub { color: #7c3aed; }
    .ob-editor-kg .tool-card-title { color: #0f766e; }
    .ob-editor-kg .ob-editor-sub { color: #0d9488; }

    .ob-drug { border: 1px solid #e2e8f0; border-left-width: 4px; border-radius: 10px; padding: 12px; margin-bottom: 10px; background: #fff; }
    .ob-drug-bsa { border-left-color: #8b5cf6; }
    .ob-drug-kg { border-left-color: #14b8a6; }
    .ob-drug.warn { border-color: #fca5a5; border-left-color: #ef4444; background: #fff7f7; }
    .ob-drug-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
    .ob-drug-name { font-size: 0.98rem; font-weight: 800; color: #1e293b; display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
    .ob-drug-group, .ob-drug-route { font-size: 0.65rem; font-weight: 700; color: #64748b; background: #f1f5f9; border-radius: 4px; padding: 1px 6px; }
    .ob-drug-route { background: #fefce8; color: #854d0e; }
    .ob-name-input { flex: 1; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 0.95rem; font-weight: 700; background: #fffdf0; }
    .ob-remove { border: none; background: none; color: #94a3b8; cursor: pointer; padding: 6px; border-radius: 6px; }
    .ob-remove:hover { color: #dc2626; background: #fef2f2; }
    .ob-drug-grid { display: grid; grid-template-columns: 90px 1fr; gap: 8px 10px; align-items: center; }
    .ob-drug-grid > label { font-size: 0.8rem; font-weight: 700; color: #64748b; }
    .ob-inline { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .ob-inline input { flex: 1; min-width: 0; width: 0; }
    .ob-inline select { flex: 0 0 auto; font-size: 0.82rem; padding: 8px 6px; }
    .ob-inline input[readonly] { background: #f8fafc; color: #64748b; }
    .ob-unit { font-size: 0.8rem; color: #64748b; font-weight: 700; white-space: nowrap; }
    .ob-range-warn { margin-top: 8px; font-size: 0.8rem; font-weight: 700; color: #b91c1c; }
    .ob-add select { width: 100%; font-weight: 700; border-style: dashed; }
    .ob-editor-bsa .ob-add select { color: #6d28d9; background: #f5f3ff; }
    .ob-editor-kg .ob-add select { color: #0f766e; background: #f0fdfa; }
    .ob-empty { font-size: 0.85rem; color: #94a3b8; margin: 0 0 10px; }

    /* 결과 */
    .ob-result { display: flex; flex-direction: column; gap: 10px; }
    .ob-patient { display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: baseline; font-size: 0.85rem; color: #475569; }
    .ob-patient strong { font-size: 1rem; color: #1e293b; }
    .ob-hero { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .ob-hero-tile { border-radius: 14px; padding: 14px 16px; color: #fff; }
    .ob-hero-tile.kg { background: linear-gradient(135deg, #115e59, #0d9488); }
    .ob-hero-tile.bsa { background: linear-gradient(135deg, #4c1d95, #7c3aed); }
    .ob-hero-label { font-size: 0.8rem; font-weight: 800; }
    .ob-hero-label small { display: block; font-size: 0.68rem; font-weight: 600; opacity: 0.8; }
    .ob-hero-val { font-size: 1.9rem; font-weight: 900; margin: 6px 0 4px; color: #fde68a; }
    .ob-hero-val small { font-size: 0.9rem; color: #fff; }
    .ob-hero-sub { font-size: 0.72rem; opacity: 0.85; line-height: 1.4; }

    .ob-alert { background: #fffbeb; border: 1px solid #fde68a; color: #92400e; border-radius: 10px; padding: 9px 12px; font-size: 0.82rem; font-weight: 600; }
    .ob-section { border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 8px; }
    .ob-section-bsa { background: #f5f3ff; border: 1px solid #ddd6fe; }
    .ob-section-kg { background: #f0fdfa; border: 1px solid #99f6e4; }
    .ob-section-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 4px 10px; padding: 0 4px; }
    .ob-section-head span { font-size: 0.92rem; font-weight: 800; }
    .ob-section-head small { font-size: 0.72rem; font-weight: 600; }
    .ob-section-bsa .ob-section-head { color: #6d28d9; }
    .ob-section-kg .ob-section-head { color: #0f766e; }

    .ob-res { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px 14px; }
    .ob-res-head { display: flex; justify-content: space-between; gap: 10px; align-items: flex-start; }
    .ob-res-name { font-size: 1rem; font-weight: 800; color: #1e293b; }
    .ob-res-dose { font-size: 0.8rem; color: #334155; font-weight: 600; }
    .ob-res-dose span { color: #94a3b8; font-weight: 500; }
    .ob-res-main { text-align: right; flex-shrink: 0; }
    .ob-res-num { font-size: 1.5rem; font-weight: 900; color: #dc2626; }
    .ob-res-unit { font-size: 0.85rem; font-weight: 800; color: #2563eb; margin-left: 3px; }
    .ob-res-cap { font-size: 0.68rem; color: #94a3b8; }
    .ob-res-meta { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 6px; font-size: 0.78rem; color: #475569; }
    .ob-res-over { color: #b45309; }
    .ob-res-alt { margin-top: 8px; background: #fff7ed; border-radius: 8px; padding: 8px 10px; font-size: 0.78rem; font-weight: 700; color: #9a3412; }
    .ob-res-ld { margin-top: 8px; background: #f8fafc; border-radius: 8px; padding: 8px 10px; font-size: 0.78rem; color: #334155; }
    .ob-res-note { margin-top: 6px; font-size: 0.76rem; color: #0369a1; }
    .ob-res-warn { margin-top: 6px; font-size: 0.78rem; font-weight: 700; color: #b91c1c; }
    .ob-small { font-size: 0.72rem; color: #94a3b8; line-height: 1.5; margin: 0; }
    .ob-reset { display: block; margin: 0 auto; background: none; border: none; color: #64748b; font-size: 0.85rem; font-weight: 600; text-decoration: underline; cursor: pointer; padding: 8px; }

    @media (max-width: 860px) {
      .ob-layout { grid-template-columns: 1fr; }
      .ob-result-col { position: static; }
    }
    @media (max-width: 640px) {
      .ob-field input { width: 120px; }
      .ob-drug-grid { grid-template-columns: 74px 1fr; }
      .ob-hero-val { font-size: 1.5rem; }
    }
    @media (max-width: 380px) {
      .ob-hero { grid-template-columns: 1fr; }
    }
  `}</style>
);

export default ObesityStyles;
