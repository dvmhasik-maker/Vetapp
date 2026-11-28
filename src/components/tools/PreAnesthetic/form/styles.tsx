import React from 'react';

const PaFormStyles: React.FC = () => (
  <style>{`
    .pa-tabs { display: flex; gap: 10px; margin-bottom: 1.5rem; }
    .pa-tab {
      flex: 1; padding: 14px; font-size: 1rem; font-weight: 700; background: #e2e8f0; color: #4a5568;
      border: none; border-radius: 10px; cursor: pointer; transition: all 0.2s;
    }
    .pa-tab.active { background: #3498db; color: #fff; box-shadow: 0 4px 6px rgba(52, 152, 219, 0.2); }
    .pa-tab:hover:not(.active) { background: #cbd5e1; }

    .pa-sub { font-size: 0.75rem; font-weight: 500; color: #94a3b8; margin-left: 6px; }

    .pa-grid { display: grid; grid-template-columns: 1fr 1fr; column-gap: 28px; }
    .pa-field {
      display: flex; align-items: center; justify-content: space-between; gap: 15px;
      padding: 8px 0; border-bottom: 1px solid #f1f5f9;
    }
    .pa-field label { font-size: 0.9rem; color: #4a5568; font-weight: 700; flex: 1; }
    .pa-hint { display: block; font-size: 0.72rem; font-weight: 500; color: #94a3b8; margin-top: 2px; }
    .pa-field input, .pa-field select {
      width: 140px; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 1rem;
      outline: none; background: #fffdf0; text-align: center; transition: border-color 0.2s;
    }
    .pa-field input:focus, .pa-field select:focus { border-color: #3498db; }

    /* 필수 입력 칸 */
    .pa-field input.pa-required { background: #eff6ff; border: 2px solid #60a5fa; font-weight: 700; }
    .pa-field input.pa-required:focus { border-color: #2563eb; }
    .pa-req-badge {
      display: inline-block; margin-left: 6px; padding: 1px 6px; border-radius: 4px; vertical-align: 1px;
      font-size: 0.65rem; font-weight: 800; color: #fff; background: #3b82f6;
    }

    /* 나이 (년 + 개월) */
    .pa-age { display: flex; align-items: center; gap: 4px; width: 140px; }
    .pa-field .pa-age input { width: 0; flex: 1; min-width: 0; padding: 8px 4px; }
    .pa-age input::-webkit-inner-spin-button, .pa-age input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
    .pa-field .pa-age input { -moz-appearance: textfield; }
    .pa-age span { font-size: 0.8rem; color: #64748b; font-weight: 600; flex-shrink: 0; }

    .pa-error {
      background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; border-radius: 10px;
      padding: 10px 14px; font-size: 0.88rem; font-weight: 600; margin-bottom: 1rem;
    }

    @media (max-width: 640px) {
      .pa-grid { grid-template-columns: 1fr; }
      .pa-field input, .pa-field select { width: 120px; }
      .pa-age { width: 150px; }
    }
  `}</style>
);

export default PaFormStyles;
