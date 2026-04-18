-- 공간 데이터 확장을 위한 PostGIS 활성화
CREATE EXTENSION IF NOT EXISTS postgis;

-- 1. 장소 기본 테이블 (Places) : 화장실, 관광지, 약국 등 모든 POI 통합 관리
CREATE TABLE places (
    id SERIAL PRIMARY KEY,
    category VARCHAR(50) NOT NULL,    -- 예: 'RESTROOM', 'TOURIST_SPOT', 'PHARMACY'
    name_ko VARCHAR(255) NOT NULL,    -- 한국어 기본 명칭
    location GEOMETRY(Point, 4326),   -- 위경도 좌표 (PostGIS 공간 타입)
    
    -- 운영시간 파싱 데이터 (필터링 핵심)
    is_open_24_7 BOOLEAN DEFAULT FALSE,
    open_time TIME,                   -- 예: '09:00:00'
    close_time TIME,                  -- 예: '18:00:00'
    closed_days VARCHAR(100),         -- 예: 'MONDAY, PUBLIC_HOLIDAY'
    
    source_api VARCHAR(100),          -- 출처 (예: '행안부_공중화장실', 'TourAPI')
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 공간 검색 성능을 위한 인덱스 생성 (GIST)
CREATE INDEX idx_places_location ON places USING GIST (location);

-- 2. 다국어 지원 테이블 (Translations) : 언어별 이름과 설명 분리
CREATE TABLE translations (
    id SERIAL PRIMARY KEY,
    place_id INT REFERENCES places(id) ON DELETE CASCADE,
    lang_code VARCHAR(10) NOT NULL,   -- 'en', 'ja', 'zh-CN', 'zh-TW'
    name VARCHAR(255) NOT NULL,       -- 번역된 명칭
    address VARCHAR(255),             -- 번역된 주소
    description TEXT,                 -- 번역된 설명 (오디오 가이드 스크립트 등)
    UNIQUE (place_id, lang_code)
);

-- 3. 편의시설 상세 정보 테이블 (Place_Amenities) : 관광지/안내소 내 세부 시설
CREATE TABLE place_amenities (
    place_id INT REFERENCES places(id) ON DELETE CASCADE,
    has_locker BOOLEAN DEFAULT FALSE,       -- 물품보관함 여부
    has_wheelchair BOOLEAN DEFAULT FALSE,   -- 휠체어 접근성 (열린관광지 데이터)
    foreigner_support BOOLEAN DEFAULT FALSE -- 외국어 응대 가능 여부 (관광안내소 데이터)
);
