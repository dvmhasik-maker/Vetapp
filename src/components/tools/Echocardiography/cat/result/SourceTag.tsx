import React from 'react';
import type { ThresholdSource } from '../types';
import { useTr } from '../../ui';

/** 기준값 출처 표시: 원문 수치 vs 문헌 관례값 */
const SourceTag: React.FC<{ source?: ThresholdSource }> = ({ source }) => {
  const tr = useTr();
  if (!source) return null;
  return source === 'consensus' ? (
    <span className="cat-src cat-src-consensus" title={tr('ACVIM 2020 원문 수치')}>ACVIM</span>
  ) : (
    <span className="cat-src cat-src-lit" title={tr('원문은 정성적 표현 — 문헌 관례값')}>{tr('관례값')}</span>
  );
};

export default SourceTag;
