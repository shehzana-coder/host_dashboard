// src/components/sections/Integration.jsx
import { useRef, useState, useEffect } from 'react';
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

const CheckMini = () => (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
        <path d="M2 6l3 3 5-5" stroke={SK.sky300} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const platforms = ['WordPress', 'React', 'Next.js', 'HTML', 'Vue', 'Webflow'];

export default function Integration() {
    return (
        <section style={{
            background: SK.white,
            padding: '96px 24px',
            position: 'relative',
            overflow: 'hidden',
        }}>
            <div style={{ maxWidth: 1080, margin: '0 auto', position: 'relative', zIndex: 1 }}>
                <Reveal>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72, alignItems: 'center' }}>

                        {/* Left: copy */}
                        <div>
                            <h2 style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: 'clamp(20px, 3.2vw, 30px)', fontWeight: 700,
                                color: SK.textDark, margin: '0 0 18px', lineHeight: 1.2, letterSpacing: '-0.03em',
                            }}>
                                As simple as adding one line of code.
                            </h2>

                            <p style={{ fontSize: 15.5, color: SK.textDarkMut, lineHeight: 1.78, margin: '0 0 28px', fontFamily: 'Roboto, sans-serif' }}>
                                Works on WordPress, React, Next.js, HTML, Wix, Squarespace, Webflow, and any other platform. No developer required.
                            </p>

                            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                {platforms.map(p => (
                                    <span key={p} style={{
                                        padding: '5px 12px', borderRadius: 9,
                                        fontSize: 12.5, fontWeight: 600,
                                        display: 'flex', alignItems: 'center', gap: 5,
                                        background: SK.sky50,
                                        border: `1px solid ${SK.borderLight}`,
                                        color: SK.sky500,
                                        fontFamily: 'Roboto, sans-serif',
                                    }}>
                                        <CheckMini /> {p}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Right: code block */}
                        <div style={{
                            borderRadius: 18, overflow: 'hidden',
                            border: `1px solid ${SK.borderDark}`,
                            boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                        }}>
                            {/* Title bar */}
                            <div style={{
                                padding: '12px 18px',
                                background: SK.sky50,
                                borderBottom: `1px solid ${SK.borderLight}`,
                                display: 'flex', gap: 7, alignItems: 'center',
                            }}>
                                <div style={{ width: 11, height: 11, borderRadius: '50%', background: 'rgba(255,100,90,0.55)' }} />
                                <div style={{ width: 11, height: 11, borderRadius: '50%', background: 'rgba(255,188,40,0.45)' }} />
                                <div style={{ width: 11, height: 11, borderRadius: '50%', background: 'rgba(40,200,90,0.45)' }} />
                                <span style={{ fontSize: 12, color: SK.textDarkMut, fontFamily: 'Roboto, sans-serif', marginLeft: 8 }}>
                                    index.html
                                </span>
                            </div>

                            {/* Code body */}
                            <div style={{
                                padding: '24px 28px',
                                background: SK.deepNavy,
                                fontFamily: 'Roboto, sans-serif', fontSize: 13, lineHeight: 2.1,
                            }}>
                                <div><span style={{ color: SK.textMuted }}>&lt;!-- Paste before &lt;/body&gt; --&gt;</span></div>
                                <div><span style={{ color: SK.sky300 }}>&lt;script</span></div>
                                <div style={{ paddingLeft: 20 }}>
                                    <span style={{ color: SK.sky400 }}>src</span>
                                    <span style={{ color: SK.textMuted }}>=</span>
                                    <span style={{ color: '#6ee7b7' }}>"https://cdn.vocalizeweb.com/widget.js"</span>
                                </div>
                                <div style={{ paddingLeft: 20 }}>
                                    <span style={{ color: SK.sky400 }}>data-key</span>
                                    <span style={{ color: SK.textMuted }}>= </span>
                                    <span style={{ color: '#6ee7b7' }}>"YOUR_API_KEY"</span>
                                </div>
                                <div><span style={{ color: SK.sky300 }}>&gt;&lt;/script&gt;</span></div>
                            </div>
                        </div>

                    </div>
                </Reveal>
            </div>
        </section>
    );
}


