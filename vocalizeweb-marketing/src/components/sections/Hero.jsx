// src/components/sections/Hero.jsx
import { useState, useEffect } from 'react';
import { Mic, ChevronRight, ArrowRight, Play, CheckCircle, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SK } from '../../styles/tokens';

const msgs = [
    { role: 'user', text: 'Can you guide me to the admissions requirements?' },
    { role: 'ai', text: "Sure! I'll pull up undergraduate and graduate requirements. Do you want scholarships info too?" },
    { role: 'user', text: 'Yes, also any application deadlines.' },
];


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
            const t = setTimeout(() => {
                setDeleting(false);
                setIdx(i => (i + 1) % words.length);
            }, 0);
            return () => clearTimeout(t);
        }
    }, [displayed, deleting, idx, words]);

    return (
        <span style={{ color: SK.white }}>
            {displayed}
            <span style={{
                display: 'inline-block', width: 3, height: '0.8em',
                background: SK.white, marginLeft: 3, verticalAlign: 'middle',
                animation: 'blink 1s ease-in-out infinite',
            }} />
            <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
        </span>
    );
};

const HeroWidget = () => {
    const [phase, setPhase] = useState(0);
    const phases = ['Ready', 'Listening…', 'Thinking…', 'Speaking…'];
    const phaseLabelColor = [SK.textDarkMut, SK.sky500, SK.sky500, SK.textDark][phase];

    useEffect(() => {
        const t = setInterval(() => setPhase(p => (p + 1) % 4), 2000);
        return () => clearInterval(t);
    }, []);



    return (
        <div style={{
            background: SK.white, borderRadius: 20,
            border: `1px solid ${SK.sky200}`,
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.10), 0 4px 16px rgba(0,0,0,0.06)',
        }}>
            {/* Header bar */}
            <div style={{
                background: SK.sky50, padding: '14px 18px',
                borderBottom: `1px solid ${SK.sky200}`,
                display: 'flex', alignItems: 'center', gap: 12,
            }}>
                <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <Mic size={16} color={SK.white} />
                </div>
                <div>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: SK.textDark, fontFamily: 'Roboto, sans-serif' }}>VocalizeWeb</p>
                    <p style={{ margin: 0, fontSize: 11, color: SK.textDarkMut }}>Namal University</p>
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{
                        width: 7, height: 7, borderRadius: '50%',
                        background: SK.green, boxShadow: '0 0 6px rgba(16,185,129,0.35)',
                        animation: 'pulse-dot 2s ease-in-out infinite',
                    }} />
                    <span style={{ fontSize: 11, color: SK.green }}>Live</span>
                </div>
            </div>
            {/* Chat */}
            <div style={{
                padding: '16px', background: SK.white,
                display: 'flex', flexDirection: 'column', gap: 10, minHeight: 190,
            }}>
                {msgs.map((msg, i) => (
                    <div key={i} style={{
                        display: 'flex',
                        justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    }}>
                        <div style={{
                            maxWidth: '84%', padding: '9px 13px',
                            background: msg.role === 'user'
                                ? `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`
                                : SK.sky50,
                            border: msg.role === 'user' ? 'none' : `1px solid ${SK.sky200}`,
                            borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                            fontSize: 12.5,
                            color: msg.role === 'user' ? SK.white : SK.textDark,
                            lineHeight: 1.55,
                            fontFamily: 'Roboto, sans-serif',
                            boxShadow: msg.role === 'user' ? '0 4px 12px rgba(14,165,233,0.25)' : 'none',
                        }}>{msg.text}</div>
                    </div>
                ))}
            </div>
            {/* Status bar */}
            <div style={{
                padding: '12px 16px', background: SK.sky50,
                borderTop: `1px solid ${SK.sky200}`,
                display: 'flex', alignItems: 'center', gap: 12,
            }}>
                <div style={{ position: 'relative', flexShrink: 0 }}>
                    {phase === 1 && (<>
                        <div style={{ position: 'absolute', inset: -10, borderRadius: '50%', border: `2px solid ${SK.sky400}`, animation: 'ripple 1.2s ease-out infinite' }} />
                        <div style={{ position: 'absolute', inset: -20, borderRadius: '50%', border: `1.5px solid ${SK.sky400}`, animation: 'ripple 1.2s ease-out infinite 0.4s' }} />
                    </>)}
                    <div style={{
                        width: 38, height: 38, borderRadius: '50%',
                        background: phase === 0 ? SK.sky50 : `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                        border: `1px solid ${phase === 0 ? SK.sky200 : SK.sky500}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 0.4s ease',
                        boxShadow: phase !== 0 ? '0 0 12px rgba(14,165,233,0.4)' : 'none',
                    }}>
                        <Mic size={15} color={phase === 0 ? SK.sky500 : SK.white} />
                    </div>
                    <style>{`@keyframes ripple{0%{transform:scale(1);opacity:0.7}100%{transform:scale(1.9);opacity:0}}`}</style>
                    <style>{`@keyframes pulse-dot{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.4);opacity:0.6}}`}</style>
                </div>
                <div style={{ flex: 1 }}>
                    <p style={{ margin: '0 0 4px', fontSize: 11.5, fontWeight: 600, color: phaseLabelColor, transition: 'color 0.3s', fontFamily: 'Roboto, sans-serif' }}>
                        {phases[phase]}
                    </p>
                    <div style={{ height: 3, background: SK.sky200, borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{
                            height: '100%', borderRadius: 2,
                            background: `linear-gradient(90deg, ${SK.sky500}, ${SK.sky400})`,
                            width: ['0%', '40%', '70%', '95%'][phase],
                            transition: 'width 1.8s ease',
                        }} />
                    </div>
                </div>
                <span style={{
                    fontSize: 10, fontWeight: 700, letterSpacing: '0.07em',
                    color: phaseLabelColor, fontFamily: 'Roboto, sans-serif',
                    textTransform: 'uppercase', transition: 'color 0.3s',
                }}>
                    {['◉ Ready', '🎤 STT', '🧠 RAG', '🔊 TTS'][phase]}
                </span>
            </div>
            {/* Source */}
            <div style={{
                padding: '10px 16px', borderTop: `1px solid ${SK.sky200}`,
                background: SK.sky50, display: 'flex', alignItems: 'center', gap: 8,
            }}>
                <FileText size={11} color={SK.sky500} />
                <span style={{ fontSize: 11.5, color: SK.textDarkSub, fontWeight: 600, fontFamily: 'Roboto, sans-serif' }}>
                    Academic Calendar Spring 2026: Page 4
                </span>
                <ChevronRight size={11} color={SK.sky500} style={{ marginLeft: 'auto' }} />
            </div>
        </div>
    );
};

