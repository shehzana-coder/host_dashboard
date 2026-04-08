// src/components/sections/Features.jsx
import { useRef, useState, useEffect } from 'react';
import { Mic, Brain, Volume2, Navigation, BarChart2, Zap, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { C } from '../../styles/tokens';
import newbackgroundimage3 from '../../assets/images/newbackgroundimage3.png';

const Reveal = ({ children, delay = 0 }) => {
    const ref = useRef(null);
    const [vis, setVis] = useState(false);
    useEffect(() => {
        const el = ref.current;
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.12 });
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return (
        <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'translateY(0)' : 'translateY(24px)', transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
            {children}
        </div>
    );
};

const features = [
    { icon: <Mic size={20} />, title: 'Voice-to-Voice', desc: 'True conversational AI. Users speak, AI responds in voice. No reading required.' },
    { icon: <Brain size={20} />, title: 'RAG Accuracy', desc: 'Retrieval-Augmented Generation ensures responses are grounded in YOUR content.' },
    { icon: <Volume2 size={20} />, title: 'Natural TTS', desc: 'Powered by ElevenLabs or open-source TTS. Sounds human, not robotic.' },
    { icon: <Navigation size={20} />, title: 'Smart Navigation', desc: 'Automatically guides users to the exact page and section they are looking for.' },
    { icon: <BarChart2 size={20} />, title: 'Analytics Portal', desc: 'Track every interaction. Understand what users ask most. Optimise your content.' },
    { icon: <Zap size={20} />, title: 'Lightning Fast', desc: '5–10 second response time. No frustrating delays. Powered by Azure infrastructure.' },
];

export default function Features() {
    const [hovered, setHovered] = useState(null);

    return (
        <section style={{
            background: '#14213d',
            backgroundImage: `url(${newbackgroundimage3})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center bottom',
            backgroundRepeat: 'no-repeat',
            padding: '120px 0',
            position: 'relative',
            overflow: 'hidden',
        }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
                <div style={{ textAlign: 'center', marginBottom: 60 }}>
                    <Reveal>
                        <span className="eyebrow" style={{ background: 'rgb(206,206,206)', border: '1px solid rgb(206,206,206)', color: '#14213d' }}>Features</span>
                        <h2 className="section-title" style={{
                            fontFamily: 'var(--font-display)',
                            letterSpacing: '-0.04em',
                            color: 'rgb(206,206,206)'
                        }}>Everything you need in one platform.</h2>
                    </Reveal>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                    {features.map(({ icon, title, desc }, i) => (
                        <Reveal key={title} delay={i * 0.07}>
                            <div
                                style={{
                                    padding: '32px 28px', background: '#14213d',
                                    border: `1px solid ${hovered === i ? 'rgb(206,206,206)' : 'rgba(206,206,206,0.7)'}`,
                                    borderRadius: 18, height: '100%',
                                    display: 'flex', flexDirection: 'column', gap: 14,
                                    transform: hovered === i ? 'translateY(-3px)' : 'translateY(0)',
                                    boxShadow: hovered === i ? '0 18px 48px rgba(0,0,0,0.12)' : 'none',
                                    transition: 'all 0.22s ease',
                                    cursor: 'default',
                                }}
                                onMouseEnter={() => setHovered(i)}
                                onMouseLeave={() => setHovered(null)}
                            >
                                <div style={{
                                    display: 'inline-flex', padding: 12, borderRadius: 13,
                                    background: hovered === i ? 'rgba(206,206,206,0.12)' : 'rgba(206,206,206,0.08)',
                                    border: `1px solid ${hovered === i ? 'rgb(206,206,206)' : 'rgba(206,206,206,0.7)'}`,
                                    color: 'rgb(206,206,206)', width: 'fit-content',
                                    transition: 'all 0.22s ease',
                                }}>
                                    {icon}
                                </div>
                                <h3 style={{
                                    fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700,
                                    color: 'rgb(206,206,206)', letterSpacing: '-0.04em', margin: 0,
                                }}>
                                    {title}
                                </h3>
                                <p style={{ fontSize: 14, color: 'rgb(206,206,206)', lineHeight: 1.72, margin: 0, flex: 1 }}>
                                    {desc}
                                </p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                                    <span style={{ fontSize: 13, color: 'rgb(206,206,206)', fontWeight: 600 }}>Learn More</span>
                                    <ChevronRight size={13} color={'rgb(206,206,206)'} />
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.2}>
                    <div style={{ textAlign: 'center', marginTop: 40 }}>
                        <Link to="/features" style={{
                            display: 'inline-flex', alignItems: 'center', gap: 7,
                            padding: '11px 22px', background: '#14213d', color: 'rgb(206,206,206)',
                            border: '1px solid rgb(206,206,206)', borderRadius: 11,
                            fontSize: 14, fontWeight: 600, cursor: 'pointer',
                            textDecoration: 'none', fontFamily: 'var(--font-body)',
                            transition: 'background 0.15s',
                        }}
                            onMouseEnter={e => e.currentTarget.style.background = '#1f2c55'}
                            onMouseLeave={e => e.currentTarget.style.background = '#14213d'}
                        >
                            View Complete Feature List <ArrowRight size={14} />
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

