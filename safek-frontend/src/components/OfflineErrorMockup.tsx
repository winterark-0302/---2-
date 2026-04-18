import React from 'react';
import { Phone, WifiOff, AlertTriangle } from 'lucide-react';

/**
 * 🚨 [Mockup] 오프라인 무선망 단절 시 보여질 예외 화면 컴포넌트
 * 경로: src/components/OfflineErrorMockup.tsx
 */
export default function OfflineErrorMockup({ onRetry }: { onRetry?: () => void }) {
  const dialPhone = (num: string) => {
    window.location.href = `tel:${num}`;
  };

  return (
    <div style={styles.container}>
      {/* 1. 경고 헤더 영역 (Heatwave Red 활용) */}
      <div style={styles.alertHeader}>
        <WifiOff size={48} color="#FFFFFF" style={{ marginBottom: 12 }} />
        <h1 style={styles.title}>No Internet Connection</h1>
        <p style={styles.subtitle}>
          Network is unstable due to current weather conditions.<br/>
          Offline SOS mode is activated.
        </p>
      </div>

      {/* 2. 오프라인 비상 연락 수단 (최대 크기 버튼) */}
      <div style={styles.content}>
        <div style={styles.warningBox}>
          <AlertTriangle color="var(--color-warning)" size={24} style={{ marginRight: 8 }} />
          <span style={styles.warningText}>If you are in immediate danger, dial now!</span>
        </div>

        <button 
          className="btn btn-sos" 
          onClick={() => dialPhone("112")} 
          style={{ ...styles.actionBtn, backgroundColor: 'var(--color-monsoon)' }}
        >
          <Phone size={28} />
          <span>Call Police (112)</span>
        </button>
        
        <button 
          className="btn btn-sos" 
          onClick={() => dialPhone("119")} 
          style={styles.actionBtn}
        >
          <Phone size={28} />
          <span>Call Ambulance (119)</span>
        </button>

        {onRetry && (
          <button 
            className="btn" 
            onClick={onRetry} 
            style={styles.retryBtn}
          >
            Retry Connection
          </button>
        )}
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: 'var(--bg-color)', margin: 0 },
  alertHeader: { backgroundColor: 'var(--color-warning)', padding: '60px 24px 40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', color: '#FFFFFF', borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  title: { fontSize: 28, fontWeight: 800, margin: '0 0 8px 0', letterSpacing: '-0.5px' },
  subtitle: { fontSize: 16, margin: 0, opacity: 0.9, lineHeight: 1.5 },
  content: { padding: '32px 24px', flex: 1, display: 'flex', flexDirection: 'column', gap: 16 },
  warningBox: { display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFEBEA', padding: '12px', borderRadius: 12, marginBottom: 8, border: '1px solid var(--color-warning)' },
  warningText: { color: 'var(--color-warning)', fontWeight: 700, fontSize: 14 },
  actionBtn: { width: '100%', height: 72, fontSize: 20, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, borderRadius: 16, boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
  retryBtn: { width: '100%', height: 56, marginTop: 24, backgroundColor: 'transparent', color: 'var(--text-secondary)', border: '2px solid var(--border-color)' }
};
