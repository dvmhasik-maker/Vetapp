import React from 'react';
import type { CatInput } from '../../types';
import type { StringKey } from './CatFields';
import CatClinicalSection from './CatClinicalSection';
import CatEchoViews from './CatEchoViews';

interface Props {
  catInput: CatInput;
  setCatInput: (c: CatInput) => void;
}

const CatEchoForm: React.FC<Props> = ({ catInput, setCatInput }) => {
  const onChange = (id: StringKey, value: string) => setCatInput({ ...catInput, [id]: value });

  const onToggleForm = (value: string, checked: boolean) =>
    setCatInput({
      ...catInput,
      LVform: checked ? [...catInput.LVform, value] : catInput.LVform.filter(v => v !== value),
    });

  return (
    <div className="cat-form">
      <CatClinicalSection input={catInput} onChange={onChange} />
      <CatEchoViews input={catInput} onChange={onChange} onToggleForm={onToggleForm} />

      <style>{`
        .cat-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 28px;
        }
        .cat-grid .pf-horizontal:last-child { border-bottom: 1px solid #f1f5f9; }
        .cat-field-hint {
          display: block;
          font-size: 0.72rem;
          font-weight: 500;
          color: #94a3b8;
          margin-top: 2px;
        }
        .cat-card-sub {
          font-size: 0.75rem;
          font-weight: 500;
          color: #94a3b8;
          margin-left: 6px;
        }
        .cat-advanced {
          margin-top: 20px;
          border: 1px dashed #cbd5e1;
          border-radius: 8px;
          padding: 10px 14px;
        }
        .cat-advanced summary {
          cursor: pointer;
          font-size: 0.85rem;
          font-weight: 700;
          color: #64748b;
        }
        .cat-advanced[open] summary { margin-bottom: 8px; }

        @media (max-width: 640px) {
          .cat-grid { grid-template-columns: 1fr; }
          .cat-form .pf-horizontal input, .cat-form .pf-horizontal select { width: 120px; }
        }
      `}</style>
    </div>
  );
};

export default CatEchoForm;
