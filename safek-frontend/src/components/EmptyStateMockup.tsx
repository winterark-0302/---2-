import React from 'react';
import { SearchX, SlidersHorizontal } from 'lucide-react';

/**
 * 💡 [Mockup] 검색 결과/필터 매칭 실패 시 보여질 Empty State 화면 컴포넌트
 * 경로: src/components/EmptyStateMockup.tsx
 */
export default function EmptyStateMockup({ onClearFilters }: { onClearFilters?: () => void }) {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        
        {/* 캐릭터/일러스트 플레이스홀더 */}
        <div style={styles.illustrationBox}>
          <SearchX size={80} color="var(--text-secondary)" />
        </div>
        
        {/* 에러 메시지 텍스트 */}
        <h2 style={styles.title}>No safe places found</h2>
        <p style={styles.subtitle}>
          We couldn't find any recommendations matching your selected filters. 
          Try adjusting your tags to see more places!
        </p>

        {/* 액션 버튼 */}
        <button className="btn" style={styles.primaryBtn} onClick={onClearFilters}>
          <SlidersHorizontal size={20} />
          Clear All Filters
        </button>

      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: 'var(--bg-color)', justifyContent: 'center', alignItems: 'center' },
  content: { padding: '40px 24px', maxWidth: 400, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: 'var(--card-bg)', borderRadius: 24, margin: 24, boxShadow: '0 8px 30px rgba(0,0,0,0.05)', border: '1px solid var(--border-color)' },
  illustrationBox: { width: 120, height: 120, backgroundColor: '#F2F2F7', borderRadius: 60, display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 12px 0' },
  subtitle: { fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 32px 0' },
  primaryBtn: { width: '100%', height: 56, fontSize: 16, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, borderRadius: 16 }
};
