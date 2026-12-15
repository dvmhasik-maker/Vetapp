import React from 'react';
import { Calculator, Info, Syringe, AlertTriangle, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FluidResult } from './types';
import { useLang, toLangPath } from '../../../i18n/lang';
import { FLUID_TEXT } from './i18n';

interface FluidResultViewProps {
  result: FluidResult;
  resultRef: React.RefObject<HTMLDivElement>;
  weight: string;
}

const FluidResultView: React.FC<FluidResultViewProps> = ({
  result,
  resultRef,
  weight
}) => {
  const lang = useLang();
  const t = FLUID_TEXT[lang];
  return (
    <div className="result-col" id="result-view">
      <div className="space-y-4" ref={resultRef}>
        {/* Hero Result Card */}
        <div className="fluid-hero-card">
          <div className="hero-icon-bg"><Calculator size={120} /></div>
          <div className="hero-content">
            <p className="hero-label">Total Fluid Rate</p>
            <div className="hero-main-value">
              <span className="value">{result.hourlyRate}</span>
              <span className="unit">mL/h</span>
            </div>
            <div className="hero-divider-tlk"></div>
            <div className="hero-meta-tlk">
              <div className="meta-item-tlk">
                <div className="meta-lbl-tlk">{t.total24h}</div>
                <div className="meta-val-tlk">{result.total24h} mL/day</div>
              </div>
              <div className="meta-item-tlk">
                <div className="meta-lbl-tlk">{t.bagLabel}</div>
                <div className="meta-val-tlk">{result.bagSize} mL</div>
              </div>
              <div className="meta-item-tlk">
                <div className="meta-lbl-tlk">mL/kg/hr</div>
                <div className="meta-val-tlk">{result.mlPerKgH.toFixed(2)} mL/kg/hr</div>
              </div>
              <div className="meta-item-tlk">
                <div className="meta-lbl-tlk">{t.bagDuration}</div>
                <div className="meta-val-tlk">{result.bagDuration} hr</div>
              </div>
            </div>
          </div>
        </div>

        {/* Breakdown Card */}
        <div className="tool-card-container">
          <div className="tool-card-title flex items-center gap-2">
            <Info size={16} className="text-slate-400" /> {t.breakdown}
          </div>
          <div className="fluid-items-grid">
            <div className="f-item">
              <span className="f-label">{t.maintenance}</span>
              <span className="f-value">{result.maintenance} <small>mL</small></span>
            </div>
            <div className="f-item">
              <span className="f-label">{t.deficit}</span>
              <span className="f-value">{result.deficit} <small>mL</small></span>
            </div>
            <div className="f-item">
              <span className="f-label">{t.ongoingItem}</span>
              <span className="f-value">{result.ongoing} <small>mL</small></span>
            </div>
          </div>
        </div>

        {/* K+ Prescription Card */}
        <div className="tool-card-container k-report-card">
          <div className="k-report-header-refined">
            <h3 className="flex items-center gap-2">{t.kReport}</h3>
            <span className={`k-status-tag ${result.kStatusClass}`}>
              {result.kStatusText}
            </span>
          </div>

          <div className="k-guideline-box">
            <div className="g-line">
              <span className="g-label">{t.kRecommended}</span>
              <span className="g-val">{result.kTarget > 0 ? t.kPerL(result.kTarget) : t.kNone}</span>
            </div>
            <div className="g-line">
              <span className="g-label">{t.kSafe}</span>
              <span className="g-val">{result.maxSafeK.toFixed(2)}mEq/h</span>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="k-desktop-only">
            <table className="k-data-table">
              <thead>
                <tr>
                  <th>{t.bagType}</th>
                  <th className="text-right highlight">{t.addMl}</th>
                  <th className="text-right">{t.finalK}</th>
                </tr>
              </thead>
              <tbody>
                {result.kSupplements.map((sup, idx) => (
                  <tr key={idx} className={sup.isLRS ? 'lrs-row' : ''}>
                    <td>{sup.bagName}</td>
                    <td className="text-right highlight font-bold">{sup.addAmount}ml</td>
                    <td className="text-right">{sup.totalK}mEq</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Stack */}
          <div className="k-mobile-only space-y-2">
            {result.kSupplements.map((sup, idx) => (
              <div key={idx} className={`k-row-mini-card ${sup.isLRS ? 'lrs' : ''}`}>
                <div className="mini-card-title">{sup.bagName}</div>
                <div className="mini-card-grid-refined">
                  <div className="cell"><span className="c-label">{t.addShort}</span><span className="c-val highlight">{sup.addAmount}ml</span></div>
                  <div className="cell"><span className="c-label">{t.totalKShort}</span><span className="c-val">{sup.totalK}mEq</span></div>
                </div>
              </div>
            ))}
          </div>

          {/* Safety Warning */}
          {result.showSafetyWarning && (
            <div className="k-safety-alert">
              <AlertTriangle size={24} className="alert-icon" />
              <div className="alert-text">
                <strong>{t.kWarnTitle}</strong>
                {t.kWarn}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CRI·TLK 계산기 연결 (이미지 저장 영역 밖) */}
      <Link
        to={`${toLangPath('/cri', lang)}?species=${result.species}&weight=${encodeURIComponent(weight)}&rate=${result.hourlyRate}&bag=${result.bagSize}`}
        className="cri-link-card"
        data-html2canvas-ignore="true"
      >
        <span className="cri-link-icon"><Syringe size={20} /></span>
        <div>
          <strong>{t.criLink}</strong>
          <span>{t.criLinkSub(weight, result.hourlyRate, result.bagSize)}</span>
        </div>
        <ChevronRight size={20} className="cri-link-arrow" />
      </Link>
    </div>
  );
};

export default FluidResultView;