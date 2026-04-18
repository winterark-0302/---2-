import React, { useState, useEffect, useRef } from 'react';

// 백엔드 API 응답 타입 정의
interface SafePlace {
  id: number;
  name_en: string;
  category: string;
  distance_m: number;
  latitude: number;
  longitude: number;
}

// Window 객체에 kakao 타입 추가 (TypeScript 에러 방지)
declare global {
  interface Window {
    kakao: any;
  }
}

const KAKAO_MAP_API_KEY = 'YOUR_KAKAO_JAVASCRIPT_API_KEY';

export default function MapScreen() {
  const [location, setLocation] = useState<{lat: number, lon: number} | null>(null);
  const [places, setPlaces] = useState<SafePlace[]>([]);
  const [loading, setLoading] = useState(true);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  // 1. 사용자 현재 위치 가져오기 (Web Geolocation API 기반)
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          setLocation({ lat, lon });
          fetchNearbyPlaces(lat, lon);
        },
        (error) => {
          console.error('Permission to access location was denied or failed:', error);
          setLoading(false);
        }
      );
    } else {
      console.error('Geolocation is not supported by your browser');
      setLoading(false);
    }
  }, []);

  // 2. FastAPI 백엔드에서 반경 1km 내 화장실 데이터 호출
  const fetchNearbyPlaces = async (lat: number, lon: number) => {
    try {
      const response = await fetch(`http://localhost:8000/api/v1/safe-places?lat=${lat}&lon=${lon}&radius_m=1000&category=RESTROOM`);
      const data = await response.json();
      setPlaces(data.results || data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching places:', error);
      setLoading(false);
    }
  };

  // 3. 카카오맵 스크립트 주입 및 렌더링 (Web 기반)
  useEffect(() => {
    if (!location || loading || !mapContainerRef.current) return;

    const script = document.createElement('script');
    // WebView 방식이 아닌 직접 스크립트 로드 방식 (React Web 환경 전용)
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_MAP_API_KEY}&autoload=false`;
    script.async = true;

    script.onload = () => {
      window.kakao.maps.load(() => {
        const { lat, lon } = location;
        
        const mapOption = { 
          center: new window.kakao.maps.LatLng(lat, lon), 
          level: 4 // 확대 레벨
        };
        const map = new window.kakao.maps.Map(mapContainerRef.current, mapOption);
        
        // 현재 내 위치 마커
        new window.kakao.maps.Marker({
          position: new window.kakao.maps.LatLng(lat, lon),
          map: map
        });

        // 백엔드에서 받은 안전 시설 마커 렌더링
        const imageSrc = 'https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/markerStar.png'; 
        const imageSize = new window.kakao.maps.Size(24, 35);
        const markerImage = new window.kakao.maps.MarkerImage(imageSrc, imageSize);

        places.forEach((place) => {
          new window.kakao.maps.Marker({
            map: map,
            position: new window.kakao.maps.LatLng(place.latitude, place.longitude),
            title: place.name_en,
            image: markerImage
          });
        });
      });
    };

    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [location, loading, places]);

  if (loading || !location) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column' }}>
        <p style={{ marginTop: 10 }}>Finding safe places...</p>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, width: '100%', height: '100vh' }}>
      <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }}></div>
    </div>
  );
}
