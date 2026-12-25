from fastapi import FastAPI
from app.api import readings

app = FastAPI(title="IoT NodeWatcher", description="A simple IoT device monitoring application.", version="1.0.0")

app.include_router(readings.router)