import React from 'react';

function SolarInfo({ data }) {
  if (!data || !data.data) return <div className="solar-container"><div className="panel-title">Solar Conditions</div>Loading...</div>;

  const d = data.data;
  const calc = d.calculatedconditions || {};

  const getCondClass = (val) => {
    if (!val) return 'status-err';
    const v = val.toLowerCase();
    if (v === 'good') return 'status-ok';
    if (v === 'fair') return 'status-warn';
    return 'status-err';
  };

  return (
    <div className="solar-container" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="panel-title" style={{ marginBottom: '8px' }}>
        <span className="status-indicator status-ok"></span>
        Solar & HF Conditions
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
        <div className="data-row"><span className="data-label">SFI:</span><span className="data-val">{d.solarflux || '---'}</span></div>
        <div className="data-row"><span className="data-label">SN:</span><span className="data-val">{d.sunspots || '---'}</span></div>
        <div className="data-row"><span className="data-label">A-Idx:</span><span className="data-val">{d.aindex || '---'}</span></div>
        <div className="data-row"><span className="data-label">K-Idx:</span><span className="data-val">{d.kindex || '---'}</span></div>
        <div className="data-row" style={{ gridColumn: '1 / -1' }}><span className="data-label">X-Ray:</span><span className="data-val">{d.xray || '---'}</span></div>
      </div>

      <div className="panel-title" style={{ fontSize: '0.7rem' }}>HF Band Conditions (Day/Night)</div>
      
      <div className="solar-grid" style={{ flex: 1 }}>
        <div className="band-cond" style={{ borderColor: 'var(--panel-border)' }}>
          <span className="band-name">80m-40m</span>
          <div style={{ display: 'flex', justifyContent: 'space-around', width: '100%', marginTop: '2px' }}>
            <span className={getCondClass(calc['80m-40m_day'])}>{calc['80m-40m_day']?.substring(0, 1) || '-'}</span>
            <span className={getCondClass(calc['80m-40m_night'])}>{calc['80m-40m_night']?.substring(0, 1) || '-'}</span>
          </div>
        </div>
        <div className="band-cond">
          <span className="band-name">30m-20m</span>
          <div style={{ display: 'flex', justifyContent: 'space-around', width: '100%', marginTop: '2px' }}>
            <span className={getCondClass(calc['30m-20m_day'])}>{calc['30m-20m_day']?.substring(0, 1) || '-'}</span>
            <span className={getCondClass(calc['30m-20m_night'])}>{calc['30m-20m_night']?.substring(0, 1) || '-'}</span>
          </div>
        </div>
        <div className="band-cond">
          <span className="band-name">17m-15m</span>
          <div style={{ display: 'flex', justifyContent: 'space-around', width: '100%', marginTop: '2px' }}>
            <span className={getCondClass(calc['17m-15m_day'])}>{calc['17m-15m_day']?.substring(0, 1) || '-'}</span>
            <span className={getCondClass(calc['17m-15m_night'])}>{calc['17m-15m_night']?.substring(0, 1) || '-'}</span>
          </div>
        </div>
        <div className="band-cond">
          <span className="band-name">12m-10m</span>
          <div style={{ display: 'flex', justifyContent: 'space-around', width: '100%', marginTop: '2px' }}>
            <span className={getCondClass(calc['12m-10m_day'])}>{calc['12m-10m_day']?.substring(0, 1) || '-'}</span>
            <span className={getCondClass(calc['12m-10m_night'])}>{calc['12m-10m_night']?.substring(0, 1) || '-'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SolarInfo;
