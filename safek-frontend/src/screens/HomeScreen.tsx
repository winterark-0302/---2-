import React, { useState, useEffect } from 'react';

// API 응답 타입 정의
interface WeatherInfo {
  status: 'CLEAR' | 'HEATWAVE' | 'MONSOON';
  temp: number;
  message_en: string;
}

interface Course {
  id: number;
  name_en: string;
  category: string;
  total_score: number;
  distance_m: number;
  image_url: string;
  safety_facilities_nearby: number;
}

const TASTE_TAGS = ['K-Pop', 'K-Food', 'NightView', 'Shopping', 'History'];

export default function HomeScreen() {
  const [weather, setWeather] = useState<WeatherInfo | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useEffect(() => {
    fetchRecommendations(selectedTags);
  }, [selectedTags]);

  const fetchRecommendations = async (tags: string[]) => {
    setLoading(true);
    setError(null);
    try {
      // 1. Tags URL 파라미터 구성
      const tagsParam = tags.map(t => `tags=${encodeURIComponent(t)}`).join('&');
      const url = `http://localhost:8000/api/v1/recommendations/courses?lat=37.5665&lon=126.9780${tagsParam ? '&'+tagsParam : ''}`;
      
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch from backend');
      
      const data = await response.json();
      
      setWeather(data.current_weather || { status: 'CLEAR', temp: 25, message_en: 'Clear weather. Have a safe trip!' });
      setCourses(data.recommended_courses || []);
    } catch (err: any) {
      console.error(err);
      setError('Unable to load AI recommendations. Please check your network or try again later.');
    } finally {
      setLoading(false);
    }
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // 날씨 상태에 따른 헤더 배경색 동적 변경 함수
  const getWeatherStyle = (status: string): React.CSSProperties => {
    if (status === 'HEATWAVE') return { backgroundColor: 'var(--color-warning)' };
    if (status === 'MONSOON') return { backgroundColor: 'var(--color-monsoon)' };
    return { backgroundColor: 'var(--primary-color)' };
  };

  return (
    <div style={styles.container}>
      {/* 1. 동적 날씨 헤더 (Dynamic Weather Header) */}
      <div style={{ ...styles.weatherHeader, ...getWeatherStyle(weather?.status || 'CLEAR') }}>
        <h1 style={styles.weatherTemp}>{weather?.temp ?? '--'}°C</h1>
        <p style={styles.weatherMessage}>{weather?.message_en ?? 'Loading weather...'}</p>
      </div>

      {/* 2. 취향 태그 필터 (Taste Tag Filter) */}
      <div style={styles.tagContainer}>
        {TASTE_TAGS.map(tag => {
          const isSelected = selectedTags.includes(tag);
          return (
            <button 
              key={tag}
              onClick={() => toggleTag(tag)}
              style={{
                ...styles.tagButton,
                backgroundColor: isSelected ? 'var(--primary-color)' : '#E5E5EA',
                color: isSelected ? '#FFFFFF' : 'var(--text-secondary)'
              }}
            >
              {tag}
            </button>
          )
        })}
      </div>

      {/* 3. 추천 코스 리스트 (Course List) */}
      <div style={styles.listContainer}>
        <h2 style={styles.sectionTitle}>Safe Recommendations</h2>
        
        {loading ? (
          <div style={styles.messageBox}>
            <p style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>AI Calculating best routes...</p>
          </div>
        ) : error ? (
          <div style={styles.messageBox}>
            <p style={{ color: 'var(--color-warning)' }}>{error}</p>
            <button className="btn" onClick={() => fetchRecommendations(selectedTags)} style={{marginTop: 12}}>Retry</button>
          </div>
        ) : courses.length === 0 ? (
          <div style={styles.messageBox}>
            <p style={{ color: 'var(--text-secondary)' }}>No courses found. Try changing your tags!</p>
          </div>
        ) : (
          <div style={{ paddingBottom: '20px' }}>
            {courses.map((item) => (
              <div key={item.id} style={styles.card} onClick={() => console.log('Card click', item.id)}>
                <div style={styles.imagePlaceholder}>
                  <span style={styles.imageText}>POI Image</span>
                </div>
                <div style={styles.cardContent}>
                  <h3 style={styles.cardTitle}>{item.name_en}</h3>
                  <p style={styles.cardSub}>{(item.distance_m / 1000).toFixed(1)} km away</p>
                  <div style={styles.badgeContainer}>
                    <div style={styles.badge}>
                      <span style={styles.badgeText}>Safe POIs: {item.safety_facilities_nearby}</span>
                    </div>
                    <div style={{ ...styles.badge, backgroundColor: '#34C759' }}>
                      <span style={styles.badgeText}>Score: {Math.round(item.total_score)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// React Web용 스타일 객체
const styles: Record<string, React.CSSProperties> = {
  container: { display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingBottom: '80px' },
  weatherHeader: { padding: '24px', paddingTop: '40px', paddingBottom: '40px', borderBottomLeftRadius: '24px', borderBottomRightRadius: '24px', color: '#FFFFFF', transition: 'background-color 0.3s' },
  weatherTemp: { fontSize: '48px', fontWeight: 800, margin: '0 0 8px 0', letterSpacing: '-1px' },
  weatherMessage: { fontSize: '16px', lineHeight: '24px', margin: 0, opacity: 0.9 },
  tagContainer: { display: 'flex', gap: '8px', overflowX: 'auto', padding: '16px', msOverflowStyle: 'none', scrollbarWidth: 'none' },
  tagButton: { minHeight: '44px', padding: '0 16px', borderRadius: '22px', border: 'none', fontWeight: 600, fontSize: '14px', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s' },
  listContainer: { padding: '0 16px', flex: 1 },
  sectionTitle: { fontSize: '20px', fontWeight: 700, margin: '8px 0 16px 0' },
  card: { display: 'flex', flexDirection: 'row', backgroundColor: 'var(--card-bg)', borderRadius: '12px', marginBottom: '16px', padding: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', cursor: 'pointer', border: '1px solid var(--border-color)' },
  imagePlaceholder: { minWidth: '80px', height: '80px', backgroundColor: '#E5E5EA', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  imageText: { color: 'var(--text-secondary)', fontSize: '12px', fontWeight: 500 },
  cardContent: { flex: 1, marginLeft: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  cardTitle: { fontSize: '16px', fontWeight: 700, margin: '0 0 4px 0' },
  cardSub: { fontSize: '14px', color: 'var(--text-secondary)', margin: '0 0 8px 0' },
  badgeContainer: { display: 'flex', flexDirection: 'row', gap: '6px' },
  badge: { backgroundColor: 'var(--primary-color)', padding: '4px 8px', borderRadius: '6px' },
  badgeText: { color: '#FFFFFF', fontSize: '11px', fontWeight: 600 },
  messageBox: { textAlign: 'center', padding: '40px 20px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px dashed var(--border-color)' }
};
