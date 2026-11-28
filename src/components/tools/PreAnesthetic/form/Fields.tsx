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

const Label: React.FC<{ label: string; hint?: string; htmlFor: string; required?: boolean }> = ({ label, hint, htmlFor, required }) => (
  <label htmlFor={htmlFor}>
    {label}
    {required && <span className="pa-req-badge">필수</span>}
    {hint && <span className="pa-hint">{hint}</span>}
  </label>
);

export const NumField: React.FC<Base & { unit?: string; placeholder?: string; required?: boolean }> = ({ id, label, hint, unit, placeholder, required, input, onChange }) => (
  <div className="pa-field">
    <Label label={unit ? `${label} (${unit})` : label} hint={hint} htmlFor={`pa_${id}`} required={required} />
    <input
      id={`pa_${id}`}
      className={required ? 'pa-required' : undefined}
      required={required}
      aria-required={required}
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

/** 나이: 년 + 개월을 한 줄에 입력 */
export const AgeField: React.FC<{ input: PaInput; onChange: OnChange }> = ({ input, onChange }) => (
  <div className="pa-field">
    <label htmlFor="pa_ageYears">나이</label>
    <div className="pa-age">
      <input id="pa_ageYears" type="number" inputMode="numeric" min="0" step="1" aria-label="나이 (년)"
        value={input.ageYears} onChange={e => onChange('ageYears', e.target.value)} />
      <span>년</span>
      <input id="pa_ageMonths" type="number" inputMode="numeric" min="0" max="11" step="1" aria-label="나이 (개월)"
        value={input.ageMonths} onChange={e => onChange('ageMonths', e.target.value)} />
      <span>개월</span>
    </div>
  </div>
);
