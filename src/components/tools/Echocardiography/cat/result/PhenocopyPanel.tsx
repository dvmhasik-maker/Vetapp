import React from 'react';
import type { PhenocopyItem } from '../types';

const ICON = { flag: '⚠️', cleared: '✅', unchecked: '⬜' };

/** HCM 유사 소견 배제 체크리스트 */
const PhenocopyPanel: React.FC<{ items: PhenocopyItem[] }> = ({ items }) => {
  if (!items.length) return null;
  return (
    <div className="cat-panel">
      <h4>HCM 유사 소견(phenocopy) 배제</h4>
      <p className="cat-small" style={{ marginTop: 0 }}>LV 비대가 보이면 아래 원인을 배제한 뒤 원발성 HCM으로 판단합니다.</p>
      <ul className="cat-pheno-list">
        {items.map(it => (
          <li key={it.id} className={`pheno-${it.status}`}>
            <span className="pheno-icon">{ICON[it.status]}</span>
            <div>
              <strong>{it.label}</strong>
              <div className="cat-risk-detail">{it.detail}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PhenocopyPanel;
