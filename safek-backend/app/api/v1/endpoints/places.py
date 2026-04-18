from fastapi import APIRouter, Query, HTTPException, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from math import radians, cos, sin, asin, sqrt
from app.db.database import get_db
from app.models.places import Place

router = APIRouter()

class PlaceResponse(BaseModel):
    id: int
    name_en: str
    category: str
    is_open_24_7: bool
    distance_m: int
    latitude: float
    longitude: float

def haversine(lon1, lat1, lon2, lat2):
    lon1, lat1, lon2, lat2 = map(radians, [lon1, lat1, lon2, lat2])
    dlon = lon2 - lon1 
    dlat = lat2 - lat1 
    a = sin(dlat/2)**2 + cos(lat1) * cos(lat2) * sin(dlon/2)**2
    c = 2 * asin(sqrt(a)) 
    r = 6371000 # Radius of earth in meters
    return c * r

@router.get("/safe-places", response_model=list[PlaceResponse])
def get_nearby_safe_places(
    lat: float = Query(..., description="사용자 현재 위도 (예: 37.5665)"),
    lon: float = Query(..., description="사용자 현재 경도 (예: 126.9780)"),
    radius_m: int = Query(1000, description="검색 반경(미터) 기본 1km"),
    category: str = Query("RESTROOM", description="검색할 시설 종류 (RESTROOM, PHARMACY 등)"),
    db: Session = Depends(get_db)
):
    try:
        # DB 컬럼이 소문자 category를 사용할 수 있으므로 소문자/대문자 모두 대비
        places = db.query(Place).filter(
            (Place.category == category) | (Place.category == category.lower()) | (Place.category == "toilet")
        ).all()
        
        valid_places = []
        for p in places:
            dist = haversine(lon, lat, p.longitude, p.latitude)
            if dist <= radius_m:
                valid_places.append(
                    PlaceResponse(
                        id=p.id,
                        name_en=p.name or "Safe Place",
                        category=p.category,
                        is_open_24_7=p.is_24_hours,
                        distance_m=int(dist),
                        latitude=p.latitude,
                        longitude=p.longitude
                    )
                )
                
        valid_places.sort(key=lambda x: x.distance_m)
        return valid_places[:50]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")
