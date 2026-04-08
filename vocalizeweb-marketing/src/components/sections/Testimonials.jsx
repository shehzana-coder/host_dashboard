// src/components/sections/Testimonials.jsx
import { useRef, useState, useEffect } from 'react';
import { Quote } from 'lucide-react';
import { C } from '../../styles/tokens';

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

const testimonials = [
    {
        quote: "VocalizeWeb reduced our admissions support tickets by 40%. Students love the voice feature — it's faster than searching through pages.",
        name: 'Dr. Ahmed Khan', role: 'Director of Admissions, Namal University', initials: 'AK',
        color: '#14213d',
    },
    {
        quote: "Setup took literally 5 minutes. The analytics help us understand what information students actually need most.",
        name: 'Sarah Williams', role: 'IT Manager, TechCorp', initials: 'SW',
        color: '#14213d',
    },
    {
        quote: "Our elderly visitors particularly appreciate the voice feature. It's made our website truly accessible for the first time.",
        name: 'James Chen', role: 'Accessibility Coordinator, City Hospital', initials: 'JC',
        color: '#14213d',
    },
];

const hexToRgb = (hex) => {
    const raw = hex.replace('#', '').trim();
    if (raw.length === 3) {
        const r = parseInt(raw[0] + raw[0], 16);
        const g = parseInt(raw[1] + raw[1], 16);
        const b = parseInt(raw[2] + raw[2], 16);
        return { r, g, b };
    }
    if (raw.length === 6) {
        const r = parseInt(raw.slice(0, 2), 16);
        const g = parseInt(raw.slice(2, 4), 16);
        const b = parseInt(raw.slice(4, 6), 16);
        return { r, g, b };
    }
    return null;
};

const relativeLuminance = ({ r, g, b }) => {
    const toLinear = (c) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    const R = toLinear(r);
    const G = toLinear(g);
    const B = toLinear(b);
    return 0.2126 * R + 0.7152 * G + 0.0722 * B;
};

const pickReadableText = (backgroundHex) => {
    const rgb = hexToRgb(backgroundHex);
    if (!rgb) return C.black;
    return relativeLuminance(rgb) > 0.55 ? C.white : C.black;
};

export default function Testimonials() {
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        const t = setInterval(() => setIdx(i => (i + 1) % testimonials.length), 5000);
        return () => clearInterval(t);
    }, []);

    const t = testimonials[idx];
    const chipFg = pickReadableText(t.color);

    return (
        <section style={{
            background: '#14213d',
            padding: '120px 0',
        }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
                <div style={{ textAlign: 'center', marginBottom: 60 }}>
                    <Reveal>
                        <span className="eyebrow" style={{ background: '#14213d', border: '1px solid #d3d3d3', color: 'rgb(206,206,206)' }}>Testimonials</span>
                        <h2 className="section-title" style={{ fontFamily: 'var(--font-display)', color: C.textPrimary }}>What our clients say.</h2>
                    </Reveal>
                </div>

                <Reveal delay={0.1}>
                    <div style={{ maxWidth: 760, margin: '0 auto' }}>
                        {/* Main card */}
                        <div style={{
                            padding: '56px 52px', background: '#14213d',
                            border: `1px solid rgb(206,206,206)`,
                            borderRadius: 24, textAlign: 'center',
                            position: 'relative',
                            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                        }}>
                            {/* Quote icon */}
                            <div style={{
                                position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)',
                                width: 40, height: 40, borderRadius: '50%',
                                background: 'rgb(206,206,206)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                                transition: 'background 0.5s, box-shadow 0.5s',
                            }}>
                                <Quote size={16} color="#14213d" />
                            </div>

                            <p style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(14px, 2.2vw, 18px)',
                                fontStyle: 'italic', fontWeight: 400,
                                color: 'rgb(206,206,206)', lineHeight: 1.68,
                                margin: '0 0 32px', letterSpacing: '-0.01em',
                            }}>
                                "{t.quote}"
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                                <div style={{
                                    width: 48, height: 48, borderRadius: '50%',
                                    background: 'rgb(206,206,206)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: 10, transition: 'background 0.5s',
                                    boxShadow: `0 4px 14px ${t.color}40`,
                                }}>
                                    <span style={{ fontSize: 15, fontWeight: 800, color: '#14213d', fontFamily: 'var(--font-display)' }}>
                                        {t.initials}
                                    </span>
                                </div>
                                <p style={{ fontSize: 14.5, fontWeight: 700, color: 'rgb(206,206,206)', margin: 0, letterSpacing: '-0.01em' }}>{t.name}</p>
                                <p style={{ fontSize: 13, color: 'rgb(206,206,206)', margin: 0 }}>{t.role}</p>
                            </div>
                        </div>

                        {/* Dot nav */}
                        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 24 }}>
                            {testimonials.map((_, i) => (
                                <button key={i} onClick={() => setIdx(i)} style={{
                                    width: i === idx ? 26 : 8, height: 8, borderRadius: 999,
                                    background: i === idx ? '#14213d' : 'rgb(206,206,206)',
                                    border: 'none', cursor: 'pointer', padding: 0,
                                    transition: 'all 0.3s ease',
                                }} aria-label={`Testimonial ${i + 1}`} />
                            ))}
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
