// src/components/sections/SocialProof.jsx
import { useRef, useState, useEffect } from 'react';
import { LOCKED_LIGHT } from '../../styles/themes';

const Reveal = ({ children, delay = 0 }) => {
    const ref = useRef(null);
    const [vis, setVis] = useState(false);
    useEffect(() => {
        const el = ref.current;
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.1 });
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return (
        <div ref={ref} style={{
            opacity: vis ? 1 : 0, transform: vis ? 'translateY(0)' : 'translateY(24px)',
            transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
        }}>
            {children}
        </div>
    );
};

const logos = ['Namal University', 'City Hospital', 'TechCorp', 'Govt. Services', 'PIDE', 'EduTech PK', 'MedHub', 'CivicOS'];

const stats = [
    { value: '10,000+', label: 'Voice Queries Daily', sub: 'Across all deployed instances' },
    { value: '94%', label: 'Response Accuracy', sub: 'RAG-grounded from your content' },
    { value: '6.2s', label: 'Avg Response Time', sub: 'End-to-end, voice to voice' },
];

export default function SocialProof() {
    const light = LOCKED_LIGHT;



    return (
        <section style={{ background: light.bg, color: light.text, padding: '64px 0' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
                <Reveal>
                    <p style={{
                        textAlign: 'center', fontSize: 11.5, fontWeight: 700, color: light.muted,
                        textTransform: 'uppercase', letterSpacing: '0.12em', margin: '0 0 40px',
                    }}>
                        Trusted by leading institutions
                    </p>
                </Reveal>

                {/* Marquee logo strip */}
                <Reveal delay={0.1}>
                    <div style={{ overflow: 'hidden', marginBottom: 56, maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)' }}>
                        <div className="marquee-track" style={{ display: 'flex', gap: 56, alignItems: 'center' }}>
                            {[...logos, ...logos].map((name, i) => (
                                <span key={i} style={{
                                    fontSize: 15, fontWeight: 700,
                                    color: light.muted, whiteSpace: 'nowrap',
                                    fontFamily: 'var(--font-display)',
                                    letterSpacing: '-0.02em',
                                    flexShrink: 0,
                                }}>
                                    {name}
                                </span>
                            ))}
                        </div>
                    </div>
                </Reveal>

                {/* Stats */}
                <Reveal delay={0.15}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
                        {stats.map(({ value, label, sub }) => (
                            <div key={label} style={{
                                textAlign: 'center', 
                                padding: '36px 32px',
                                background: 'rgb(206,206,206)',
                                borderRadius: 18,
                                boxShadow: '0 16px 46px rgba(0,0,0,0.08)',
                                border: `1px solid ${light.border}`,
                                transition: 'transform 0.22s ease, border-color 0.15s',
                                cursor: 'default',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = light.borderStrong; }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = light.border; }}
                            >
                                <p style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 'clamp(28px, 4vw, 42px)',
                                    fontWeight: 800, 
                                    color: light.text,
                                    letterSpacing: '-0.04em', margin: '0 0 12px', lineHeight: 1,
                                }}>
                                    {value}
                                </p>
                                <p style={{ fontSize: 14, color: light.muted, fontWeight: 500, lineHeight: 1.55, margin: '0 0 8px' }}>{label}</p>
                                <p style={{ fontSize: 11, fontWeight: 700, color: light.subtle, textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>{sub}</p>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

