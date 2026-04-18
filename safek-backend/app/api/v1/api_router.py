from fastapi import APIRouter
from app.api.v1.endpoints import courses, places, sos

api_router = APIRouter()
api_router.include_router(courses.router, prefix="/recommendations/courses", tags=["Recommendations"])
api_router.include_router(places.router, tags=["Safe Places"])
api_router.include_router(sos.router, prefix="/sos/guides", tags=["SOS Guides"])
