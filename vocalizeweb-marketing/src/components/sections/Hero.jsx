// src/components/sections/Hero.jsx
import { useState, useEffect } from 'react';
import { Mic, ChevronRight, ArrowRight, Play, CheckCircle, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { C } from '../../styles/tokens';
import bgImage from '../../assets/images/heropagebackground.jpeg';

const TypewriterWord = ({ words }) => {
    const [idx, setIdx] = useState(0);
    const [displayed, setDisplayed] = useState('');
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const word = words[idx];
        if (!deleting && displayed.length < word.length) {
            const t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 75);
            return () => clearTimeout(t);
        } else if (!deleting && displayed.length === word.length) {
            const t = setTimeout(() => setDeleting(true), 2400);
            return () => clearTimeout(t);
        } else if (deleting && displayed.length > 0) {
            const t = setTimeout(() => setDisplayed(word.slice(0, displayed.length - 1)), 40);
            return () => clearTimeout(t);
        } else {
            setDeleting(false);
            setIdx(i => (i + 1) % words.length);
        }
    }, [displayed, deleting, idx, words]);

    return (
        <span style={{ color: '#ffffff' }}>
            {displayed}
            <span style={{
                display: 'inline-block', width: 3, height: '0.8em',
                background: '#ffffff', marginLeft: 3, verticalAlign: 'middle',
                animation: 'blink 1s ease-in-out infinite',
            }} />
            <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
        </span>
    );
};

const HeroWidget = () => {
    const [phase, setPhase] = useState(0);
    const phases = ['Ready', 'Listening…', 'Thinking…', 'Speaking…'];
    const phaseLabelColor = [C.grey400, C.grey500, C.grey500, C.black][phase];

    useEffect(() => {
        const t = setInterval(() => setPhase(p => (p + 1) % 4), 2000);
        return () => clearInterval(t);
    }, []);



    return (
        <div style={{
            background: C.surfaceAlt, borderRadius: 20,
            border: `1px solid ${C.border}`,
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.10), 0 4px 16px rgba(0,0,0,0.06)',
        }}>
            {/* Header bar */}
            <div style={{
                background: C.surfaceAlt, padding: '14px 18px',
                borderBottom: `1px solid ${C.border}`,
                display: 'flex', alignItems: 'center', gap: 12,
            }}>
                <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: C.surface,
                    border: `1px solid ${C.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <Mic size={16} color={C.textPrimary} />
                </div>
                <div>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: C.textPrimary }}>VocalizeWeb</p>
                    <p style={{ margin: 0, fontSize: 11, color: 'rgba(206,206,206,0.70)' }}>Namal University</p>
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{
                        width: 7, height: 7, borderRadius: '50%',
                        background: C.textPrimary, boxShadow: '0 0 6px rgba(206,206,206,0.35)',
                        animation: 'pulse-dot 2s ease-in-out infinite',
                    }} />
                    <span style={{ fontSize: 11, color: 'rgba(206,206,206,0.75)' }}>Live</span>
                </div>
            </div>
            {/* Chat */}
            <div style={{
                padding: '16px', background: C.surface,
                display: 'flex', flexDirection: 'column', gap: 10, minHeight: 190,
            }}>
                {msgs.map((msg, i) => (
                    <div key={i} style={{
                        display: 'flex',
                        justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    }}>
                        <div style={{
                            maxWidth: '84%', padding: '9px 13px',
                            background: msg.role === 'user' ? C.surfaceAlt : C.white,
                            border: `1px solid ${C.border}`,
                            borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                            fontSize: 12.5, color: C.textPrimary, lineHeight: 1.55,
                        }}>{msg.text}</div>
                    </div>
                ))}
            </div>
            {/* Status bar */}
            <div style={{
                padding: '12px 16px', background: C.white,
                borderTop: `1px solid ${C.border}`,
                display: 'flex', alignItems: 'center', gap: 12,
            }}>
                <div style={{ position: 'relative', flexShrink: 0 }}>
                    {phase === 1 && (<>
                        <div style={{ position: 'absolute', inset: -10, borderRadius: '50%', border: `2px solid ${C.black}`, animation: 'ripple 1.2s ease-out infinite' }} />
                        <div style={{ position: 'absolute', inset: -20, borderRadius: '50%', border: `1.5px solid ${C.black}`, animation: 'ripple 1.2s ease-out infinite 0.4s' }} />
                    </>)}
                    <div style={{
                        width: 38, height: 38, borderRadius: '50%',
                        background: phase === 0 ? C.surfaceAlt : C.black,
                        border: `1px solid ${phase === 0 ? C.border : C.black}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: phase === 0 ? C.textPrimary : C.white,
                        transition: 'all 0.4s ease',
                    }}>
                        <Mic size={15} color={phase === 0 ? C.textPrimary : C.white} />
                    </div>
                    <style>{`@keyframes ripple{0%{transform:scale(1);opacity:0.7}100%{transform:scale(1.9);opacity:0}}`}</style>
                    <style>{`@keyframes pulse-dot{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.4);opacity:0.6}}`}</style>
                </div>
                <div style={{ flex: 1 }}>
                    <p style={{ margin: '0 0 4px', fontSize: 11.5, fontWeight: 600, color: phaseLabelColor, transition: 'color 0.3s' }}>
                        {phases[phase]}
                    </p>
                    <div style={{ height: 3, background: C.border, borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{
                            height: '100%', borderRadius: 2,
                            background: C.black,
                            width: ['0%', '40%', '70%', '95%'][phase],
                            transition: 'width 1.8s ease',
                        }} />
                    </div>
                </div>
                <span style={{
                    fontSize: 10, fontWeight: 700, letterSpacing: '0.07em',
                    color: phaseLabelColor, fontFamily: 'var(--font-mono)',
                    textTransform: 'uppercase', transition: 'color 0.3s',
                }}>
                    {['○ Ready', '● STT', '● RAG', '● TTS'][phase]}
                </span>
            </div>
            {/* Source */}
            <div style={{
                padding: '10px 16px', borderTop: `1px solid ${C.border}`,
                background: C.surface, display: 'flex', alignItems: 'center', gap: 8,
            }}>
                <FileText size={11} color={C.grey700} />
                <span style={{ fontSize: 11.5, color: C.grey700, fontWeight: 600 }}>
                    Academic Calendar → Spring 2026 — Page 4
                </span>
                <ChevronRight size={11} color={C.grey700} style={{ marginLeft: 'auto' }} />
            </div>
        </div>
    );
};

