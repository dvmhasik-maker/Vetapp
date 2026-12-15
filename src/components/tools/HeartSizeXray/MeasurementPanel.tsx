import React, { useRef, useState } from 'react';
import { RotateCcw, Undo2, Upload, Calculator, SkipForward, LockKeyhole } from 'lucide-react';
import { Step } from './types';
import { useText } from '../../../i18n/lang';
import { HSX_TEXT } from './i18n';

interface MeasurementPanelProps {
  imageSrc: string | null;
  step: Step;
  vertebraCountPlaced: number;
  canFinishVertebrae: boolean;
  hasResult: boolean;
  onUpload: (file: File) => void;
  onUndo: () => void;
  onReset: () => void;
  onSkipVLAS: () => void;
  onCalculate: () => void;
  onConfirmPosition: () => void;
}

const MeasurementPanel: React.FC<MeasurementPanelProps> = ({
  imageSrc, step, vertebraCountPlaced, canFinishVertebrae, hasResult,
  onUpload, onUndo, onReset, onSkipVLAS, onCalculate, onConfirmPosition
}) => {
  const t = useText(HSX_TEXT);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  if (!imageSrc) {
    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file && file.type.startsWith('image/')) onUpload(file);
    };

    return (
      <div
        className={`tool-card-container hsx-upload ${isDragging ? 'dragging' : ''}`}
        onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <div className="tool-card-title">{t.uploadTitle}</div>
        <div className="hsx-upload-dropzone" onClick={() => fileInputRef.current?.click()}>
          <Upload size={28} className="hsx-upload-icon" />
          <p className="hsx-upload-desc">
            {t.uploadDesc}
          </p>
          <button type="button" className="btn-primary-action" onClick={e => { e.stopPropagation(); fileInputRef.current?.click(); }}>
            <Upload size={18} /> {t.chooseImg}
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={e => {
            const file = e.target.files?.[0];
            if (file) onUpload(file);
            e.target.value = '';
          }}
        />
        <style>{`
          .hsx-upload-dropzone {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 10px;
            padding: 28px 16px;
            border: 2px dashed #cbd5e1;
            border-radius: 12px;
            background: #f8fafc;
            cursor: pointer;
            transition: border-color 0.2s, background 0.2s;
          }
          .hsx-upload-dropzone:hover { border-color: #94a3b8; background: #f1f5f9; }
          .hsx-upload.dragging .hsx-upload-dropzone { border-color: #3498db; background: #eff6ff; }
          .hsx-upload-icon { color: #94a3b8; }
          .hsx-upload.dragging .hsx-upload-icon { color: #3498db; }
          .hsx-upload-desc { font-size: 0.9rem; color: var(--text-muted); margin: 0; line-height: 1.6; }
        `}</style>
      </div>
    );
  }

  const info = { title: t.steps[step][0], desc: t.steps[step][1] };

  return (
    <div className="tool-card-container hsx-panel">
      <div className="tool-card-title">{t.stepTitle}</div>

      <div className="hsx-step-box">
        <div className="hsx-step-title">{info.title}</div>
        <div className="hsx-step-desc">{info.desc}</div>
        {step === 'vertebrae' && (
          <div className="hsx-vertebra-count">
            {t.nextClickLabel} <strong>{t.nextClick(4 + vertebraCountPlaced)}</strong>
            <br />
            {t.clickedCount} <strong>{vertebraCountPlaced}</strong>{t.countUnit}
            {canFinishVertebrae
              ? <span className="ok">{t.enough}</span>
              : <span className="warn">{t.notEnough}</span>}
          </div>
        )}
      </div>

      {step === 'adjust' && (
        <button type="button" className="btn-primary-action hsx-calc-btn" onClick={onConfirmPosition}>
          <LockKeyhole size={18} /> {t.confirm}
        </button>
      )}

      <div className="hsx-actions">
        {step === 'laBorder' && (
          <button type="button" className="hsx-btn-outline" onClick={onSkipVLAS}>
            <SkipForward size={16} /> {t.skipVlas}
          </button>
        )}
        <button type="button" className="hsx-btn-outline" onClick={onUndo} disabled={step === 'adjust'}>
          <Undo2 size={16} /> {t.undo}
        </button>
        <button type="button" className="hsx-btn-outline" onClick={onReset}>
          <RotateCcw size={16} /> {t.reset}
        </button>
      </div>

      {step === 'vertebrae' && (
        <button
          type="button"
          className="btn-primary-action hsx-calc-btn"
          onClick={onCalculate}
          disabled={!canFinishVertebrae}
        >
          <Calculator size={18} /> {hasResult ? t.recalc : t.calc}
        </button>
      )}

      <style>{`
        .hsx-step-box {
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          border-radius: 10px;
          padding: 14px 16px;
          margin-bottom: 14px;
        }
        .hsx-step-title { font-weight: 800; color: #1e40af; font-size: 0.95rem; margin-bottom: 4px; }
        .hsx-step-desc { font-size: 0.85rem; color: #334155; line-height: 1.5; }
        .hsx-vertebra-count { margin-top: 8px; font-size: 0.82rem; color: #475569; }
        .hsx-vertebra-count .ok { color: #27ae60; font-weight: 700; }
        .hsx-vertebra-count .warn { color: #d97706; font-weight: 700; }

        .hsx-actions { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }
        .hsx-btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 12px;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: #fff;
          color: #475569;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
        }
        .hsx-btn-outline:hover:not(:disabled) { background: #f8fafc; border-color: #cbd5e1; }
        .hsx-btn-outline:disabled { opacity: 0.4; cursor: not-allowed; }

        .hsx-calc-btn { margin-top: 4px; }
      `}</style>
    </div>
  );
};

export default MeasurementPanel;
