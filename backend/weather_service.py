import requests
import time
import threading

class WeatherService:
    def __init__(self, gps_service, update_interval=1800):
        self.gps = gps_service
        self.update_interval = update_interval
        self.weather_data = {}
        self.last_update = 0
        self.running = False
        self.thread = None
        self.wmo_codes = {
            0: "Clear", 1: "Mainly Clear", 2: "Partly Cloudy", 3: "Overcast",
            45: "Fog", 48: "Rime Fog", 51: "Light Drizzle", 53: "Drizzle", 55: "Heavy Drizzle",
            61: "Light Rain", 63: "Rain", 65: "Heavy Rain", 71: "Light Snow", 73: "Snow",
            75: "Heavy Snow", 77: "Snow Grains", 80: "Light Showers", 81: "Showers",
            82: "Heavy Showers", 85: "Snow Showers", 86: "Heavy Snow Showers",
            95: "Thunderstorm", 96: "Light Hail", 99: "Heavy Hail"
        }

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
            # Only fetch if we have a GPS fix and it's time
            if self.gps.has_fix and (time.time() - self.last_update > self.update_interval):
                try:
                    lat = self.gps.latitude
                    lon = self.gps.longitude
                    # Open-Meteo free API
                    url = f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,weather_code"
                    response = requests.get(url, timeout=10)
                    if response.status_code == 200:
                        data = response.json()
                        current = data.get('current', {})
                        code = current.get('weather_code', -1)
                        self.weather_data = {
                            "temp_c": current.get('temperature_2m'),
                            "temp_f": (current.get('temperature_2m', 0) * 1.8) + 32 if current.get('temperature_2m') is not None else None,
                            "humidity": current.get('relative_humidity_2m'),
                            "condition": self.wmo_codes.get(code, "Unknown")
                        }
                        self.last_update = time.time()
                except Exception as e:
                    print(f"Error fetching weather: {e}")
            
            # Sleep in chunks to allow fast exit
            for _ in range(60):
                if not self.running:
                    break
                time.sleep(1)

    def get_data(self):
        return {
            "data": self.weather_data if self.gps.has_fix else None,
            "last_update": self.last_update
        }
