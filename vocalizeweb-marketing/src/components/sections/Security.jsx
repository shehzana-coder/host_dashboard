// src/components/sections/Security.jsx
import { useRef, useState, useEffect, cloneElement } from 'react';
import { Shield, Lock, Eye, Server, CheckCircle } from 'lucide-react';
import { SK } from '../../styles/tokens';

const Reveal = ({ children, delay = 0 }) => {
    const ref = useRef(null);
    const [vis, setVis] = useState(false);
    useEffect(() => {
        const el = ref.current;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
            { threshold: 0.1 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return (
        <div ref={ref} style={{
            opacity: vis ? 1 : 0,
            transform: vis ? 'translateY(0)' : 'translateY(24px)',
            transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
        }}>
            {children}
        </div>
    );
};

const items = [
    { icon: <Lock size={20} />, title: 'End-to-End Encryption', desc: 'All data in transit and at rest is encrypted using TLS 1.3 and AES-256 encryption.' },
    { icon: <Eye size={20} />, title: 'GDPR Aware', desc: 'Data handling follows GDPR guidelines. No user data is stored beyond session scope.' },
    { icon: <Server size={20} />, title: 'Azure Hosted', desc: 'Deployed on Microsoft Azure with 99.9% uptime SLA and auto-scaling infrastructure.' },
    { icon: <Shield size={20} />, title: 'Private Knowledge', desc: 'Each client has its own isolated vector database. Data is never shared across instances.' },
];

// Icon colors — preserved as distinct per security feature
const iconColors = ['#2563eb', '#7c3aed', '#059669', '#db2777'];

export default function Security() {
    return (
        <section style={{
            background: `linear-gradient(180deg, ${SK.sky50} 0%, #ffffff 50%, ${SK.sky50} 100%)`,
            padding: '96px 24px',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Glow */}
            <div style={{
                position: 'absolute', top: -140, left: '50%', transform: 'translateX(-50%)',
                width: 700, height: 480, borderRadius: '50%',
                background: `radial-gradient(ellipse, ${SK.glowAccent} 0%, transparent 68%)`,
                pointerEvents: 'none',
            }} />

            <div style={{ maxWidth: 1080, margin: '0 auto', position: 'relative', zIndex: 1 }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: 56 }}>
                    <Reveal>
                        <h2 style={{
                            fontFamily: 'Roboto, sans-serif',
                            fontSize: 'clamp(26px, 3.5vw, 38px)', fontWeight: 700,
                            color: SK.textDark, margin: '0 0 12px', lineHeight: 1.2, letterSpacing: '-0.025em',
                        }}>Enterprise grade security.</h2>
                        <p style={{ fontSize: 15, color: SK.textDarkMut, maxWidth: 440, margin: '0 auto', lineHeight: 1.7, fontFamily: 'Roboto, sans-serif' }}>
                            Your data is encrypted, isolated, and stored securely on Microsoft Azure.
                        </p>
                    </Reveal>
                </div>

                {/* Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 18 }}>
                    {items.map(({ icon, title, desc }, i) => (
                        <Reveal key={title} delay={i * 0.07}>
                            <div style={{
                                padding: '30px 26px',
                                borderRadius: 18,
                                background: SK.white,
                                border: `1px solid rgba(14,165,233,0.1)`,
                                boxShadow: `0 2px 12px rgba(14,165,233,0.05)`,
                                display: 'flex', gap: 18,
                                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
                                cursor: 'default',
                            }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-3px)';
                                    e.currentTarget.style.boxShadow = `0 12px 36px rgba(14,165,233,0.12)`;
                                    e.currentTarget.style.borderColor = `rgba(14,165,233,0.3)`;
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = `0 2px 12px rgba(14,165,233,0.05)`;
                                    e.currentTarget.style.borderColor = `rgba(14,165,233,0.1)`;
                                }}
                            >
                                <div style={{
                                    padding: 12, borderRadius: 14,
                                    background: `${iconColors[i]}12`,
                                    border: `1px solid ${iconColors[i]}30`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    flexShrink: 0, height: 'fit-content',
                                }}>
                                    {cloneElement(icon, { color: iconColors[i] })}
                                </div>
                                <div>
                                    <h3 style={{
                                        fontFamily: 'Roboto, sans-serif', fontSize: 16, fontWeight: 700,
                                        color: SK.textDark, margin: '0 0 8px', letterSpacing: '-0.02em',
                                    }}>{title}</h3>
                                    <p style={{ fontSize: 14, color: SK.textDarkMut, margin: 0, lineHeight: 1.68, fontFamily: 'Roboto, sans-serif' }}>{desc}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                {/* Trust strip */}
                <Reveal delay={0.3}>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginTop: 48, flexWrap: 'wrap' }}>
                        {['SSL Encrypted', '99.9% Uptime SLA', 'Isolated Databases', 'GDPR Compliant'].map(t => (
                            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: SK.textDarkMut, fontFamily: 'Roboto, sans-serif' }}>
                                <CheckCircle size={14} color={SK.sky500} />
                                {t}
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}


