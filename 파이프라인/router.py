from fastapi import APIRouter, Query, HTTPException
from pydantic import BaseModel
# asyncpg 등 비동기 DB 드라이버 사용 가정
# from db import database 

router = APIRouter(prefix="/api/v1/safe-places", tags=["Safe Places"])

class PlaceResponse(BaseModel):
    id: int
    name: str
    is_open_24_7: bool
    distance_meters: float
    latitude: float
    longitude: float

@router.get("/restrooms", response_model=list[PlaceResponse])
async def get_nearby_restrooms(
    lat: float = Query(..., description="사용자 현재 위도 (예: 37.5665)"),
    lon: float = Query(..., description="사용자 현재 경도 (예: 126.9780)"),
    radius_m: int = Query(1000, description="검색 반경 (미터 단위, 기본 1km)")
):
    """
    사용자 위치 반경 내의 공중화장실을 거리순으로 조회합니다.
    """
    
    # PostGIS를 활용한 반경 검색 및 거리 계산 SQL (파라미터 바인딩 방식)
    # location 컬럼은 GEOMETRY(Point, 4326) 타입으로 가정
    query = """
        SELECT 
            id, 
            name_ko as name, 
            is_open_24_7,
            ST_Y(location::geometry) as latitude,
            ST_X(location::geometry) as longitude,
            -- 실제 거리(미터) 계산
            ST_DistanceSphere(location::geometry, ST_MakePoint(:lon, :lat)) as distance_meters
        FROM places
        WHERE category = 'RESTROOM'
          -- ST_DWithin: 인덱스를 태워 지정된 반경(미터) 내의 데이터만 빠르게 필터링
          AND ST_DWithin(location::geography, ST_MakePoint(:lon, :lat)::geography, :radius_m)
        ORDER BY distance_meters ASC
        LIMIT 50;
    """
    
    try:
        # 실제 환경에서는 database.fetch_all(query=query, values={"lat": lat, "lon": lon, "radius_m": radius_m}) 와 같이 실행
        # results = await database.fetch_all(query=query, values={"lat": lat, "lon": lon, "radius_m": radius_m})
        
        # 임시 목업 데이터 반환 (DB 연동 전 테스트용)
        mock_results = [
             {"id": 1, "name": "서울시청 공중화장실", "is_open_24_7": True, "distance_meters": 150.5, "latitude": 37.5667, "longitude": 126.9782}
        ]
        return mock_results
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database query failed: {str(e)}")
