import React from 'react';
import type { CatInput } from '../../types';
import { useTr } from '../../ui';

type StringKey = { [K in keyof CatInput]: CatInput[K] extends string ? K : never }[keyof CatInput];

interface FieldBase {
  id: StringKey;
  label: string;
  hint?: string;
  input: CatInput;
  onChange: (id: StringKey, value: string) => void;
}

const Label: React.FC<{ label: string; hint?: string }> = ({ label, hint }) => {
  const tr = useTr();
  return (
    <label>
      {tr(label)}
      {hint && <span className="cat-field-hint">{tr(hint)}</span>}
    </label>
  );
};

export const NumField: React.FC<FieldBase & { placeholder?: string }> = ({ id, label, hint, input, onChange, placeholder }) => {
  const tr = useTr();
  return (
  <div className="pf-horizontal">
    <Label label={label} hint={hint} />
    <input
      type="number"
      inputMode="decimal"
      id={`cat_${id}`}
      value={input[id] as string}
      onChange={e => onChange(id, e.target.value)}
      step="any"
      placeholder={placeholder && tr(placeholder)}
    />
  </div>
  );
};

export const SelectField: React.FC<FieldBase & { options: string[] }> = ({ id, label, hint, input, onChange, options }) => {
  const tr = useTr();
  return (
  <div className="pf-horizontal">
    <Label label={label} hint={hint} />
    <select id={`cat_${id}`} value={input[id] as string} onChange={e => onChange(id, e.target.value)}>
      <option value="">{tr('선택')}</option>
      {options.map(o => (
        <option key={o} value={o}>{tr(o)}</option>
      ))}
    </select>
  </div>
  );
};

export const YesNoField: React.FC<FieldBase> = props => <SelectField {...props} options={['있음', '없음']} />;

export type { StringKey };
