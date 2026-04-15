// src/components/sections/Testimonials.jsx
import { useRef, useState, useEffect, useCallback } from 'react';
import { Quote } from 'lucide-react';
import { SK } from '../../styles/tokens';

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
            opacity: vis ? 1 : 0,
            transform: vis ? 'translateY(0)' : 'translateY(24px)',
            transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
        }}>
            {children}
        </div>
    );
};

const testimonials = [
    {
        quote: "VocalizeWeb reduced our admissions support tickets by 40%. Students love the voice feature it's faster than searching through pages.",
        name: 'Dr. Ahmed Khan', role: 'Director of Admissions, Namal University', initials: 'AK',
    },
    {
        quote: "Setup took literally 5 minutes. The analytics help us understand what information students actually need most.",
        name: 'Sarah Williams', role: 'IT Manager, TechCorp', initials: 'SW',
    },
    {
        quote: "Our elderly visitors particularly appreciate the voice feature. It's made our website truly accessible for the first time.",
        name: 'James Chen', role: 'Accessibility Coordinator, City Hospital', initials: 'JC',
    },
];

export default function Testimonials() {
    const [idx, setIdx] = useState(0);
    const [visible, setVisible] = useState(true);
    const prevIdx = useRef(idx);

    const go = useCallback((newIdx) => {
        if (newIdx === idx) return;
        setVisible(false);
        setTimeout(() => {
            prevIdx.current = newIdx;
            setIdx(newIdx);
            setVisible(true);
        }, 270);
    }, [idx]);

    useEffect(() => {
        const t = setInterval(() => go((idx + 1) % testimonials.length), 5000);
        return () => clearInterval(t);
    }, [idx, go]);

    const t = testimonials[idx];

    return (
        <section style={{
            background: `linear-gradient(160deg, ${SK.navy} 0%, ${SK.navyMid} 45%, ${SK.deepNavy} 100%)`,
            padding: '96px 24px 80px',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Background glows */}
            <div style={{
                position: 'absolute', top: -120, left: '50%', transform: 'translateX(-60%)',
                width: 700, height: 500, borderRadius: '50%',
                background: `radial-gradient(ellipse, ${SK.glowPrimary} 0%, transparent 70%)`,
                pointerEvents: 'none',
            }} />
            <div style={{
                position: 'absolute', bottom: -80, right: '10%',
                width: 400, height: 400, borderRadius: '50%',
                background: `radial-gradient(ellipse, ${SK.glowAccent} 0%, transparent 70%)`,
                pointerEvents: 'none',
            }} />

            <div style={{ maxWidth: 1140, margin: '0 auto', position: 'relative', zIndex: 1 }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: 56 }}>
                    <Reveal>
                        <h2 style={{
                            fontFamily: 'Roboto, sans-serif',
                            fontSize: 'clamp(26px, 3.5vw, 38px)',
                            fontWeight: 700, color: SK.textWhite,
                            margin: 0, lineHeight: 1.2, letterSpacing: '-0.02em',
                        }}>What our clients say.</h2>
                    </Reveal>
                </div>

                {/* Card */}
                <Reveal delay={0.1}>
                    <div style={{ maxWidth: 720, margin: '0 auto' }}>
                        <div style={{
                            background: 'linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)',
                            border: `1px solid ${SK.borderDark}`,
                            borderRadius: 24,
                            padding: '60px 52px 48px',
                            textAlign: 'center',
                            position: 'relative',
                            backdropFilter: 'blur(8px)',
                            boxShadow: `0 0 0 1px ${SK.glowAccent}, 0 20px 60px rgba(0,0,0,0.45), 0 4px 16px ${SK.glowAccent}`,
                            opacity: visible ? 1 : 0,
                            transform: visible ? 'translateY(0)' : 'translateY(10px)',
                            transition: 'opacity 0.35s ease, transform 0.35s ease',
                        }}>
                            {/* Quote badge */}
                            <div style={{
                                position: 'absolute', top: -21, left: '50%', transform: 'translateX(-50%)',
                                width: 42, height: 42, borderRadius: '50%',
                                background: `linear-gradient(135deg, #ffffff 0%, ${SK.sky100} 100%)`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: `0 4px 20px rgba(14,165,233,0.45), 0 0 0 4px rgba(14,165,233,0.12)`,
                            }}>
                                <Quote size={16} color={SK.sky500} />
                            </div>

                            {/* Quote text */}
                            <p style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: 'clamp(15px, 2.2vw, 18px)',
                                fontStyle: 'italic', fontWeight: 400,
                                color: 'rgba(240,249,255,0.90)', lineHeight: 1.75,
                                margin: '0 0 40px', letterSpacing: '-0.01em',
                            }}>
                                "{t.quote}"
                            </p>

                            {/* Avatar + name */}
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div style={{
                                    width: 52, height: 52, borderRadius: '50%',
                                    background: `linear-gradient(135deg, #ffffff 0%, ${SK.sky100} 100%)`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    marginBottom: 12,
                                    boxShadow: `0 0 0 3px rgba(14,165,233,0.22), 0 0 0 6px rgba(14,165,233,0.08)`,
                                }}>
                                    <span style={{ fontSize: 15, fontWeight: 700, color: SK.sky500, fontFamily: 'Roboto, sans-serif', letterSpacing: '0.02em' }}>
                                        {t.initials}
                                    </span>
                                </div>
                                <p style={{ fontSize: 15, fontWeight: 600, color: SK.textWhite, margin: '0 0 4px', letterSpacing: '-0.01em', fontFamily: 'Roboto, sans-serif' }}>{t.name}</p>
                                <p style={{ fontSize: 13, color: SK.sky300, margin: 0, fontFamily: 'Roboto, sans-serif' }}>{t.role}</p>
                            </div>
                        </div>

                        {/* Dot nav */}
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 28 }}>
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => go(i)}
                                    style={{
                                        height: 7,
                                        width: i === idx ? 28 : 8,
                                        borderRadius: 100,
                                        background: i === idx ? SK.white : `rgba(125,211,252,0.22)`,
                                        border: 'none', cursor: 'pointer', padding: 0,
                                        boxShadow: i === idx ? `0 0 10px rgba(125,211,252,0.22)` : 'none',
                                        transition: 'width 0.35s cubic-bezier(.4,0,.2,1), background 0.35s ease, box-shadow 0.35s ease',
                                    }}
                                    aria-label={`Testimonial ${i + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}


