import React from 'react';
import type { PaInput } from '../types';

type StringKey = { [K in keyof PaInput]: PaInput[K] extends string ? K : never }[keyof PaInput];
export type Option = [value: string, label: string];
export type OnChange = (id: StringKey, value: string) => void;

interface Base {
  id: StringKey;
  label: string;
  hint?: string;
  input: PaInput;
  onChange: OnChange;
}

const Label: React.FC<{ label: string; hint?: string; htmlFor: string }> = ({ label, hint, htmlFor }) => (
  <label htmlFor={htmlFor}>
    {label}
    {hint && <span className="pa-hint">{hint}</span>}
  </label>
);

export const NumField: React.FC<Base & { unit?: string; placeholder?: string }> = ({ id, label, hint, unit, placeholder, input, onChange }) => (
  <div className="pa-field">
    <Label label={unit ? `${label} (${unit})` : label} hint={hint} htmlFor={`pa_${id}`} />
    <input
      id={`pa_${id}`}
      type="number"
      inputMode="decimal"
      step="any"
      value={input[id] as string}
      placeholder={placeholder}
      onChange={e => onChange(id, e.target.value)}
    />
  </div>
);

export const TextField: React.FC<Base & { placeholder?: string }> = ({ id, label, placeholder, input, onChange }) => (
  <div className="pa-field">
    <Label label={label} htmlFor={`pa_${id}`} />
    <input id={`pa_${id}`} type="text" value={input[id] as string} placeholder={placeholder} onChange={e => onChange(id, e.target.value)} />
  </div>
);

export const SelectField: React.FC<Base & { options: Option[] }> = ({ id, label, hint, options, input, onChange }) => (
  <div className="pa-field">
    <Label label={label} hint={hint} htmlFor={`pa_${id}`} />
    <select id={`pa_${id}`} value={input[id] as string} onChange={e => onChange(id, e.target.value)}>
      <option value="">선택</option>
      {options.map(([v, l]) => (
        <option key={v} value={v}>{l}</option>
      ))}
    </select>
  </div>
);

export const YES_NO: Option[] = [['yes', '있음'], ['no', '없음']];
export const YesNoField: React.FC<Base> = props => <SelectField {...props} options={YES_NO} />;
