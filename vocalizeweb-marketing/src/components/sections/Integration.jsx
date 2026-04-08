// src/components/sections/Integration.jsx
import { useRef, useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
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

export default function Integration() {
    return (
        <section style={{ background: 'rgb(206,206,206)', padding: '90px 0' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
                <Reveal>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72, alignItems: 'center' }}>
                        {/* Left */}
                        <div>
                            <span className="eyebrow" style={{ color: '#14213d', background: 'rgba(0,0,0,0.06)', borderColor: 'rgba(0,0,0,0.16)' }}>
                                Integration
                            </span>
                            <h2 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(19px, 3.2vw, 29px)',
                                fontWeight: 700, letterSpacing: '-0.04em',
                                color: '#14213d', margin: '0 0 18px', lineHeight: 1.15,
                            }}>
                                As simple as adding one line of code.
                            </h2>
                            <p style={{ fontSize: 15.5, color: '#14213d', lineHeight: 1.78, margin: '0 0 28px' }}>
                                Works on WordPress, React, Next.js, HTML, Wix, Squarespace, Webflow, and any other platform. No developer required.
                            </p>
                            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                {['WordPress', 'React', 'Next.js', 'HTML', 'Vue', 'Webflow'].map(p => (
                                    <span key={p} style={{
                                        padding: '5px 12px',
                                        background: '#14213d', border: '1px solid rgb(206,206,206)',
                                        borderRadius: 9, fontSize: 12.5, fontWeight: 500, color: 'rgb(206,206,206)',
                                        display: 'flex', alignItems: 'center', gap: 5,
                                    }}>
                                        <CheckCircle size={11} color={'rgb(206,206,206)'} /> {p}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Code snippet */}
                        <div style={{ background: '#f0f0f0', border: '1px solid rgb(206,206,206)', borderRadius: 16, overflow: 'hidden', boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }}>
                            <div style={{ padding: '12px 18px', borderBottom: '1px solid rgb(206,206,206)', display: 'flex', gap: 7, alignItems: 'center', background: 'rgb(206,206,206)' }}>
                                {['#14213d', 'rgb(206,206,206)', 'rgb(206,206,206)'].map((c, i) => (
                                    <div key={`${c}-${i}`} style={{ width: 11, height: 11, borderRadius: '50%', background: c }} />
                                ))}
                                <span style={{ fontSize: 11.5, color: '#14213d', fontFamily: 'var(--font-mono)', marginLeft: 8 }}>
                                    index.html
                                </span>
                            </div>
                            <div style={{ padding: '22px 24px', fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 2.1, background: '#14213d' }}>
                                <div><span style={{ color: 'rgb(206,206,206)' }}>&lt;!-- Paste before &lt;/body&gt; --&gt;</span></div>
                                <div>
                                    <span style={{ color: 'rgb(206,206,206)' }}>&lt;script</span>
                                    <span style={{ color: 'rgb(206,206,206)' }}> src</span>
                                    <span style={{ color: 'rgb(206,206,206)' }}>=</span>
                                </div>
                                <div style={{ paddingLeft: 20 }}>
                                    <span style={{ color: 'rgb(206,206,206)' }}>"https://cdn.vocalizeweb.com/widget.js"</span>
                                </div>
                                <div style={{ paddingLeft: 20 }}>
                                    <span style={{ color: 'rgb(206,206,206)' }}>data-key</span>
                                    <span style={{ color: 'rgb(206,206,206)' }}>= </span>
                                    <span style={{ color: 'rgb(206,206,206)' }}>"YOUR_API_KEY"</span>
                                    <span style={{ color: 'rgb(206,206,206)' }}>&gt;&lt;/script&gt;</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

