import requests
import xml.etree.ElementTree as ET
import time
import threading

class SolarService:
    def __init__(self, update_interval=3600):
        self.update_interval = update_interval
        self.solar_data = {}
        self.last_update = 0
        self.running = False
        self.thread = None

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
            if time.time() - self.last_update > self.update_interval:
                try:
                    response = requests.get('https://www.hamqsl.com/solarxml.php', timeout=10)
                    if response.status_code == 200:
                        self.solar_data = self._parse_xml(response.text)
                        self.last_update = time.time()
                        print("Solar data updated successfully.")
                except Exception as e:
                    print(f"Error fetching solar data: {e}")
            
            # Sleep in chunks to allow fast exit
            for _ in range(60):
                if not self.running:
                    break
                time.sleep(1)

    def _parse_xml(self, xml_string):
        data = {}
        try:
            root = ET.fromstring(xml_string)
            solardata = root.find('solardata')
            if solardata is not None:
                for element in solardata:
                    if element.tag == 'calculatedconditions':
                        calc = {}
                        for band in element:
                            if 'name' in band.attrib and 'time' in band.attrib:
                                name = f"{band.attrib['name']}_{band.attrib['time']}"
                                calc[name] = band.text
                        data['calculatedconditions'] = calc
                    else:
                        data[element.tag] = element.text
        except Exception as e:
            print(f"XML Parsing Error: {e}")
        return data

    def get_data(self):
        return {
            "data": self.solar_data,
            "last_update": self.last_update
        }
