from sqlalchemy import Boolean, Column, Integer, String, Float, DateTime
import datetime

from app.db.database import Base

class Place(Base):
    __tablename__ = "places"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    category = Column(String) 
    latitude = Column(Float)
    longitude = Column(Float)
    address = Column(String)
    operating_hours = Column(String, nullable=True)
    is_24_hours = Column(Boolean, default=False)
    has_english_support = Column(Boolean, default=False)

class WeatherAlert(Base):
    __tablename__ = "weather_alerts"

    id = Column(Integer, primary_key=True, index=True)
    alert_type = Column(String)
    severity = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    description = Column(String, nullable=True)
