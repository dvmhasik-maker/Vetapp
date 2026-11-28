import React from 'react';
import type { CatInput } from '../../types';

type StringKey = { [K in keyof CatInput]: CatInput[K] extends string ? K : never }[keyof CatInput];

interface FieldBase {
  id: StringKey;
  label: string;
  hint?: string;
  input: CatInput;
  onChange: (id: StringKey, value: string) => void;
}

const Label: React.FC<{ label: string; hint?: string }> = ({ label, hint }) => (
  <label>
    {label}
    {hint && <span className="cat-field-hint">{hint}</span>}
  </label>
);

export const NumField: React.FC<FieldBase & { placeholder?: string }> = ({ id, label, hint, input, onChange, placeholder }) => (
  <div className="pf-horizontal">
    <Label label={label} hint={hint} />
    <input
      type="number"
      inputMode="decimal"
      id={`cat_${id}`}
      value={input[id] as string}
      onChange={e => onChange(id, e.target.value)}
      step="any"
      placeholder={placeholder}
    />
  </div>
);

export const SelectField: React.FC<FieldBase & { options: string[] }> = ({ id, label, hint, input, onChange, options }) => (
  <div className="pf-horizontal">
    <Label label={label} hint={hint} />
    <select id={`cat_${id}`} value={input[id] as string} onChange={e => onChange(id, e.target.value)}>
      <option value="">선택</option>
      {options.map(o => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  </div>
);

export const YesNoField: React.FC<FieldBase> = props => <SelectField {...props} options={['있음', '없음']} />;

export type { StringKey };
