import React from 'react';
import type { DogInput } from '../types';
import { useTr } from '../ui';

interface Props {
  dogInput: DogInput;
  setDogInput: (d: DogInput) => void;
}

type Field = [keyof DogInput, string];

const SECTIONS: { title: string; fields: Field[] }[] = [
  { title: 'RPLA5C', fields: [['LVOT_len', 'LVOT 길이 (cm)']] },
  { title: 'RPSALV', fields: [['LVIDd', 'LVIDd (cm)'], ['LVIDs', 'LVIDs (cm)'], ['FS', 'FS (%)'], ['EPSS', 'EPSS (cm)']] },
  { title: 'RPSAAO', fields: [['Ao', 'Ao 직경 (cm)'], ['LA_Ao', 'LA/Ao ratio']] },
  {
    title: 'RPSAPA',
    fields: [['MPA_Ao', 'MPA/Ao ratio'], ['RPAD', 'RPAD index (%)'], ['PA_vel', 'PV 속도 (m/s)'], ['PV_ET', 'PV ET (ms)'], ['PV_AT', 'PV AT (ms)'], ['PR_vel', 'PR 속도 (m/s)']],
  },
  {
    title: 'LA4C',
    fields: [
      ['MV_E', 'MV E (m/s)'], ['DTE', 'DTE (ms)'], ['MV_A', 'MV A (m/s)'], ['MCO', 'MCO (ms)'],
      ['MV_Eprime', "MV E' (cm/s)"], ['MV_Sprime', "MV S' (cm/s)"], ['MR_Vol', 'MR Vol (mL)'], ['MR_V1V3', 'MR V1-V3 (ms)'],
      ['TR_vel', 'TR 속도 (m/s)'], ['TAPSE', 'TAPSE (cm)'],
    ],
  },
  {
    title: 'LA5C',
    fields: [['LVOT_VTI', 'LVOT VTI (cm)'], ['AV_vel', 'AV 속도 (m/s)'], ['LV_ET', 'LV ET (ms)'], ['LV_PEP', 'LV PEP (ms)'], ['HR', 'HR (bpm)'], ['IVRT', 'IVRT (ms)']],
  },
];

const DogEchoForm: React.FC<Props> = ({ dogInput, setDogInput }) => {
  const tr = useTr();
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setDogInput({ ...dogInput, [e.target.id.replace('dog_', '')]: e.target.value });

  const field = ([id, label]: Field, placeholder?: string) => (
    <div className="pf-horizontal" key={id}>
      <label>{tr(label)}</label>
      <input type="number" inputMode="decimal" id={`dog_${id}`} value={dogInput[id]} onChange={onChange} step="any" placeholder={placeholder && tr(placeholder)} />
    </div>
  );

  return (
    <div className="dog-form">
      <div className="tool-card-container">
        <div className="tool-card-title">{tr('⚖️ 기본 정보')}</div>
        <div className="echo-field-grid">{field(['weight', '체중 (kg)'], '예: 5.0')}</div>
      </div>

      <div className="tool-card-container">
        {SECTIONS.map(s => (
          <React.Fragment key={s.title}>
            <div className="cat-title">{s.title}</div>
            <div className="echo-field-grid">{s.fields.map(f => field(f))}</div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default DogEchoForm;
