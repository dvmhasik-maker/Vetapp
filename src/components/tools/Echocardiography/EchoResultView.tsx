import React from 'react';
import { EchoResult } from './types';
import PulmonaryHTNReference from './PulmonaryHTNReference';
import AcvimMmvdGuideline from './AcvimMmvdGuideline';
import CatResultView from './cat/result/CatResultView';
import { useTr } from './ui';

// 판정 라벨이 '정상'(영어 'Normal')으로 시작하면 정상 쪽
const isNormalLabel = (s: string) => s.startsWith('정상') || s.startsWith('Normal');

interface EchoResultViewProps {
  result: EchoResult;
  resultRef: React.RefObject<HTMLDivElement>;
}

const EchoResultView: React.FC<EchoResultViewProps> = ({ result, resultRef }) => {
  const tr = useTr();
  const fmt = (n: number | null | undefined) => {
    if (n === null || n === undefined) return '-';
    if (isNaN(n) || !isFinite(n) || n === 0) return '-';
    return Math.abs(n) >= 100 ? n.toFixed(0) : n.toFixed(2);
  };

  const renderDogResults = () => {
    const groups = ['Volume Overload', 'Myocardial Failure', 'Diastolic Failure', 'Pulmonary Hypertension', 'Valvular Stenosis'];
    const groupStyles: any = {
      'Volume Overload': { color: '#eff6ff', border: '#3b82f6', title: 'Volume Overload' },
      'Myocardial Failure': { color: '#fff1f2', border: '#f43f5e', title: 'Myocardial Failure' },
      'Diastolic Failure': { color: '#f5f3ff', border: '#8b5cf6', title: 'Diastolic Failure' },
      'Pulmonary Hypertension': { color: '#f0fdf4', border: '#22c55e', title: 'Pulmonary Hypertension' },
      'Valvular Stenosis': { color: '#fffbeb', border: '#f59e0b', title: 'Valvular Stenosis' }
    };

    return groups.map(g => {
      const groupItems = result.items.filter(it => it.group === g);
      const style = groupStyles[g];
      return (
        <React.Fragment key={g}>
          <div className="result-group-echo" style={{ background: style.color }}>
            <h3 style={{ borderLeft: `5px solid ${style.border}` }}>{style.title}</h3>
            <table className="result-table-echo">
              <thead>
                <tr>
                  <th>{tr('항목')}</th>
                  <th>{tr('정상범위')}</th>
                  <th>{tr('측정값')}</th>
                  <th>{tr('해석')}</th>
                </tr>
              </thead>
              <tbody>
                {groupItems.map((it, idx) => {
                  const n = it.val;

                  // 정상범위 표시 포맷 (MV E wave, MV E/A ratio는 소수점 1자리 고정)
                  const fmtVal = (val: number) => {
                    if (it.name === 'MV E wave' || it.name === 'MV E/A ratio') {
                      return val.toFixed(1);
                    }
                    return val.toString();
                  };

                  // 단일 기준치(normal) 항목은 lo/hi 중 '정상' 쪽을 보고 방향(< 또는 >)을 자동으로 붙여
                  // range 항목의 "< X" / "> X" 표기와 형식을 통일한다 (항목 추가 시에도 자동 적용됨).
                  const normalDisp = it.normalLabel
                    ? it.normalLabel
                    : it.range
                    ? `${fmtVal(it.range[0])} ~ ${fmtVal(it.range[1])}`
                    : it.normal !== null
                    ? (isNormalLabel(it.lo) ? `< ${fmt(it.normal)}` : isNormalLabel(it.hi) ? `> ${fmt(it.normal)}` : fmt(it.normal))
                    : '-';

                  let color = '#64748b', txt = '-';

                  if (!isNaN(n) && isFinite(n) && n !== 0) {
                    // 1. 상태 텍스트 결정
                    if (it.range) {
                      if (n < it.range[0]) txt = it.lo;
                      else if (n > it.range[1]) txt = it.hi;
                      else if (it.midLabels && it.midLabels.length) {
                        const splits = it.splits ?? [];
                        let idx = splits.findIndex(s => n <= s);
                        if (idx === -1) idx = splits.length;
                        txt = it.midLabels[idx] ?? tr('정상');
                      } else txt = it.mid ?? tr('정상');
                    } else if (it.normal !== null) {
                      if (n < it.normal) txt = it.lo;
                      else if (n > it.normal) txt = it.hi;
                      else txt = tr('정상');
                    }

                    // 2. 색상 결정: 숫자가 낮은지/높은지가 아니라 중증도로 결정 (초록=정상 → 호박/주황=경증~중등도 → 빨강=중증).
                    // '정상'으로 시작하는 라벨은 항상 초록 (예: '정상 이상', '정상 (배제 가능)'도 포함).
                    if (isNormalLabel(txt)) {
                      color = '#27ae60';
                    } else if (txt !== '-') {
                      if (it.range) {
                        if (n < it.range[0]) color = it.loColor ?? '#c0392b';
                        else if (n > it.range[1]) color = it.hiColor ?? '#c0392b';
                        else if (it.midColors && it.midColors.length) {
                          const splits = it.splits ?? [];
                          let idx = splits.findIndex(s => n <= s);
                          if (idx === -1) idx = splits.length;
                          color = it.midColors[idx] ?? '#e67e22';
                        } else color = '#e67e22';
                      } else if (it.normal !== null) {
                        color = '#c0392b'; // 단일 기준치 항목은 비정상 방향(저하든 증가든)과 무관하게 빨강으로 통일
                      }
                    }
                  }

                  return (
                    <tr key={idx}>
                      <td>{it.name}</td>
                      <td>{normalDisp}</td>
                      <td style={{ color, fontWeight: 'bold' }}>{fmt(n)}</td>
                      <td style={{ color }}>{txt}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {g === 'Volume Overload' && <AcvimMmvdGuideline />}
          {g === 'Pulmonary Hypertension' && <PulmonaryHTNReference />}
        </React.Fragment>
      );
    });
  };

  return (
    <div className="result-col-echo" ref={resultRef}>
      <div className="tool-card-container">
        <div className="tool-card-title">{tr('📊 분석 결과 리포트')}</div>

        {/* 환자 요약 */}
        <div className="patient-summary-echo">
          <div className="summary-title">{tr('🐾 환자 정보 요약')}</div>
          <div className="summary-grid">
            <span>{tr('이름')}: <strong>{result.patientInfo.name || '-'}</strong></span>
            <span>{tr('품종')}: {result.patientInfo.breed || '-'}</span>
            <span>{tr('종')}: {tr(result.species === 'dog' ? '강아지' : '고양이')}</span>
            <span>{tr('성별')}: {result.patientInfo.sex ? tr(result.patientInfo.sex) : '-'}</span>
            <span>{tr('나이')}: {result.patientInfo.age || '-'}</span>
            <span className="date">{tr('진단일')}: {result.date}</span>
          </div>
        </div>

        {result.species === 'dog' ? renderDogResults() : result.cat && <CatResultView analysis={result.cat} />}

        <div className="ref-label-echo">
          {tr('※ 본 분석은 ACVIM 가이드라인을 기준으로 하며, 최종 진단은 수의사의 전문적 판단하에 결정되어야 합니다.')}
        </div>
      </div>

      <style>{`
        .patient-summary-echo {
          background: #f8fafc;
          border-left: 4px solid #3b82f6;
          padding: 16px;
          border-radius: 8px;
          margin-bottom: 20px;
        }
        .summary-title { font-weight: 800; font-size: 0.95rem; color: #1e293b; margin-bottom: 8px; }
        .summary-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px 20px;
          font-size: 0.85rem;
          color: #475569;
        }
        .summary-grid .date { color: #94a3b8; }

        .result-group-echo {
          margin-bottom: 24px;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        .result-group-echo h3 {
          margin: 0;
          padding: 12px 16px;
          font-size: 1rem;
          font-weight: 800;
          background: #fff;
          color: #1e293b;
        }
        .result-table-echo {
          width: 100%;
          border-collapse: collapse;
          background: #fff;
          table-layout: fixed; /* 컬럼 너비 고정 */
        }
        .result-table-echo th, .result-table-echo td {
          padding: 10px 5px;
          font-size: 0.85rem;
          border-bottom: 1px solid #f1f5f9;
          text-align: center;
          color: #334155;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap; /* 텍스트 줄바꿈 방지 */
        }
        .result-table-echo th {
          background: #f8fafc;
          color: #64748b;
          font-size: 0.8rem;
          border-bottom: 1px solid #e2e8f0;
        }
        /* 일반 리포트 테이블 (항목, 정상범위, 측정값, 해석) */
        .result-table-echo th:nth-child(1), .result-table-echo td:nth-child(1) { width: 22%; }
        .result-table-echo th:nth-child(2), .result-table-echo td:nth-child(2) { width: 18%; }
        .result-table-echo th:nth-child(3), .result-table-echo td:nth-child(3) { width: 15%; }
        .result-table-echo th:nth-child(4), .result-table-echo td:nth-child(4) { width: 45%; text-align: left; padding-left: 10px; }

        .result-table-echo tr:last-child td { border-bottom: none; }
        .ref-label-echo {
          margin-top: 2rem;
          font-size: 0.75rem;
          color: #94a3b8;
          text-align: center;
          font-style: italic;
          line-height: 1.5;
        }

        @media (max-width: 640px) {
          .summary-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </div>
  );
};

export default EchoResultView;
