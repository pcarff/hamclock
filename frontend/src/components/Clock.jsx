import React, { useState, useEffect } from 'react';

function Clock({ gpsTime, hasFix }) {
  const [utc, setUtc] = useState(new Date());
  const [local, setLocal] = useState(new Date());

  useEffect(() => {
    // Ticker that updates current time locally
    const timer = setInterval(() => {
      if (hasFix && gpsTime) {
        const gpsDate = new Date(gpsTime);
        setUtc(gpsDate);
        setLocal(new Date(gpsDate.getTime() - gpsDate.getTimezoneOffset() * 60000));
      } else {
        const now = new Date();
        setUtc(new Date(now.getTime() + now.getTimezoneOffset() * 60000));
        setLocal(now);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [gpsTime, hasFix]);

  const formatTime = (d) => {
    return d.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };
  const formatDate = (d) => {
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="time-container" style={{ flex: 1 }}>
      <div className="time-box">
        <div className="time-label">UTC Time {hasFix ? '(GPS)' : '(LOCAL)'}</div>
        <div className={`time-value ${hasFix ? 'pulse' : ''}`}>{formatTime(utc)}</div>
        <div className="date-value">{formatDate(utc)}</div>
      </div>
      
      <div className="time-box" style={{ marginTop: '10px' }}>
        <div className="time-label">Local Time</div>
        <div className="time-value">{formatTime(local)}</div>
        <div className="date-value">{formatDate(local)}</div>
      </div>
    </div>
  );
}

export default Clock;
