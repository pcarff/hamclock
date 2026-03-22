import React from 'react';

function WeatherInfo({ data }) {
  if (!data || !data.data || !data.data.temp_c) {
    return (
      <div className="weather-container">
        <div className="panel-title">
           <span className="status-indicator status-warn" title="Waiting for GPS lock to fetch weather"></span>
           Local Weather
        </div>
        <div style={{fontSize: '0.7rem', color: 'var(--text-dim)'}}>Waiting for Location...</div>
      </div>
    );
  }

  const w = data.data;
  return (
    <div className="weather-container">
      <div className="panel-title">
        <span className="status-indicator status-ok"></span>
        Local Weather
      </div>
      <div className="data-row">
        <span className="data-label">Temp:</span>
        <span className="data-val">{w.temp_c}°C / {Math.round(w.temp_f)}°F</span>
      </div>
      <div className="data-row">
        <span className="data-label">Humidity:</span>
        <span className="data-val">{w.humidity}%</span>
      </div>
      <div className="data-row">
        <span className="data-label">Sky:</span>
        <span className="data-val" style={{color: 'var(--secondary)'}}>{w.condition}</span>
      </div>
    </div>
  );
}

export default WeatherInfo;
