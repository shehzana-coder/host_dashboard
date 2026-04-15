// src/components/sections/FAQ.jsx
import { useRef, useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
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
        <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'translateY(0)' : 'translateY(24px)', transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
            {children}
        </div>
    );
};

const faqs = [
    { q: 'How long does setup take?', a: 'Most clients are live in under 5 minutes. Copy your API key, paste one script tag before the closing body tag on your site. We also offer guided onboarding calls for larger institutions.' },
    { q: 'Do I need a developer to install it?', a: "Not at all. If you can edit your website's HTML or use a CMS like WordPress, you can install VocalizeWeb. No coding knowledge required." },
    { q: 'How accurate are the responses?', a: 'Our RAG pipeline retrieves answers directly from your uploaded content, achieving 94%+ accuracy in testing. Responses are grounded in your data not generic AI training.' },
    { q: 'Is there a free trial?', a: '14 days, no credit card required. You get full access to all Starter features so you can validate the fit before committing.' },
    { q: 'What languages are supported?', a: 'English is fully supported in the initial phase. Multilingual support starting with Urdu and Arabic is on our 2026 roadmap.' },
    { q: 'Can users type instead of speaking?', a: 'Yes. Users can choose between voice or text input. The same RAG pipeline handles both input modes identically.' },
];

export default function FAQ() {
    const [open, setOpen] = useState(null);

    return (
        <section style={{
            background: `linear-gradient(180deg, ${SK.sky50} 0%, ${SK.sky100} 100%)`,
            padding: '96px 24px 80px',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Radial glow */}
            <div style={{
                position: 'absolute', top: -160, left: '50%', transform: 'translateX(-50%)',
                width: 700, height: 480, borderRadius: '50%',
                background: `radial-gradient(ellipse, ${SK.glowPrimary} 0%, transparent 68%)`,
                pointerEvents: 'none',
            }} />

            <div style={{ maxWidth: 1080, margin: '0 auto', position: 'relative', zIndex: 1 }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: 52 }}>
                    <Reveal>
                        
                        <h2 style={{
                            fontFamily: 'Roboto, sans-serif',
                            fontSize: 'clamp(26px, 3.5vw, 38px)', fontWeight: 700,
                            color: SK.textDark, margin: 0, lineHeight: 1.2, letterSpacing: '-0.025em',
                        }}>Frequently asked questions.</h2>
                    </Reveal>
                </div>

                {/* Accordion */}
                <div style={{ maxWidth: 740, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {faqs.map(({ q, a }, i) => {
                        const isOpen = open === i;
                        return (
                            <Reveal key={i} delay={i * 0.04}>
                                <div style={{
                                    background: SK.white,
                                    border: `1px solid ${isOpen ? `rgba(14,165,233,0.28)` : `rgba(14,165,233,0.14)`}`,
                                    borderRadius: 14, overflow: 'hidden',
                                    boxShadow: isOpen ? `0 6px 24px rgba(14,165,233,0.1)` : `0 2px 12px rgba(14,165,233,0.05)`,
                                    transition: 'box-shadow 0.22s ease, border-color 0.22s ease',
                                }}>
                                    <button
                                        onClick={() => setOpen(isOpen ? null : i)}
                                        style={{
                                            width: '100%', padding: '20px 24px',
                                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                            background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left',
                                        }}
                                    >
                                        <span style={{
                                            fontSize: 15, fontWeight: 600,
                                            color: SK.textDark, paddingRight: 20,
                                            letterSpacing: '-0.01em', lineHeight: 1.4,
                                            fontFamily: 'Roboto, sans-serif',
                                        }}>{q}</span>
                                        <ChevronDown
                                            size={17}
                                            color={SK.textDarkMut}
                                            style={{
                                                flexShrink: 0,
                                                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                                transition: 'transform 0.25s ease',
                                            }}
                                        />
                                    </button>

                                    <div style={{ maxHeight: isOpen ? 220 : 0, overflow: 'hidden', transition: 'max-height 0.32s ease' }}>
                                        <p style={{
                                            fontSize: 14.5, color: SK.textDarkMut, lineHeight: 1.78,
                                            margin: 0, padding: '16px 24px 22px',
                                            borderTop: `1px solid rgba(14,165,233,0.08)`,
                                            fontFamily: 'Roboto, sans-serif',
                                        }}>{a}</p>
                                    </div>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}


