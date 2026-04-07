// src/components/ui/FloatingCTA.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mic, X } from 'lucide-react';
import { C } from '../../styles/tokens';

export default function FloatingCTA() {
    const [visible, setVisible] = useState(false);
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            if (window.scrollY > 500 && !dismissed) setVisible(true);
            else if (window.scrollY <= 500) setVisible(false);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [dismissed]);

    const handleDismiss = (e) => {
        e.preventDefault();
        setDismissed(true);
        setVisible(false);
    };

    return (
        <div style={{
            position: 'fixed', bottom: 28, right: 24, zIndex: 80,
            transform: visible ? 'translateY(0)' : 'translateY(120px)',
            opacity: visible ? 1 : 0,
            transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
        }}>
            <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: C.white,
                borderRadius: 16,
                padding: '12px 18px 12px 14px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)',
                border: `1px solid ${C.border}`,
            }}>
                <div style={{ position: 'relative', flexShrink: 0 }}>
                    <div style={{
                        position: 'absolute', inset: -6, borderRadius: '50%',
                        border: '1.5px solid rgba(206,206,206,0.18)',
                        animation: 'ripple 1.8s ease-out infinite',
                    }} />
                    <div style={{
                        width: 36, height: 36, borderRadius: '50%',
                        background: C.surfaceAlt,
                        border: `1px solid ${C.border}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        <Mic size={16} color={C.black} strokeWidth={2.5} />
                    </div>
                </div>

                <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: C.textPrimary, margin: 0, letterSpacing: '-0.01em' }}>
                        Try VocalizeWeb free
                    </p>
                    <p style={{ fontSize: 11.5, color: C.textSecond, margin: 0 }}>
                        14 days - No credit card
                    </p>
                </div>

                <Link to="/signup" style={{
                    fontSize: 12.5, fontWeight: 700,
                    padding: '7px 14px',
                    background: C.black, color: C.white,
                    border: `1px solid ${C.black}`,
                    borderRadius: 9, textDecoration: 'none',
                    flexShrink: 0, letterSpacing: '-0.01em',
                    transition: 'background 0.14s',
                }}
                    onMouseEnter={e => e.currentTarget.style.background = C.grey700}
                    onMouseLeave={e => e.currentTarget.style.background = C.black}
                >
                    Start free
                </Link>

                <button onClick={handleDismiss} style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: C.grey700, padding: 2,
                    display: 'flex', alignItems: 'center',
                    flexShrink: 0,
                    transition: 'color 0.14s',
                    marginLeft: 2,
                }}
                    onMouseEnter={e => e.currentTarget.style.color = C.black}
                    onMouseLeave={e => e.currentTarget.style.color = C.grey700}
                    aria-label="Dismiss"
                >
                    <X size={14} />
                </button>
            </div>
            <style>{`@keyframes ripple { 0% { transform: scale(1); opacity: 0.7; } 100% { transform: scale(1.9); opacity: 0; } }`}</style>
        </div>
    );
}

