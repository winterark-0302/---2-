from fastapi import APIRouter, Query, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.places import Place
from app.services.recommendation import SafeKModel_Phase1
import pandas as pd

router = APIRouter()

# Global ML Instance
ml_model = None

class CurrentWeather(BaseModel):
    status: str
    temp: float
    message_en: str

class RecommendedCourse(BaseModel):
    id: int
    name_en: str
    category: str
    total_score: float
    distance_m: float
    safety_facilities_nearby: int
    image_url: str

class RecommendationResponse(BaseModel):
    current_weather: CurrentWeather
    recommended_courses: list[RecommendedCourse]

def get_model(db: Session):
    global ml_model
    if ml_model is None:
        print("[Init] Loading SafeK ML Model...")
        ml_model = SafeKModel_Phase1(db_engine=None)
        
        places = db.query(Place).all()
        data = []
        for p in places:
            data.append({
                "id": p.id,
                "name_en": p.name or "Safe Place",
                "lat": p.latitude,
                "lon": p.longitude,
                "description_en": p.category or "tourist attraction",
                "category": p.category,
                "is_indoor": str(p.category).upper() in ["MUSEUM", "INDOOR_MALL", "CAFE", "RESTROOM"],
                "distance_m": 800  # Placeholder distance
            })
            
        if not data:
            data = [{"id": 0, "name_en": "Mock Location", "lat": 0, "lon": 0, "description_en": "mock", "category": "MOCK", "is_indoor": True, "distance_m": 0}]
            
        df = pd.DataFrame(data)
        ml_model.data_cleaning_and_training(df)
        
    return ml_model

@router.get("", response_model=RecommendationResponse)
def get_recommended_courses(
    lat: float = Query(..., description="사용자 현재 위도"),
    lon: float = Query(..., description="사용자 현재 경도"),
    time: str | None = Query(None, description="예상 방문 시간"),
    tags: list[str] = Query(default=[], description="사용자 선호 태그"),
    db: Session = Depends(get_db)
):
    model = get_model(db)
    
    # 1. 뼈대 날씨 데이터 연동 (향후 파이프라인 연계 필요)
    weather_status = "HEATWAVE" # 임시
    
    # 2. 모델 추론
    tags_str = " ".join(tags) if tags else "tourist"
    result_df = model.get_final_safe_recommendation(lat, lon, tags_str, weather_status)
    
    # 3. 결과 변환
    recommended = []
    for _, row in result_df.iterrows():
        recommended.append(
            RecommendedCourse(
                id=int(row['id']),
                name_en=str(row['name_en']),
                category=str(row.get('category', 'UNKNOWN')),
                total_score=float(row['total_score']),
                distance_m=float(row['distance_m']),
                safety_facilities_nearby=3, 
                image_url="https://example.com/placeholder.jpg"
            )
        )
        
    return RecommendationResponse(
        current_weather=CurrentWeather(
            status=weather_status,
            temp=34.5,
            message_en="Heatwave Warning! Indoor activities are highly recommended today."
        ),
        recommended_courses=recommended
    )