export default function Hero() {
    return (
        <section style={{
            padding: '100px 0 96px',
            position: 'relative', overflow: 'hidden',
            backgroundColor: '#ffffff',
            backgroundImage: `url(${bgImage})`,
            backgroundSize: '100% auto',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
        }}>
            <div style={{
                position: 'absolute', inset: 0,
                background: 'rgba(0,138,255,0.90)',
                pointerEvents: 'none',
                zIndex: 0,
            }} />

            {/* Simple white background; ornamental layers reduced for clarity */}

            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 560px', gap: 56, alignItems: 'center' }}>

                    {/* Left */}
                    <div style={{ animation: 'fadeInUp 0.7s ease both' }}>
                        <h1 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(25px, 4.5vw, 41px)',
                            fontWeight: 700, letterSpacing: '-0.04em',
                            color: '#ffffff', lineHeight: 1.04,
                            margin: '0 0 20px',
                        }}>
                            Turn Your Website Into a<br />
                            <span style={{ display: 'inline-block', color: '#ffffff' }}>
                                <TypewriterWord words={['Voice Experience', 'Conversation', 'Living Assistant', '2-Way Dialogue']} />
                            </span>
                        </h1>

                        <p style={{
                            fontSize: 18, color: '#ffffff', lineHeight: 1.75,
                            maxWidth: 520, margin: '0 0 32px',
                            fontWeight: 400, letterSpacing: '-0.005em',
                        }}>
                            AI-powered voice assistant that understands, responds, and navigates your website — in real-time. No coding required.
                        </p>

                        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 34 }}>
                            <Link to="/signup" className="btn btn-primary" style={{
                                display: 'inline-flex', alignItems: 'center', gap: 9,
                                padding: '14px 26px', background: '#ffffff', color: '#008aff',
                                border: `1px solid #0466c8`, borderRadius: 12, fontSize: 15, fontWeight: 600,
                                cursor: 'pointer', textDecoration: 'none', fontFamily: 'var(--font-body)',
                                boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                                transition: 'all 0.16s ease', letterSpacing: '-0.01em',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0, 138, 255,0.12)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)'; }}
                            >
                                Start Free Trial — 14 Days <ArrowRight size={16} />
                            </Link>

                            <Link to="/demo" style={{
                                display: 'inline-flex', alignItems: 'center', gap: 9,
                                padding: '13px 22px', background: 'transparent', color: '#ffffff',
                                border: `1px solid #ffffff`, borderRadius: 12,
                                fontSize: 15, fontWeight: 500, cursor: 'pointer',
                                textDecoration: 'none', fontFamily: 'var(--font-body)',
                                transition: 'all 0.16s ease', letterSpacing: '-0.01em',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.borderColor = '#ffffff'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#ffffff'; }}
                            >
                                <div style={{
                                    width: 28, height: 28, borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.12)', border: `1px solid #ffffff`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <Play size={10} color={'#ffffff'} fill={'#ffffff'} style={{ marginLeft: 1 }} />
                                </div>
                                Watch 2-Min Demo
                            </Link>
                        </div>

                        {/* Trust badges */}
                        <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap' }}>
                            {['No credit card required', 'Setup in 5 minutes', 'Cancel anytime'].map(t => (
                                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: '#ffffff' }}>
                                    <CheckCircle size={13} color={'#ffffff'} />
                                    {t}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: hero image */}
                    <div style={{ animation: 'fadeInUp 0.7s ease 0.15s both', position: 'relative', height: 500, width: '100%', borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
                        <img
                            src="/images/image.jpeg"
                            alt="VocalizeWeb hero"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                display: 'block',
                            }}
                        />
                    </div>

                </div>
            </div>
            <style>{`@keyframes fadeInUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}`}</style>
        </section>
    );
}
