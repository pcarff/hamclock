import React, { useState, useEffect } from 'react';
import Clock from './components/Clock';
import GPSInfo from './components/GPSInfo';
import SolarInfo from './components/SolarInfo';
import WeatherInfo from './components/WeatherInfo';
import AlertTicker from './components/AlertTicker';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('Clock');
  const [gpsData, setGpsData] = useState(null);
  const [solarData, setSolarData] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [touchPos, setTouchPos] = useState(null);

  useEffect(() => {
    const handleTouch = (e) => {
      if (e.touches && e.touches.length > 0) {
        setTouchPos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
        setTimeout(() => setTouchPos(null), 1000);
      }
    };
    
    const handleClick = (e) => {
      setTouchPos({ x: e.clientX, y: e.clientY });
      setTimeout(() => setTouchPos(null), 1000);
    };

    window.addEventListener('touchstart', handleTouch);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const gpsRes = await fetch('/api/gps');
        if (gpsRes.ok) setGpsData(await gpsRes.json());
      } catch (e) {
        console.error("GPS fetch error", e);
      }

      try {
        const solarRes = await fetch('/api/solar');
        if (solarRes.ok) setSolarData(await solarRes.json());
      } catch (e) {
        console.error("Solar fetch error", e);
      }

      try {
        const weatherRes = await fetch('/api/weather');
        if (weatherRes.ok) setWeatherData(await weatherRes.json());
      } catch (e) {
        console.error("Weather fetch error", e);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 1000); // 1s refresh for GPS
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">
      {touchPos && (
        <div 
          className="touch-indicator" 
          style={{ left: touchPos.x, top: touchPos.y }} 
        />
      )}
      <nav className="top-menu">
        {['Clock', 'Weather', 'Solar', 'Tools'].map(tab => (
          <div 
            key={tab}
            className={`menu-item ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </div>
        ))}
        <div className="status-indicator status-ok pulse" style={{ position: 'absolute', right: '10px' }}></div>
      </nav>
      
      {activeTab === 'Clock' && (
        <>
          <div className="glass-panel" style={{ gridColumn: 1, gridRow: 2, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Clock gpsTime={gpsData?.utc_time} hasFix={gpsData?.has_fix} />
            <GPSInfo data={gpsData} />
            <WeatherInfo data={weatherData} />
          </div>

          <div className="glass-panel" style={{ gridColumn: 2, gridRow: 2, overflowY: 'hidden' }}>
            <SolarInfo data={solarData} />
          </div>
        </>
      )}

      {activeTab !== 'Clock' && (
        <div className="glass-panel" style={{ gridColumn: '1 / -1', gridRow: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <h2 style={{ color: 'var(--primary)', fontFamily: 'Orbitron' }}>{activeTab} View</h2>
          <p style={{ color: 'var(--text-dim)', marginLeft: '10px' }}>(Detailed view coming soon)</p>
        </div>
      )}

      <AlertTicker solarData={solarData} gpsData={gpsData} />
    </div>
  );
}

export default App;
