import React from 'react';
import type { ThresholdSource } from '../types';

/** 기준값 출처 표시: 원문 수치 vs 문헌 관례값 */
const SourceTag: React.FC<{ source?: ThresholdSource }> = ({ source }) => {
  if (!source) return null;
  return source === 'consensus' ? (
    <span className="cat-src cat-src-consensus" title="ACVIM 2020 원문 수치">ACVIM</span>
  ) : (
    <span className="cat-src cat-src-lit" title="원문은 정성적 표현 — 문헌 관례값">관례값</span>
  );
};

export default SourceTag;
