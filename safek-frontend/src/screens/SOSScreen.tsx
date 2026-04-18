import React, { useState, useEffect } from 'react';
import { Phone, AlertTriangle, ShieldAlert } from 'lucide-react';

interface Contact {
  name: string;
  number: string;
  is_multilingual: boolean;
}

interface Phrase {
  category: string;
  title_en: string;
  korean_text: string;
  pronunciation: string;
  action_link: string | null;
}

interface SOSResponse {
  emergency_contacts: Contact[];
  phrase_cards: Phrase[];
}

export default function SOSScreen() {
  const [data, setData] = useState<SOSResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSOSData();
  }, []);

  const fetchSOSData = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/v1/sos?lang=en');
      if (!response.ok) throw new Error("Failed to fetch SOS data");
      
      const result = await response.json();
      setData(result);
    } catch (err) {
      console.error(err);
      setError("Cannot load emergency data right now. If it is an emergency, DIAL 112 or 119 immediately!");
    } finally {
      setLoading(false);
    }
  };

  const dialNumber = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.messageBox}>
          <p style={{ color: 'var(--color-warning)', fontWeight: 700 }}>Loading Emergency Protocols...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div style={styles.container}>
        <div style={styles.messageBox}>
          <AlertTriangle color="var(--color-warning)" size={48} style={{marginBottom: 16}} />
          <h2 style={{color: 'var(--color-warning)', marginBottom: 8}}>CONNECTION ERROR</h2>
          <p style={{fontWeight: 600, fontSize: 18}}>{error}</p>
          <div style={{marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12}}>
            <button className="btn btn-sos" onClick={() => dialNumber("112")} style={{width: '100%', height: 60, fontSize: 24}}>
              <Phone size={24} /> CALL POLICE (112)
            </button>
            <button className="btn btn-sos" onClick={() => dialNumber("119")} style={{width: '100%', height: 60, fontSize: 24}}>
              <Phone size={24} /> CALL MED/FIRE (119)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* 1. 하드코딩 긴급 상황 헤더 (WCAG AA High-Contrast Alert) */}
      <div style={styles.header}>
        <ShieldAlert size={40} color="#FFFFFF" style={{marginBottom: 8}} />
        <h1 style={{margin: 0, fontSize: 32, fontWeight: 800}}>SOS / HELP</h1>
        <p style={{margin: 0, opacity: 0.9, marginTop: 4}}>Emergency Guidelines & Useful Phrases</p>
      </div>

      <div style={styles.content}>
        {/* 2. 전화번호 (Emergency Contacts) */}
        <h2 style={styles.sectionTitle}>Direct Contacts</h2>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32}}>
          {data.emergency_contacts.map((contact, idx) => (
            <div key={idx} style={styles.card} onClick={() => dialNumber(contact.number)}>
              <div style={styles.cardLeft}>
                <div style={styles.iconCircle}>
                  <Phone size={24} color="#FFFFFF" />
                </div>
                <div>
                  <h3 style={{fontSize: 18, fontWeight: 700, margin: 0}}>{contact.name}</h3>
                  <p style={{fontSize: 14, color: 'var(--text-secondary)', margin: 0}}>
                    {contact.is_multilingual ? '✅ Multilingual Support' : 'Korean Only'}
                  </p>
                </div>
              </div>
              <div style={styles.cardNumber}>
                {contact.number}
              </div>
            </div>
          ))}
        </div>

        {/* 3. 한국어 회화 카드 (Korean Phrase Cards) */}
        <h2 style={styles.sectionTitle}>Survival Phrases (Show to locals)</h2>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 60}}>
          {data.phrase_cards.map((phrase, idx) => (
            <div key={idx} style={styles.phraseCard}>
              <div style={{backgroundColor: '#E5E5EA', padding: '4px 8px', borderRadius: 6, display: 'inline-block', marginBottom: 8}}>
                <span style={{fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)'}}>{phrase.category}</span>
              </div>
              <h3 style={{fontSize: 16, fontWeight: 600, margin: '0 0 12px 0'}}>{phrase.title_en}</h3>
              
              <div style={styles.koreanBox}>
                <h1 style={{fontSize: 32, margin: 0, color: 'var(--primary-color)', letterSpacing: '-1px'}}>{phrase.korean_text}</h1>
                <p style={{fontSize: 16, margin: '4px 0 0 0', fontWeight: 600, color: 'var(--text-secondary)'}}>{phrase.pronunciation}</p>
              </div>

              {phrase.action_link && (
                <button 
                  className="btn" 
                  style={{width: '100%', marginTop: 12}} 
                  onClick={() => { if (phrase.action_link) window.open(phrase.action_link, "_blank"); }}
                >
                  Report / More Info
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-color)', paddingBottom: '90px' },
  header: { backgroundColor: 'var(--color-warning)', color: '#FFFFFF', padding: '40px 24px 30px 24px', borderBottomLeftRadius: 24, borderBottomRightRadius: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' },
  content: { padding: '24px 16px', flex: 1 },
  sectionTitle: { fontSize: 22, fontWeight: 800, margin: '0 0 16px 0', color: 'var(--text-primary)' },
  card: { display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--card-bg)', borderRadius: 16, padding: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', cursor: 'pointer', border: '1px solid var(--border-color)' },
  cardLeft: { display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 16 },
  iconCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'var(--color-warning)', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  cardNumber: { fontSize: 28, fontWeight: 800, color: 'var(--color-warning)' },
  phraseCard: { backgroundColor: 'var(--card-bg)', borderRadius: 16, padding: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid var(--border-color)' },
  koreanBox: { backgroundColor: '#F2F2F7', padding: '16px', borderRadius: 12, textAlign: 'center', border: '2px solid transparent' } // High contrast for Korean text
};
