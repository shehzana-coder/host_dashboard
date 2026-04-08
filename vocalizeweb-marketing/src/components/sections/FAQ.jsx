// src/components/sections/FAQ.jsx
import { useRef, useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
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

const faqs = [
    { q: 'How long does setup take?', a: 'Most clients are live in under 5 minutes. Copy your API key, paste one script tag before the closing body tag on your site. We also offer guided onboarding calls for larger institutions.' },
    { q: 'Do I need a developer to install it?', a: "Not at all. If you can edit your website's HTML or use a CMS like WordPress, you can install VocalizeWeb. No coding knowledge required." },
    { q: 'How accurate are the responses?', a: 'Our RAG pipeline retrieves answers directly from your uploaded content, achieving 94%+ accuracy in testing. Responses are grounded in your data — not generic AI training.' },
    { q: 'Is there a free trial?', a: '14 days, no credit card required. You get full access to all Starter features so you can validate the fit before committing.' },
    { q: 'What languages are supported?', a: 'English is fully supported in the initial phase. Multilingual support — starting with Urdu and Arabic — is on our 2026 roadmap.' },
    { q: 'Can users type instead of speaking?', a: 'Yes. Users can choose between voice or text input. The same RAG pipeline handles both input modes identically.' },
];

export default function FAQ() {
    const [open, setOpen] = useState(null);

    return (
        <section style={{ background: 'rgb(206,206,206)', padding: '120px 0' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
                <div style={{ textAlign: 'center', marginBottom: 56 }}>
                    <Reveal>
                        <span className="eyebrow" style={{ color: '#14213d', background: 'rgba(0,0,0,0.06)', borderColor: 'rgba(0,0,0,0.16)' }}>
                            FAQs
                        </span>
                        <h2 className="section-title" style={{ fontFamily: 'var(--font-display)', color: '#14213d' }}>Frequently asked questions.</h2>
                    </Reveal>
                </div>

                <div style={{ maxWidth: 740, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {faqs.map(({ q, a }, i) => {
                        const isOpen = open === i;
                        return (
                            <Reveal key={i} delay={i * 0.04}>
                                <div style={{
                                    background: '#14213d',
                                    border: `1px solid rgb(206,206,206)`,
                                    borderRadius: 14, overflow: 'hidden',
                                    transition: 'border-color 0.2s, background 0.2s',
                                }}>
                                    <button
                                        onClick={() => setOpen(isOpen ? null : i)}
                                        style={{
                                            width: '100%', padding: '20px 24px',
                                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                            background: '#14213d',
                                            border: 'none', cursor: 'pointer', textAlign: 'left',
                                            transition: 'background 0.2s',
                                        }}
                                    >
                                        <span style={{
                                            fontSize: 15, fontWeight: 600,
                                            color: 'rgb(206,206,206)',
                                            paddingRight: 20, letterSpacing: '-0.01em',
                                            transition: 'color 0.2s',
                                        }}>
                                            {q}
                                        </span>
                                        <ChevronDown
                                            size={17} color={'rgb(206,206,206)'}
                                            style={{ flexShrink: 0, transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.25s' }}
                                        />
                                    </button>
                                    <div style={{ maxHeight: isOpen ? 200 : 0, overflow: 'hidden', transition: 'max-height 0.3s ease' }}>
                                        <p style={{ fontSize: 14.5, color: '#14213d', lineHeight: 1.78, margin: 0, padding: '0 7px 22px', background: 'rgb(206,206,206)', borderTop: '1px solid rgb(206,206,206)' }}>
                                            {a}
                                        </p>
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

