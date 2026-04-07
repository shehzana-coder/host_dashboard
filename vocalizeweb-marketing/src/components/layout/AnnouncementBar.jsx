// src/components/layout/AnnouncementBar.jsx
import { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { C } from '../../styles/tokens';

export default function AnnouncementBar() {
    const [visible, setVisible] = useState(true);
    if (!visible) return null;

    return (
        <div style={{
            background: C.white,
            borderBottom: `1px solid ${C.border}`,
            padding: '10px 0',
            position: 'relative',
            zIndex: 100,
            overflow: 'hidden',
        }}>
            <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: 10, padding: '0 24px',
            }}>
                <Sparkles size={13} color={C.black} />
                <p style={{
                    fontSize: 13, color: C.textPrimary,
                    fontFamily: 'var(--font-body)', margin: 0, fontWeight: 450,
                    letterSpacing: '-0.005em',
                }}>
                    <strong style={{ color: C.black, fontWeight: 600 }}>Analytics Dashboard 2.0</strong>
                    {' '}is now live - Track every voice query in real time.{' '}
                    <Link to="/features" style={{
                        color: C.black, fontWeight: 600, textDecoration: 'none',
                        borderBottom: `1px solid ${C.black}`,
                    }}>
                        Explore what is new
                    </Link>
                </p>
                <button
                    onClick={() => setVisible(false)}
                    aria-label="Close announcement"
                    style={{
                        position: 'absolute', right: 16,
                        background: 'none', border: 'none', cursor: 'pointer',
                        padding: 4, borderRadius: 6, color: C.grey700,
                        display: 'flex', alignItems: 'center',
                        transition: 'color 0.15s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = C.black}
                    onMouseLeave={e => e.currentTarget.style.color = C.grey700}
                >
                    <X size={15} />
                </button>
            </div>
        </div>
    );
}

