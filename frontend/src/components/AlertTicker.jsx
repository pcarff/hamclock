import React from 'react';

function AlertTicker({ solarData, gpsData }) {
  const getAlertText = () => {
    let parts = [];
    
    // Status text
    if (!gpsData?.has_fix) {
      parts.push("⚠️ WARNING: NO GPS LOCK - ACQUIRING SATELLITES...");
    } else {
      parts.push(`🛰️ GPS LOCKED (${gpsData.satellites} SATS)`);
    }

    // Solar text
    if (solarData?.data) {
      const s = solarData.data;
      parts.push(`☀️ SFI: ${s.solarflux || 'N/A'}`);
      parts.push(`🧲 A-INDEX: ${s.aindex || 'N/A'} K-INDEX: ${s.kindex || 'N/A'}`);
      parts.push(`🌌 X-RAY: ${s.xray || 'N/A'}`);
      if (s.geomagfield && s.geomagfield.toLowerCase() !== 'quiet') {
        parts.push(`⚠️ GEOMAGNETIC FIELD: ${s.geomagfield.toUpperCase()}`);
      }
    } else {
      parts.push("📡 FETCHING SPACE WEATHER DATA...");
    }

    // Append some generic ham styling
    parts.push("📻 CQ CQ CQ - HAM SHACK CLOCK - KIOSK MODE ACTIVE");

    return parts.join("  ✦  ");
  };

  return (
    <div className="ticker-container">
      <div className="ticker-text">{getAlertText()}</div>
    </div>
  );
}

export default AlertTicker;
