import React from 'react';

type RecClass = 'r1' | 'r2a' | 'r2b' | 'r3' | 'r4';
type RecLoe = 'e1' | 'e2' | 'e3' | 'e4';

const CLASS_COLOR: Record<RecClass, string> = {
  r1: '#1560bd',
  r2a: '#1e8f5a',
  r2b: '#d4a017',
  r3: '#e2703a',
  r4: '#c0392b',
};

interface RecBadgeProps {
  /** 권고 등급 (Class I~IV, IIa/IIb 구분) */
  cls: RecClass;
  /** 근거 수준 (strong/moderate/weak/expert opinion) */
  loe: RecLoe;
  /** 마우스오버 시 표시할 전체 설명 (예: "Class I · LOE: strong") */
  title: string;
}

const RecBadge: React.FC<RecBadgeProps> = ({ cls, loe, title }) => {
  const rc = CLASS_COLOR[cls];
  let background = rc;
  let borderStyle: 'solid' | 'dashed' = 'solid';

  if (loe === 'e3') background = `repeating-linear-gradient(0deg, ${rc} 0 2px, #fff 2px 3px)`;
  else if (loe === 'e2') background = `repeating-linear-gradient(0deg, ${rc} 0 2px, #fff 2px 5px)`;
  else if (loe === 'e1') {
    background = '#fff';
    borderStyle = 'dashed';
  }

  return (
    <span className="acvim-rec" title={title}>
      <i style={{ background, borderColor: rc, borderStyle }} />
    </span>
  );
};

export default RecBadge;