export default function Hero() {
    return (
        <section style={{
            padding: '100px 0 96px',
            position: 'relative', overflow: 'hidden',
            backgroundColor: SK.white,
            backgroundImage: 'url(/images/image.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
        }}>
            {/* Removed overlay so background image shows without tint */}

            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 40, alignItems: 'center' }}>

                    {/* Left */}
                    <div style={{ animation: 'fadeInUp 0.7s ease both' }}>
                        <h1 style={{
                            fontFamily: 'Roboto, sans-serif',
                            fontSize: 'clamp(25px, 4.5vw, 41px)',
                            fontWeight: 700, letterSpacing: '-0.04em',
                            color: SK.white, lineHeight: 1.04,
                            margin: '0 0 20px',
                        }}>
                            Turn Your Website Into a<br />
                            <span style={{ display: 'inline-block', color: SK.white }}>
                                <TypewriterWord words={['Voice Experience', 'Conversation', 'Living Assistant', '2 Way Dialogue']} />
                            </span>
                        </h1>

                        <p style={{
                            fontSize: 18, color: SK.white, lineHeight: 1.75,
                            maxWidth: 520, margin: '0 0 32px',
                            fontWeight: 400, letterSpacing: '-0.005em',
                            fontFamily: 'Roboto, sans-serif',
                        }}>
                            AI powered voice assistant that understands, responds, and navigates your website in real time. No coding required.
                        </p>

                        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 34 }}>
                            <Link to="/signup" className="btn btn-primary" style={{
                                display: 'inline-flex', alignItems: 'center', gap: 9,
                                padding: '14px 26px',
                                background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                                color: SK.white,
                                border: 'none', borderRadius: 12, fontSize: 15, fontWeight: 600,
                                cursor: 'pointer', textDecoration: 'none', fontFamily: 'Roboto, sans-serif',
                                boxShadow: '0 4px 20px rgba(14,165,233,0.4)',
                                transition: 'all 0.16s ease', letterSpacing: '-0.01em',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(14,165,233,0.5)'; }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(14,165,233,0.4)'; }}
                            >
                                Start Free Trial 14 Days <ArrowRight size={16} />
                            </Link>

                            <Link to="/demo" style={{
                                display: 'inline-flex', alignItems: 'center', gap: 9,
                                padding: '13px 22px', background: 'transparent', color: SK.white,
                                border: `1px solid #ffffff`, borderRadius: 12,
                                fontSize: 15, fontWeight: 500, cursor: 'pointer',
                                textDecoration: 'none', fontFamily: 'Roboto, sans-serif',
                                transition: 'all 0.16s ease', letterSpacing: '-0.01em',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.borderColor = SK.white; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = SK.white; }}
                            >
                                <div style={{
                                    width: 28, height: 28, borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.12)', border: `1px solid #ffffff`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <Play size={10} color={SK.white} fill={SK.white} style={{ marginLeft: 1 }} />
                                </div>
                                Watch 2 Min Demo
                            </Link>
                        </div>

                        {/* Trust badges */}
                        <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap' }}>
                            {['No credit card required', 'Setup in 5 minutes', 'Cancel anytime'].map(t => (
                                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: SK.white, fontFamily: 'Roboto, sans-serif' }}>
                                    <CheckCircle size={13} color={SK.white} />
                                    {t}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
            <style>{`@keyframes fadeInUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}`}</style>
        </section>
    );
}


