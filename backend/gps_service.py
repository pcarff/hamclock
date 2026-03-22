import serial
import pynmea2
import threading
import time
from datetime import datetime, timezone

class GPSService:
    def __init__(self, port='/dev/ttyACM0', baudrate=9600):
        self.port = port
        self.baudrate = baudrate
        self.running = False
        self.thread = None
        
        # Latest data
        self.latitude = 0.0
        self.longitude = 0.0
        self.altitude = 0.0
        self.satellites = 0
        self.has_fix = False
        self.utc_time = datetime.now(timezone.utc)
        self.last_update = 0

    def start(self):
        self.running = True
        self.thread = threading.Thread(target=self._run, daemon=True)
        self.thread.start()

    def stop(self):
        self.running = False
        if self.thread:
            self.thread.join()

    def _run(self):
        while self.running:
            try:
                # Try common ports if the default fails
                ports_to_try = [self.port, '/dev/ttyUSB0', '/dev/ttyS0']
                ser = None
                for p in ports_to_try:
                    try:
                        ser = serial.Serial(p, self.baudrate, timeout=2)
                        print(f"Connected to GPS on {p}")
                        break
                    except Exception:
                        pass
                
                if not ser:
                    time.sleep(5)
                    continue

                with ser:
                    while self.running:
                        try:
                            line = ser.readline().decode('ascii', errors='replace')
                            if line.startswith('$GNGGA') or line.startswith('$GPGGA'):
                                msg = pynmea2.parse(line)
                                if msg.gps_qual > 0:
                                    self.has_fix = True
                                    self.latitude = msg.latitude
                                    self.longitude = msg.longitude
                                    self.altitude = msg.altitude
                                    self.satellites = int(msg.num_sats)
                                    self.last_update = time.time()
                                else:
                                    self.has_fix = False
                                    
                            elif line.startswith('$GNRMC') or line.startswith('$GPRMC'):
                                msg = pynmea2.parse(line)
                                if msg.status == 'A':
                                    self.has_fix = True
                                    self.latitude = msg.latitude
                                    self.longitude = msg.longitude
                                    combine = datetime.combine(msg.datestamp, msg.timestamp)
                                    self.utc_time = combine.replace(tzinfo=timezone.utc)
                                    self.last_update = time.time()
                                else:
                                    self.has_fix = False
                        except pynmea2.ParseError:
                            pass
                        except Exception as e:
                            print(f"GPS Read Error: {e}")
                            break # Reconnect
            except Exception as e:
                print(f"GPS Connection Error: {e}")
                time.sleep(5)

    def get_data(self):
        return {
            "has_fix": self.has_fix,
            "latitude": self.latitude,
            "longitude": self.longitude,
            "altitude": self.altitude,
            "satellites": self.satellites,
            "utc_time": self.utc_time.isoformat() if self.has_fix else datetime.now(timezone.utc).isoformat(),
            "last_update": self.last_update
        }
