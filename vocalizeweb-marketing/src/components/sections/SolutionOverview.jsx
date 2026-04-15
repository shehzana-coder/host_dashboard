// src/components/sections/SolutionOverview.jsx
import { useRef, useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import fourthImage from '../../assets/images/4thimage.png';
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

const checkItems = [
    { label: 'Voice to Voice', desc: 'Users speak. The assistant responds in natural voice and text.' },
    { label: 'RAG Powered', desc: 'Answers from your content not generic AI training data.' },
    { label: 'Smart Navigation', desc: 'Guides users to the exact page and highlights the section.' },
    { label: 'One Tag Install', desc: 'Paste one script tag. Works on any website or platform.' },
];

export default function SolutionOverview() {
    return (
        <section style={{
            background: `linear-gradient(135deg, ${SK.navy} 0%, ${SK.navyMid} 55%, ${SK.deepNavy} 100%)`,
            color: SK.textWhite,
            padding: '60px 0',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Radial glow accents */}
            <div style={{
                position: 'absolute', top: '-160px', right: '-160px',
                width: '520px', height: '520px', borderRadius: '50%',
                background: `radial-gradient(circle, ${SK.glowPrimary} 0%, transparent 70%)`,
                pointerEvents: 'none',
            }} />
            <div style={{
                position: 'absolute', bottom: '-120px', left: '-120px',
                width: '420px', height: '420px', borderRadius: '50%',
                background: `radial-gradient(circle, ${SK.glowAccent} 0%, transparent 70%)`,
                pointerEvents: 'none',
            }} />

            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
                <div className="zigzag-grid reverse">

                    {/* Left: image */}
                    <Reveal>
                        <div style={{
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '100%',
                            height: '100%',
                        }}>
                            <img
                                src="/images/3rdimage.png"
                                alt="VocalizeWeb Assistant"
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    borderRadius: 26,
                                    objectFit: 'contain',
                                    transform: 'translateY(clamp(-180px, -13.5vw, -99px)) scale(1.3)',
                                }}
                            />
                        </div>
                    </Reveal>

                    {/* Right: text + fourth image */}
                    <div>
                        <Reveal>
                        
                            <h2 className="section-title" style={{
                                fontFamily: 'Roboto, sans-serif',
                                margin: '0 0 24px',
                                lineHeight: 1.15,
                                color: SK.textWhite,
                            }}>
                                Meet <span style={{ color: SK.sky300 }}>VocalizeWeb.</span><br />
                                The complete voice to voice AI.
                            </h2>

                            <p style={{ fontSize: 15.5, color: SK.textMuted, lineHeight: 1.78, margin: '0 0 28px', fontFamily: 'Roboto, sans-serif' }}>
                                Not just voice search. Not just a chatbot. A full STT → RAG → LLM → TTS pipeline that listens to your users, finds the answer in your own content, and speaks it back in real time.
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                {checkItems.map(({ label, desc }) => (
                                    <div key={label} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                                        <div style={{
                                            width: 22, height: 22, borderRadius: '50%',
                                            background: 'rgba(255,255,255,0.14)',
                                            border: `1px solid rgba(255,255,255,0.28)`,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            flexShrink: 0, marginTop: 1,
                                        }}>
                                            <CheckCircle size={11} color="#F3E167" strokeWidth={2.5} />
                                        </div>
                                        <div>
                                            <span style={{ fontSize: 14, fontWeight: 700, color: SK.textWhite, fontFamily: 'Roboto, sans-serif' }}>{label}</span>
                                            <span style={{ fontSize: 14, color: SK.textMuted, fontFamily: 'Roboto, sans-serif' }}>: {desc}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>

                        <Reveal delay={0.12}>
                            <div style={{ marginTop: 26, width: '100%' }}>
                                <img
                                    src={fourthImage}
                                    alt="Voice Assistant Pipeline"
                                    style={{
                                        display: 'block',
                                        width: '100%',
                                        height: 'auto',
                                        objectFit: 'contain',
                                        transform: 'scale(1)',
                                    }}
                                />
                            </div>
                        </Reveal>
                    </div>

                </div>
            </div>
        </section>
    );
}


