import React from 'react';
import { PawPrint, Dog, Cat, Milk } from 'lucide-react';
import { PatientData, FluidInput } from './types';
import { useText } from '../../../i18n/lang';
import { FLUID_TEXT } from './i18n';

interface FluidFormProps {
  patient: PatientData;
  setPatient: (p: PatientData) => void;
  input: FluidInput;
  setInput: (i: FluidInput) => void;
}

const FluidForm: React.FC<FluidFormProps> = ({
  patient,
  setPatient,
  input,
  setInput
}) => {
  const t = useText(FLUID_TEXT);

  return (
    <div className="input-col">
      {/* 1. Patient Info */}
      <div className="tool-card-container">
        <div className="tool-card-title flex items-center gap-2">
          <PawPrint size={18} /> {t.patientInfo}
        </div>
        
        <div className="input-group-fluid">
          <div className="species-toggle-grid">
            <button 
              className={`species-btn-small ${patient.species === 'dog' ? 'active' : ''}`}
              onClick={() => setPatient({...patient, species: 'dog'})}
            >
              <Dog size={16} /> <span>{t.dog}</span>
            </button>
            <button 
              className={`species-btn-small ${patient.species === 'cat' ? 'active' : ''}`}
              onClick={() => setPatient({...patient, species: 'cat'})}
            >
              <Cat size={16} /> <span>{t.cat}</span>
            </button>
          </div>
        </div>

        <div className="input-group-fluid no-margin">
          <label className="input-label-fluid">{t.weight}</label>
          <input 
            type="number" 
            value={patient.weight} 
            onChange={(e) => setPatient({...patient, weight: e.target.value})} 
            step="0.1"
            placeholder="0.0" 
            className="input-field-fluid-large"
          />
        </div>
      </div>

      {/* 2. Fluid Settings */}
      <div className="tool-card-container">
        <div className="tool-card-title flex items-center gap-2">
          {t.fluidSettings}
        </div>
        
        <div className="input-group-fluid" style={{ marginBottom: '2.5rem' }}>
          <div className="flex justify-between items-center mb-2">
            <label className="input-label-fluid">{t.dehydration}</label>
            <span className="dehydration-badge">{input.dehydration} %</span>
          </div>
          <input 
            type="range" 
            min="0" max="12" step="1" 
            value={input.dehydration}
            onChange={(e) => setInput({...input, dehydration: parseInt(e.target.value)})}
            className="fluid-range-slider"
          />
          <div className="dehydration-ticks">
            {t.ticks.map(tick => <span key={tick}>{tick}</span>)}
          </div>
        </div>

        <div className="input-group-fluid">
          <label className="input-label-fluid">{t.ongoing}</label>
          <input 
            type="number" 
            value={input.ongoingLoss} 
            onChange={(e) => setInput({...input, ongoingLoss: e.target.value})} 
            placeholder="0" 
            className="input-field-fluid"
          />
        </div>

        <div className="input-group-fluid">
          <label className="input-label-fluid">{t.bag}</label>
          <div className="species-toggle-grid">
            <button 
              className={`bag-btn-large ${input.bagSize === 100 ? 'active' : ''}`}
              onClick={() => setInput({...input, bagSize: 100})}
            >
              <Milk size={18} /> <span>100 mL</span>
            </button>
            <button 
              className={`bag-btn-large ${input.bagSize === 500 ? 'active' : ''}`}
              onClick={() => setInput({...input, bagSize: 500})}
            >
              <Milk size={18} /> <span>500 mL</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. K+ Settings */}
      <div className="tool-card-container k-settings-card">
        <div className="tool-card-title flex items-center gap-2 k-title-text">
          {t.kSettings}
        </div>
        <div className="input-group-fluid no-margin">
          <label className="input-label-fluid">{t.kSerum}</label>
          <input 
            type="number" 
            value={input.potassium} 
            onChange={(e) => setInput({...input, potassium: e.target.value})} 
            step="0.1"
            className="input-field-fluid k-input-field"
          />
          <p className="k-help-text">
            {t.kHelp}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FluidForm;