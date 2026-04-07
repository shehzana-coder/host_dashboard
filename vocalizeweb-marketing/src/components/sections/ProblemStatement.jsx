// src/components/sections/ProblemStatement.jsx
import { useRef, useState, useEffect, cloneElement } from 'react';
import { FileText, Zap, Globe } from 'lucide-react';
import secondPageImage from '../../assets/images/Secondpageimage.png';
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
        <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'translateY(0)' : 'translateY(24px)', transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
            {children}
        </div>
    );
};

const cards = [
    { stat: '763M', label: 'Adults worldwide struggle with text-heavy websites', source: 'UNESCO', icon: <FileText size={20} />, dark: true },
    { stat: '3×', label: 'Faster — speaking vs. typing on a mobile keyboard', source: 'Stanford', icon: <Zap size={20} />, dark: true },
    { stat: '1.3B', label: 'People globally live with disabilities affecting web', source: 'WHO', icon: <Globe size={20} />, dark: true },
];

export default function ProblemStatement() {
    const light = LOCKED_LIGHT;

    return (
        <section style={{ background: light.bg, color: light.text, padding: '120px 0', position: 'relative', overflow: 'hidden' }}>
            {/* Subtle texture */}
            <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: 'radial-gradient(circle, rgba(17,24,39,0.16) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
                opacity: 0.14,
                pointerEvents: 'none',
            }} />

            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
                <div className="zigzag-grid">
                    {/* Left: text */}
                    <div>
                        <Reveal>
                            <span
                                className="eyebrow"
                                style={{ background: 'rgb(206,206,206)', border: '1px solid rgba(0,0,0,0.2)', color: '#000000' }}
                            >
                                The Web Accessibility Challenge
                            </span>
                            <h2 className="section-title" style={{ margin: '0 0 18px', maxWidth: 560, color: light.text }}>
                                Billions of people are locked out of the web.
                            </h2>
                            <p className="section-sub" style={{ margin: 0, maxWidth: 560, color: light.muted }}>
                                Traditional chatbots and web forms weren't built for the real world. They require literacy, dexterity, and patience most users don't have.
                            </p>
                        </Reveal>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 16, marginTop: 28 }}>
                            {cards.map(({ stat, label, source, icon, dark }, i) => (
                                <Reveal key={stat} delay={0.08 + i * 0.07}>
                                    <div style={{
                                        gridColumn: i === 2 ? 'span 2' : undefined,
                                        padding: '22px 20px', borderRadius: 18,
                                        background: dark ? light.cardAlt : light.card,
                                        border: `1px solid ${light.border}`,
                                        boxShadow: '0 16px 46px rgba(0,0,0,0.08)',
                                        transition: 'transform 0.22s ease, border-color 0.15s', cursor: 'default',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = light.borderStrong; }}
                                        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = light.border; }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                                            <div style={{
                                                display: 'inline-flex', padding: 10, borderRadius: 14,
                                                background: light.cardAlt,
                                                border: `1px solid ${light.border}`,
                                                color: light.muted,
                                            }}>
                                                {cloneElement(icon, { color: light.text })}
                                            </div>
                                            <p style={{
                                                fontFamily: 'var(--font-display)',
                                                fontSize: 28, fontWeight: 800,
                                                color: light.text,
                                                letterSpacing: '-0.04em', lineHeight: 1, margin: 0,
                                            }}>{stat}</p>
                                        </div>
                                        <p style={{ fontSize: 14, color: light.muted, fontWeight: 500, lineHeight: 1.55, margin: '0 0 10px' }}>
                                            {label}
                                        </p>
                                        <p style={{ fontSize: 11, fontWeight: 700, color: light.subtle, textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>
                                            Source: {source}
                                        </p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>

                        <Reveal delay={0.35}>
                            <p style={{
                                marginTop: 22,
                                fontSize: 15, color: light.muted, lineHeight: 1.75,
                                fontStyle: 'italic', fontFamily: 'var(--font-display)',
                            }}>
                                "Traditional chatbots aren't enough. Users need natural, voice-based interaction that feels human."
                            </p>
                        </Reveal>
                    </div>

                    {/* Right: image */}
                    <Reveal delay={0.12}>
                        <div style={{
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '100%',
                            height: '100%',
                        }}>
                            <img
                                src={secondPageImage}
                                alt="Accessibility illustration"
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    display: 'block',
                                    borderRadius: 0,
                                    objectFit: 'contain',
                                    background: 'transparent',
                                    mixBlendMode: 'multiply',
                                }}
                            />
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
