from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware

from app.models import places as models
from app.db.database import engine, get_db
from app.api.v1.api_router import api_router

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="SafeK API")

app.include_router(api_router, prefix="/api/v1")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to SafeK API"}

@app.get("/api/places")
def read_places(category: str = None, limit: int = 100, db: Session = Depends(get_db)):
    query = db.query(models.Place)
    if category:
        query = query.filter(models.Place.category == category)
    return query.limit(limit).all()

@app.get("/api/weather/current")
def get_current_weather(db: Session = Depends(get_db)):
    alert = db.query(models.WeatherAlert).order_by(models.WeatherAlert.timestamp.desc()).first()
    if alert:
        return {"status": "alert", "type": alert.alert_type, "severity": alert.severity, "message": alert.description}
    return {"status": "normal", "type": "Clear", "message": "Good weather for traveling."}

@app.get("/api/courses/recommended")
def get_recommended_courses(lat: float = 37.5665, lon: float = 126.9780, limit: int = 5, db: Session = Depends(get_db)):
    """
    Implements SafeK PRD v2.0 Recommendation Score Logic:
    Score = Weather Match(25) + Movement Simplicity(20) + Safety Access(20) + 
            Op Time Reliability(15) + Preference Match(10) + Crowd Avoidance(10) = 100
    """
    places = db.query(models.Place).filter(models.Place.category == 'tourist_spot').all()
    
    # Mocking real-time context
    weather_alert = db.query(models.WeatherAlert).first()
    is_heatwave = weather_alert and weather_alert.alert_type == 'Heatwave'

    recommendations = []
    for place in places:
        # 1. Weather Match (25)
        # Indoor places score higher during heatwaves
        weather_score = 25 if is_heatwave and place.category == 'tourist_spot' else 15
        
        # 2. Movement Simplicity (20)
        movement_score = 18 # Mock distance score
        
        # 3. Safety/Help Access (20)
        # E.g. within 500m of a restroom
        safety_score = 20 if place.has_english_support else 10
        
        # 4. Op Time Reliability (15)
        time_score = 15 if place.operating_hours else 5 
        
        # 5. Preference Match (10)
        pref_score = 8
        
        # 6. Crowd Avoidance (10)
        crowd_score = 7

        total_score = weather_score + movement_score + safety_score + time_score + pref_score + crowd_score
        
        recommendations.append({
            "place": place,
            "scores": {
                "weather": weather_score,
                "movement": movement_score,
                "safety": safety_score,
                "time": time_score,
                "preference": pref_score,
                "crowd": crowd_score,
                "total": total_score
            },
            "tags": ["Indoor" if is_heatwave else "Outdoor", "English Friendly" if place.has_english_support else "Local"]
        })
        
    # Sort by total score descending
    recommendations.sort(key=lambda x: x["scores"]["total"], reverse=True)
    return recommendations[:limit]
