from fastapi import APIRouter
from app.schemas.reading import Reading

router = APIRouter(prefix="/readings", tags=["readings"])
@router.post("")
def receive_reading(reading: Reading):
    return reading
