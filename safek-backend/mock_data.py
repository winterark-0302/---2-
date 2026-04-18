import pandas as pd
from sqlalchemy.orm import Session
from app.db.database import SessionLocal, engine, Base
import app.models.places as models

def init_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    
    # Check if we already have Data
    if db.query(models.Place).first():
        print("Database already populated!")
        return

    # Mock Data for Toilets (공중화장실)
    toilets = [
        {"name": "Gyeongbokgung Station Toilet", "category": "toilet", "latitude": 37.5757, "longitude": 126.9734, "address": "Jongno-gu, Seoul", "is_24_hours": True, "has_english_support": True},
        {"name": "Myeongdong Public Toilet", "category": "toilet", "latitude": 37.5636, "longitude": 126.9827, "address": "Jung-gu, Seoul", "is_24_hours": True, "has_english_support": False},
        {"name": "Hongdae Night Market Toilet", "category": "toilet", "latitude": 37.5563, "longitude": 126.9229, "address": "Mapo-gu, Seoul", "is_24_hours": True, "has_english_support": True},
    ]

    # Mock Data for Info Centers
    info_centers = [
        {"name": "Seoul Tourism Information Center", "category": "info_center", "latitude": 37.5681, "longitude": 126.9806, "address": "Jung-gu, Seoul", "operating_hours": "09:00 - 18:00", "is_24_hours": False, "has_english_support": True},
    ]

    # Mock Data for 24H Cafes/Facilities
    facilities = [
        {"name": "24H Safety Cafe Gangnam", "category": "cafe", "latitude": 37.4979, "longitude": 127.0276, "address": "Gangnam-gu, Seoul", "is_24_hours": True, "has_english_support": True},
    ]

    # Mock Data for Tourist Attractions
    attractions = [
        {"name": "National Museum of Korea", "category": "tourist_spot", "latitude": 37.5240, "longitude": 126.9805, "address": "Yongsan-gu, Seoul", "operating_hours": "10:00 - 18:00", "is_24_hours": False, "has_english_support": True},
        {"name": "Seoul Sky / Lotte Tower", "category": "tourist_spot", "latitude": 37.5126, "longitude": 127.1025, "address": "Songpa-gu, Seoul", "operating_hours": "10:30 - 22:00", "is_24_hours": False, "has_english_support": True},
    ]

    # Mock Data for Weather Alerts
    alerts = [
        {"alert_type": "Heatwave", "severity": "High", "description": "Heatwave warning in Seoul. Avoid outdoor activities between 12 PM - 5 PM."},
    ]

    for t in toilets:
        db.add(models.Place(**t))
    for i in info_centers:
        db.add(models.Place(**i))
    for f in facilities:
        db.add(models.Place(**f))
    for a in attractions:
        db.add(models.Place(**a))
        
    for alert in alerts:
        db.add(models.WeatherAlert(**alert))

    db.commit()
    print("Mock data inserted successfully.")

if __name__ == "__main__":
    init_db()
