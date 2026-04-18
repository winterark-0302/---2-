import asyncio
import httpx
import os
from datetime import datetime

# 공공데이터포털 API 키 설정 (환경 변수 우선, 기본값으로 'YOUR_DECODED_API_KEY' 사용)
API_KEY = os.getenv("PUBLIC_DATA_API_KEY", "YOUR_DECODED_API_KEY")

async def fetch_public_restrooms(client: httpx.AsyncClient, page_no: int = 1):
    """행정안전부 공중화장실 API 비동기 호출"""
    url = "http://api.data.go.kr/openapi/tn_pubr_public_toilet_api"
    params = {
        "serviceKey": API_KEY,
        "type": "json",
        "numOfRows": "100",
        "pageNo": str(page_no)
    }
    
    try:
        response = await client.get(url, params=params, timeout=10.0)
        response.raise_for_status()
        return response.json()
    except httpx.RequestError as exc:
        print(f"화장실 데이터 요청 오류: {exc}")
        return None

async def fetch_weather_forecast(client: httpx.AsyncClient, nx: int, ny: int):
    """기상청 단기예보 API (현재 날씨/특보 확인용)"""
    url = "http://apis.data.go.kr/1360000/VilageFcstInfoService_2.0/getVilageFcst"
    # 날짜, 시간 포맷팅 로직 생략 (기상청 API 규칙에 맞게 세팅 필요)
    params = {
        "serviceKey": API_KEY,
        "dataType": "JSON",
        "nx": nx,
        "ny": ny,
        # "base_date", "base_time" 등 필수 파라미터 추가
    }
    
    try:
        response = await client.get(url, params=params, timeout=5.0)
        return response.json()
    except Exception as e:
         print(f"기상청 데이터 오류: {e}")
         return None

async def data_ingestion_pipeline():
    """여러 API를 동시에 호출하여 수집하는 메인 파이프라인"""
    print(f"[{datetime.now()}] 파이프라인 실행 시작...")
    
    # 세션을 열고 병렬 처리 (FastAPI의 의존성 주입으로 처리하기 좋습니다)
    async with httpx.AsyncClient() as client:
        # 1. 화장실 1페이지와 서울(nx=60, ny=127) 날씨를 동시에 호출 (예시)
        task1 = fetch_public_restrooms(client, page_no=1)
        task2 = fetch_weather_forecast(client, nx=60, ny=127)
        
        # gather를 통해 병렬로 대기 후 결과 수합
        restroom_data, weather_data = await asyncio.gather(task1, task2)
        
        # TODO: 수집된 데이터를 위에서 설계한 PostgreSQL 테이블 구조(Model)에 맞게 정제(ETL) 후 DB Insert
        if restroom_data:
             print(f"화장실 데이터 수집 완료: {len(restroom_data.get('response', {}).get('body', {}).get('items', []))}건")
        
        if weather_data:
             print("날씨 데이터 수집 완료")

# 파이프라인 단독 실행 시
if __name__ == "__main__":
    asyncio.run(data_ingestion_pipeline())
