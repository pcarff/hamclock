from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os
from gps_service import GPSService
from solar_service import SolarService
from weather_service import WeatherService
import uvicorn
import asyncio
from contextlib import asynccontextmanager

gps_service = GPSService()
solar_service = SolarService()
weather_service = WeatherService(gps_service)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    gps_service.start()
    solar_service.start()
    weather_service.start()
    yield
    # Shutdown
    gps_service.stop()
    solar_service.stop()
    weather_service.stop()

app = FastAPI(lifespan=lifespan)

# Allow CORS for local Vite dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/gps")
async def get_gps():
    return gps_service.get_data()

@app.get("/api/solar")
async def get_solar():
    return solar_service.get_data()

@app.get("/api/weather")
async def get_weather():
    return weather_service.get_data()

@app.get("/api/status")
async def get_status():
    return {"status": "ok"}

# Serve the compiled frontend
frontend_dist = os.path.join(os.path.dirname(__file__), "..", "frontend", "dist")
if os.path.isdir(frontend_dist):
    app.mount("/", StaticFiles(directory=frontend_dist, html=True), name="static")

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
