from datetime import datetime
from pydantic import BaseModel

class Reading(BaseModel):
    device_id: str
    metric: str
    value: float
    timestamp: datetime