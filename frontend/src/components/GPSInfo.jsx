import React from 'react';

function toDegreesMinutesAndSeconds(coordinate) {
    var absolute = Math.abs(coordinate);
    var degrees = Math.floor(absolute);
    var minutesNotTruncated = (absolute - degrees) * 60;
    var minutes = Math.floor(minutesNotTruncated);
    var seconds = Math.floor((minutesNotTruncated - minutes) * 60);
    return degrees + "°" + minutes + "'" + seconds + "\"";
}

function convertDMS(lat, lng) {
    if (!lat || !lng) return "UNKNOWN";
    var latitude = toDegreesMinutesAndSeconds(lat);
    var latitudeCardinal = lat >= 0 ? "N" : "S";
    var longitude = toDegreesMinutesAndSeconds(lng);
    var longitudeCardinal = lng >= 0 ? "E" : "W";
    return latitude + " " + latitudeCardinal + " / " + longitude + " " + longitudeCardinal;
}

function getMaidenhead(lat, lng) {
    if (!lat || !lng) return "---";
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWX";
    const lower = "abcdefghijklmnopqrstuvwx";
    
    lng += 180;
    lat += 90;

    let subLon = Math.floor(lng / 20);
    let subLat = Math.floor(lat / 10);
    let loc = upper[subLon] + upper[subLat];

    lng = (lng % 20);
    lat = (lat % 10);
    loc += Math.floor(lng / 2) + "" + Math.floor(lat / 1);

    lng = (lng % 2) * 60;
    lat = (lat % 1) * 60;
    subLon = Math.floor(lng / 5);
    subLat = Math.floor(lat / 2.5);
    loc += lower[subLon] + lower[subLat];

    return loc;
}

function GPSInfo({ data }) {
  if (!data) return <div className="gps-container"><div className="panel-title">Location Info</div>Loading...</div>;

  const lat = data.latitude;
  const lng = data.longitude;
  
  return (
    <div className="gps-container">
      <div className="panel-title">
        <span className={`status-indicator ${data.has_fix ? 'status-ok' : 'status-err'}`}></span>
        GPS Info
      </div>
      <div className="data-row">
        <span className="data-label">Coords:</span>
        <span className="data-val">{convertDMS(lat, lng)}</span>
      </div>
      <div className="data-row">
        <span className="data-label">Grid:</span>
        <span className="data-val" style={{ color: 'var(--primary)' }}>{getMaidenhead(lat, lng)}</span>
      </div>
      <div className="data-row">
        <span className="data-label">Alt:</span>
        <span className="data-val">{data.altitude ? Math.round(data.altitude) + 'm' : '---'}</span>
      </div>
      <div className="data-row">
        <span className="data-label">Sats:</span>
        <span className="data-val">{data.satellites}</span>
      </div>
    </div>
  );
}

export default GPSInfo;
