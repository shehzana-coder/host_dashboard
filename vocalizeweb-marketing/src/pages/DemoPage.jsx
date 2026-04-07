// src/pages/DemoPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// VocalizeWeb — Demo Page
// Tone: Apple-clean × Spotify-bold × Supima-storytelling
// Color rule: Strict monochrome palette (no blue).
// ─────────────────────────────────────────────────────────────────────────────

import React, { useEffect, useRef, useState } from 'react';
import {
    Mic, MicOff, Play, Pause, Volume2, ChevronRight,
    CheckCircle, ArrowRight, Calendar, Clock, User,
    Building, Mail, MessageSquare, Headphones, BarChart2,
    MonitorPlay, FileText, Zap, ChevronDown, Send
} from 'lucide-react';
import { C } from '../styles/tokens';
import demoBanner from '../assets/images/demobanner.png';
import newBackgroundImage from '../assets/images/newbackgroundimage3.png';
import productTourImage from '../assets/images/producttourimage.png';
import bookACallVideo from '../assets/images/bookacall.mp4';

// ── EyeBrow ───────────────────────────────────────────────────────────────────
const EyeBrow = ({ children }) => (
    <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        fontSize: 11, fontWeight: 700,
        color: C.black, background: C.surfaceAlt,
        border: `1px solid ${C.border}`,
        borderRadius: 999, padding: '4px 12px',
        textTransform: 'uppercase', letterSpacing: '0.1em',
        fontFamily: 'var(--font-body)', marginBottom: 18,
    }}>
        {children}
    </span>
);

// ── Section ───────────────────────────────────────────────────────────────────
const Section = ({ children, bg = C.white, style = {} }) => (
    <section style={{ background: bg, padding: '96px 0', ...style }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px' }}>
            {children}
        </div>
    </section>
);

// ── Reveal on scroll ──────────────────────────────────────────────────────────
const Reveal = ({ children, delay = 0, style = {} }) => {
    const ref = useRef(null);
    const [vis, setVis] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
            { threshold: 0.1 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return (
        <div ref={ref} style={{
            opacity: vis ? 1 : 0,
            transform: vis ? 'translateY(0)' : 'translateY(24px)',
            transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
            ...style,
        }}>
            {children}
        </div>
    );
};

// ── Loading dots ──────────────────────────────────────────────────────────────
const LoadingDots = ({ color = C.textPrimary }) => (
    <span style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
        {[0, 1, 2].map(i => (
            <span key={i} style={{
                width: 5, height: 5, borderRadius: '50%', background: color,
                display: 'inline-block',
                animation: 'vwDot 1.2s ease-in-out infinite',
                animationDelay: `${i * 0.2}s`,
            }} />
        ))}
        <style>{`@keyframes vwDot{0%,100%{opacity:.25;transform:scale(.75)}50%{opacity:1;transform:scale(1)}}`}</style>
    </span>
);

// ── Pulse ring animation ──────────────────────────────────────────────────────
const PulseRing = ({ active }) => (
    <>
        <style>{`
      @keyframes vwPulse {
        0%   { transform: scale(1);   opacity: 0.6; }
        100% { transform: scale(1.9); opacity: 0;   }
      }
      @keyframes vwSoundBar {
        0%,100% { height: 6px;  }
        50%      { height: 22px; }
      }
    `}</style>
        {active && (
            <>
                <span style={{
                    position: 'absolute', inset: -14,
                    borderRadius: '50%',
                    border: `2px solid ${C.black}`,
                    animation: 'vwPulse 1.2s ease-out infinite',
                    pointerEvents: 'none',
                }} />
                <span style={{
                    position: 'absolute', inset: -26,
                    borderRadius: '50%',
                    border: `1.5px solid ${C.black}`,
                    animation: 'vwPulse 1.2s ease-out infinite 0.4s',
                    pointerEvents: 'none',
                }} />
            </>
        )}
    </>
);

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTIVE DEMO WIDGET  (simulates the actual VocalizeWeb plugin)
// ─────────────────────────────────────────────────────────────────────────────
const demoConversation = [
    {
        q: 'When does the spring semester start?',
        a: 'The spring semester begins on January 27, 2026. Registration closes January 20. You can find the full academic calendar under the Registrar section.',
        page: 'Academic Calendar → Spring 2026',
    },
    {
        q: 'How do I apply for admission?',
        a: 'Applications are submitted through the Admissions Portal at admissions.namal.edu.pk. The deadline for undergraduate programs is December 15. You\'ll need your matric and FSc certificates, CNIC copy, and two reference letters.',
        page: 'Admissions → How to Apply',
    },
    {
        q: 'Where is the Computer Science department?',
        a: 'The CS Department is located in Block C, Ground Floor, Room 105. Office hours are Monday to Friday, 9 am to 5 pm. You can reach Dr. Ahmed at cs.dept@namal.edu.pk.',
        page: 'Campus Map → Block C',
    },
    {
        q: 'What are the library timings?',
        a: 'The main library is open Monday to Saturday, 8 am to 10 pm. Sunday hours are 10 am to 6 pm. During exam season, the library extends to midnight on weekdays.',
        page: 'Facilities → Main Library',
    },
];

const InteractiveDemo = () => {
    const [phase, setPhase] = useState('idle');   // idle | listening | processing | speaking
    const [selected, setSelected] = useState(null);
    const [chatLog, setChatLog] = useState([]);
    const [typedAnswer, setTypedAnswer] = useState('');
    const [showSource, setShowSource] = useState(false);
    const chatRef = useRef(null);

    const runDemo = (idx) => {
        if (phase !== 'idle') return;
        const item = demoConversation[idx];
        setSelected(idx);
        setShowSource(false);
        setTypedAnswer('');

        // 1. Listening
        setPhase('listening');
        setTimeout(() => {
            // 2. Processing
            setPhase('processing');
            setChatLog(prev => [...prev, { role: 'user', text: item.q }]);
            setTimeout(() => {
                // 3. Speaking — type out answer
                setPhase('speaking');
                let i = 0;
                const interval = setInterval(() => {
                    i++;
                    setTypedAnswer(item.a.slice(0, i));
                    if (i >= item.a.length) {
                        clearInterval(interval);
                        setShowSource(true);
                        setTimeout(() => {
                            setChatLog(prev => [...prev, { role: 'ai', text: item.a, page: item.page }]);
                            setTypedAnswer('');
                            setShowSource(false);
                            setPhase('idle');
                        }, 1800);
                    }
                }, 18);
            }, 1400);
        }, 1200);
    };

    useEffect(() => {
        if (chatRef.current) {
            chatRef.current.scrollTop = chatRef.current.scrollHeight;
        }
    }, [chatLog, typedAnswer]);

    const phaseLabel = {
        idle: 'Ask a question below',
        listening: 'Listening…',
        processing: 'Thinking…',
        speaking: 'Speaking…',
    }[phase];

    return (
        <div style={{
            background: '#000000',
            border: `10px solid #000000`,
            borderRadius: 44,
            width: 320,
            height: 640,
            margin: '0 auto',
            overflow: 'hidden',
            boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.45), 0 24px 64px rgba(0,0,0,0.3)',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
        }}>
            {/* Notch */}
            <div style={{
                position: 'absolute', top: -1, left: '50%', transform: 'translateX(-50%)',
                width: 90, height: 26, background: '#000000',
                borderBottomLeftRadius: 18, borderBottomRightRadius: 18, zIndex: 10
            }} />

            {/* Inner Screen */}
            <div style={{
                background: 'rgb(206, 206, 206)',
                borderRadius: 34,
                overflow: 'hidden',
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
            }}>
                {/* Widget header bar */}
                <div style={{
                    padding: '34px 22px 14px',
                    background: C.surface,
                    borderBottom: `1px solid ${C.border}`,
                    display: 'flex', alignItems: 'center', gap: 12,
                }}>
                    <div style={{
                        width: 36, height: 36, borderRadius: '50%',
                        background: C.surfaceAlt,
                        border: `1px solid ${C.border}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        <Mic size={16} color={C.textPrimary} />
                    </div>
                    <div>
                        <p style={{ fontSize: 13, fontWeight: 700, color: C.textPrimary, margin: 0 }}>
                            VocalizeWeb Assistant
                        </p>
                        <p style={{ fontSize: 11, color: 'rgba(206,206,206,0.72)', margin: 0 }}>
                            Powered by RAG + GPT · Namal University
                        </p>
                    </div>
                    <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 7, height: 7, borderRadius: '50%', background: C.textPrimary }} />
                        <span style={{ fontSize: 11, color: 'rgba(206,206,206,0.78)' }}>Live</span>
                    </div>
                </div>

                {/* Chat area */}
                <div ref={chatRef} style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '20px 20px 12px',
                    display: 'flex', flexDirection: 'column', gap: 12,
                    background: C.surface,
                }}>
                    {chatLog.length === 0 && phase === 'idle' && (
                        <div style={{
                            flex: 1, display: 'flex', flexDirection: 'column',
                            alignItems: 'center', justifyContent: 'center',
                            gap: 10, textAlign: 'center', opacity: 0.5,
                        }}>
                            <Mic size={28} color={C.textMuted} />
                            <p style={{ fontSize: 13, color: C.textMuted, margin: 0 }}>
                                Choose a sample question below to try the demo
                            </p>
                        </div>
                    )}

                    {chatLog.map((msg, i) => (
                        <div key={i} style={{
                            display: 'flex',
                            flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                            gap: 8, alignItems: 'flex-end',
                        }}>
                            {/* Avatar */}
                            <div style={{
                                width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                                background: msg.role === 'user' ? C.border : C.black,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                {msg.role === 'user'
                                    ? <User size={13} color={C.textMuted} />
                                    : <Mic size={13} color={C.white} />
                                }
                            </div>

                            <div style={{ maxWidth: '78%' }}>
                                <div style={{
                                    padding: '10px 14px',
                                    background: msg.role === 'user' ? C.surfaceAlt : C.white,
                                    border: `1px solid ${msg.role === 'user' ? C.border : C.border}`,
                                    borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                                    fontSize: 13, color: C.textPrimary, lineHeight: 1.65,
                                }}>
                                    {msg.text}
                                </div>
                                {msg.page && (
                                    <div style={{
                                        display: 'inline-flex', alignItems: 'center', gap: 5,
                                        marginTop: 5, padding: '3px 10px',
                                        background: C.surfaceAlt, border: `1px solid ${C.border}`,
                                        borderRadius: 999, fontSize: 11, color: C.black, fontWeight: 600,
                                    }}>
                                        <FileText size={10} /> {msg.page}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {/* Live typing bubble */}
                    {(phase === 'processing' || phase === 'speaking') && (
                        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                            <div style={{
                                width: 28, height: 28, borderRadius: '50%',
                                background: C.surfaceAlt,
                                border: `1px solid ${C.border}`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                            }}>
                                <Mic size={13} color={C.textPrimary} />
                            </div>
                            <div style={{
                                padding: '10px 14px',
                                background: C.white, border: `1px solid ${C.border}`,
                                borderRadius: '14px 14px 14px 4px',
                                fontSize: 13, color: C.textPrimary, lineHeight: 1.65,
                                maxWidth: '78%',
                            }}>
                                {phase === 'processing'
                                    ? <LoadingDots color={C.textMuted} />
                                    : <>{typedAnswer}<span style={{ opacity: 0.4 }}>▋</span></>
                                }
                            </div>
                        </div>
                    )}

                    {/* Listening bubble */}
                    {phase === 'listening' && (
                        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', flexDirection: 'row-reverse' }}>
                            <div style={{
                                width: 28, height: 28, borderRadius: '50%', background: C.border,
                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                            }}>
                                <User size={13} color={C.textMuted} />
                            </div>
                            <div style={{
                                padding: '10px 14px',
                                background: C.surfaceAlt, border: `1px solid ${C.border}`,
                                borderRadius: '14px 14px 4px 14px',
                            }}>
                                {/* Sound wave bars */}
                                <div style={{ display: 'flex', gap: 3, alignItems: 'center', height: 22 }}>
                                    {[0, 1, 2, 3, 4, 3, 2, 1].map((h, i) => (
                                        <span key={i} style={{
                                            width: 3, borderRadius: 2,
                                            background: C.black,
                                            animation: 'vwSoundBar 0.6s ease-in-out infinite',
                                            animationDelay: `${i * 0.07}s`,
                                            height: 6 + h * 3,
                                        }} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Mic status bar */}
                <div style={{
                    padding: '12px 20px',
                    background: C.white,
                    borderTop: `1px solid ${C.border}`,
                    display: 'flex', alignItems: 'center', gap: 12,
                }}>
                    {/* Mic button */}
                    <div style={{ position: 'relative', flexShrink: 0 }}>
                        <PulseRing active={phase === 'listening'} />
                        <div style={{
                            width: 40, height: 40, borderRadius: '50%',
                            background: phase === 'idle' ? C.surfaceAlt : C.black,
                            border: `1px solid ${phase === 'idle' ? C.border : C.black}`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: phase === 'idle' ? C.textPrimary : C.white,
                            transition: 'all 0.2s',
                        }}>
                            {phase === 'idle' ? <Mic size={16} /> : <Volume2 size={16} />}
                        </div>
                    </div>

                    <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 12.5, fontWeight: 600, color: C.textPrimary, margin: '0 0 1px' }}>
                            {phaseLabel}
                        </p>
                        <div style={{
                            height: 3, background: C.border, borderRadius: 2, overflow: 'hidden',
                        }}>
                            <div style={{
                                height: '100%', borderRadius: 2, background: C.black,
                                width: phase === 'idle' ? '0%' : phase === 'listening' ? '35%' : phase === 'processing' ? '65%' : '92%',
                                transition: 'width 1.2s ease',
                            }} />
                        </div>
                    </div>

                    <span style={{
                        fontSize: 10.5, fontWeight: 700,
                        color: phase === 'speaking' ? C.green : C.textMuted,
                        textTransform: 'uppercase', letterSpacing: '0.07em',
                        fontFamily: 'var(--font-mono)',
                        transition: 'color 0.2s',
                    }}>
                        {phase === 'speaking' ? '● TTS' : phase === 'processing' ? '● RAG' : phase === 'listening' ? '● STT' : '○ Ready'}
                    </span>
                </div>

                {/* Sample questions */}
                <div style={{
                    padding: '14px 16px 16px',
                    borderTop: `1px solid ${C.border}`,
                    background: C.surface,
                }}>
                    <p style={{
                        fontSize: 10.5, fontWeight: 700, color: C.textMuted,
                        textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 10px',
                    }}>
                        Try a sample question
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
                        {demoConversation.map((item, i) => (
                            <button key={i}
                                onClick={() => runDemo(i)}
                                disabled={phase !== 'idle'}
                                style={{
                                    padding: '8px 11px',
                                    background: selected === i && phase !== 'idle' ? C.surfaceAlt : C.white,
                                    border: `1px solid ${selected === i && phase !== 'idle' ? C.border : C.border}`,
                                    borderRadius: 8,
                                    fontSize: 11.5, color: C.textSecond,
                                    cursor: phase !== 'idle' ? 'not-allowed' : 'pointer',
                                    textAlign: 'left', lineHeight: 1.4,
                                    opacity: phase !== 'idle' && selected !== i ? 0.4 : 1,
                                    transition: 'all 0.13s',
                                    fontFamily: 'var(--font-body)',
                                }}
                                onMouseEnter={e => { if (phase === 'idle') { e.currentTarget.style.background = C.surfaceAlt; e.currentTarget.style.borderColor = C.border; } }}
                                onMouseLeave={e => { e.currentTarget.style.background = selected === i && phase !== 'idle' ? C.surfaceAlt : C.white; e.currentTarget.style.borderColor = selected === i && phase !== 'idle' ? C.border : C.border; }}
                            >
                                <Mic size={10} color={C.black} style={{ marginRight: 5, verticalAlign: 'middle' }} />
                                {item.q}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// SCHEDULE FORM
// ─────────────────────────────────────────────────────────────────────────────
const ScheduleForm = () => {
    const [form, setForm] = useState({ name: '', email: '', org: '', role: '', date: '', time: '', notes: '' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = 'Required';
        if (!form.email.trim()) e.email = 'Required';
        else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
        if (!form.date) e.date = 'Required';
        if (!form.time) e.time = 'Required';
        return e;
    };

    const handleSubmit = e => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setLoading(true);
        setTimeout(() => { setLoading(false); setSuccess(true); }, 1500);
    };

    const [focusedField, setFocusedField] = useState(null);

    const inputStyle = (name, extraPad = 13) => ({
        width: '100%', padding: `10px ${extraPad}px`,
        background: focusedField === name ? C.white : C.surface,
        border: `1px solid ${errors[name] ? C.red : focusedField === name ? C.borderDark : C.border}`,
        borderRadius: 9, fontSize: 13.5,
        color: C.textPrimary, fontFamily: 'var(--font-body)',
        outline: 'none', boxSizing: 'border-box',
        boxShadow: focusedField === name ? `0 0 0 3px ${errors[name] ? 'rgba(239,68,68,0.1)' : 'rgba(206,206,206,0.10)'}` : 'none',
        transition: 'all 0.15s',
    });

    const Label = ({ children, req }) => (
        <label style={{ fontSize: 12, fontWeight: 600, color: C.textSecond, letterSpacing: '0px' }}>
            {children}{req && <span style={{ color: C.black, marginLeft: 3 }}>*</span>}
        </label>
    );

    if (success) return (
        <div style={{
            padding: '64px 32px', textAlign: 'center',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
        }}>
            <div style={{
                width: 64, height: 64, borderRadius: '50%',
                background: 'rgba(206,206,206,0.10)', border: '1px solid rgba(206,206,206,0.18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
                <CheckCircle size={28} color={C.green} />
            </div>
            <div>
                <h4 style={{ letterSpacing: '1px', fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: C.textPrimary, margin: '0 0 8px' }}>
                    Demo call booked!
                </h4>
                <p style={{ fontSize: 14, color: C.textSecond, margin: 0, lineHeight: 1.65 }}>
                    We'll send a calendar invite to <strong>{form.email}</strong>.<br />
                    Looking forward to showing you VocalizeWeb, <strong>{form.name.split(' ')[0]}</strong>!
                </p>
            </div>
            <button onClick={() => { setSuccess(false); setForm({ name: '', email: '', org: '', role: '', date: '', time: '', notes: '' }); }}
                style={{
                    padding: '9px 20px', background: C.surfaceAlt, color: C.black,
                    border: `1px solid ${C.border}`, borderRadius: 9,
                    fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font-body)',
                }}>
                Book another slot
            </button>
        </div>
    );

    return (
        <form onSubmit={handleSubmit} style={{ padding: '28px 28px 32px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            {/* Name + Email */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <Label req>Your Name</Label>
                    <input placeholder="Dr. Jane Smith" value={form.name} onChange={set('name')}
                        onFocus={() => setFocusedField('name')} onBlur={() => setFocusedField(null)}
                        style={inputStyle('name')} />
                    {errors.name && <p style={{ fontSize: 11.5, color: C.red, margin: 0 }}>{errors.name}</p>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <Label req>Work Email</Label>
                    <input type="email" placeholder="you@university.edu" value={form.email} onChange={set('email')}
                        onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)}
                        style={inputStyle('email')} />
                    {errors.email && <p style={{ fontSize: 11.5, color: C.red, margin: 0 }}>{errors.email}</p>}
                </div>
            </div>

            {/* Org + Role */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <Label>Organisation</Label>
                    <input placeholder="Namal University" value={form.org} onChange={set('org')}
                        onFocus={() => setFocusedField('org')} onBlur={() => setFocusedField(null)}
                        style={inputStyle('org')} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <Label>Your Role</Label>
                    <div style={{ position: 'relative' }}>
                        <select value={form.role} onChange={set('role')}
                            onFocus={() => setFocusedField('role')} onBlur={() => setFocusedField(null)}
                            style={{ ...inputStyle('role', 36), paddingRight: 36, appearance: 'none', cursor: 'pointer', color: form.role ? C.textPrimary : C.textMuted }}>
                            <option value="">Select role…</option>
                            {['IT Manager', 'University Admin', 'Developer', 'Enterprise Lead', 'Academic', 'Other'].map(r => (
                                <option key={r} value={r}>{r}</option>
                            ))}
                        </select>
                        <ChevronDown size={14} color={C.textMuted} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    </div>
                </div>
            </div>

            {/* Date + Time */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <Label req>Preferred Date</Label>
                    <input type="date" value={form.date} onChange={set('date')}
                        onFocus={() => setFocusedField('date')} onBlur={() => setFocusedField(null)}
                        style={inputStyle('date')} />
                    {errors.date && <p style={{ fontSize: 11.5, color: C.red, margin: 0 }}>{errors.date}</p>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <Label req>Preferred Time (PKT)</Label>
                    <div style={{ position: 'relative' }}>
                        <select value={form.time} onChange={set('time')}
                            onFocus={() => setFocusedField('time')} onBlur={() => setFocusedField(null)}
                            style={{ ...inputStyle('time', 36), paddingRight: 36, appearance: 'none', cursor: 'pointer', color: form.time ? C.textPrimary : C.textMuted }}>
                            <option value="">Select time…</option>
                            {['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'].map(t => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                        <ChevronDown size={14} color={C.textMuted} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    </div>
                    {errors.time && <p style={{ fontSize: 11.5, color: C.red, margin: 0 }}>{errors.time}</p>}
                </div>
            </div>

            {/* Notes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <Label>Anything specific you'd like to see?</Label>
                <textarea rows={3} placeholder="e.g. Show me how it handles admissions queries on a university website…"
                    value={form.notes} onChange={set('notes')}
                    onFocus={() => setFocusedField('notes')} onBlur={() => setFocusedField(null)}
                    style={{ ...inputStyle('notes'), resize: 'none', lineHeight: 1.65 }} />
            </div>

            {/* Submit */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 4 }}>
                <p style={{ fontSize: 12, color: C.textMuted, margin: 0 }}>
                    Fields marked <span style={{ color: C.black }}>*</span> are required.
                </p>
                <button type="submit" disabled={loading}
                    style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        padding: '11px 24px', background: loading ? C.surfaceAlt : C.black,
                        color: loading ? C.textPrimary : C.white,
                        border: loading ? `1px solid ${C.border}` : 'none',
                        borderRadius: 9, fontSize: 13.5, fontWeight: 600,
                        cursor: loading ? 'default' : 'pointer', fontFamily: 'var(--font-body)',
                        boxShadow: loading ? 'none' : '0 1px 3px rgba(0,0,0,0.25)',
                        transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => { if (!loading) e.currentTarget.style.background = C.grey700; }}
                    onMouseLeave={e => { if (!loading) e.currentTarget.style.background = C.black; }}
                >
                    {loading ? <LoadingDots /> : <><Calendar size={14} /> Book Demo Call</>}
                </button>
            </div>
        </form>
    );
};

// ─────────────────────────────────────────────────────────────────────────────
// DEMO PAGE
// ─────────────────────────────────────────────────────────────────────────────
export default function DemoPage() {

    const videoSteps = [
        { time: '0:00', label: 'Widget installed & activated', icon: <Zap size={13} /> },
        { time: '0:18', label: 'User asks a voice question', icon: <Mic size={13} /> },
        { time: '0:32', label: 'RAG retrieves from knowledge base', icon: <FileText size={13} /> },
        { time: '0:48', label: 'TTS speaks the answer aloud', icon: <Volume2 size={13} /> },
        { time: '1:04', label: 'Smart navigation to source page', icon: <ChevronRight size={13} /> },
    ];

    const whatYoullSee = [
        { icon: <Mic size={17} />, title: 'Voice-to-Voice Flow', desc: 'See a complete question go from spoken input through STT → RAG → LLM → TTS and back to the user as natural speech.' },
        { icon: <FileText size={17} />, title: 'RAG Accuracy', desc: 'Watch responses pulled directly from uploaded documents — not guesswork. Every answer includes a source citation.' },
        { icon: <ChevronRight size={17} />, title: 'Smart Navigation', desc: 'The assistant navigates the user to the exact page and highlights the relevant section automatically.' },
        { icon: <BarChart2 size={17} />, title: 'Analytics Dashboard', desc: 'A live tour of the SaaS portal: session logs, interaction counts, knowledge base management, and subscription.' },
        { icon: <Zap size={17} />, title: '5–10 Second Response', desc: 'Real-time performance benchmarks showing end-to-end response times for 15–20 second audio queries.' },
        { icon: <MonitorPlay size={17} />, title: 'One-Tag Installation', desc: 'The full embed walkthrough — from copying a single script tag to having a working voice assistant on any website.' },
    ];

    return (
        <div style={{ fontFamily: 'var(--font-body)', background: C.white, color: C.textPrimary }}>

            {/* ── 1. HERO ──────────────────────────────────────────────────────────── */}
            <section style={{
                background: C.white, padding: '120px 0 80px',
                position: 'relative', overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'radial-gradient(circle, rgba(206,206,206,0.18) 1px, transparent 1px)',
                    backgroundSize: '22px 22px', opacity: 0.22, pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', top: -100, right: -80,
                    width: 480, height: 480, borderRadius: '50%',
                    background: 'radial-gradient(ellipse, rgba(206,206,206,0.07) 0%, transparent 70%)',
                    pointerEvents: 'none',
                }} />

                <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px', position: 'relative' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'flex-start' }}>

                        {/* Left */}
                        <Reveal>
                            <EyeBrow>Live Demo</EyeBrow>
                            <h1 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 'clamp(25px, 4.5vw, 41px)',
                                fontWeight: 700, color: C.textPrimary,
                                letterSpacing: '0px', lineHeight: 1.1,
                                margin: '0 0 22px',
                            }}>
                                Experience it.<br />
                                <span style={{ color: C.textPrimary }}>Then decide.</span>
                            </h1>
                            <p style={{
                                fontSize: 17, color: C.textSecond, lineHeight: 1.75,
                                margin: '0 0 32px', maxWidth: 480,
                            }}>
                                Try the interactive widget right here — or book a 30-minute live walkthrough
                                with our team. No sales pressure. Just the product.
                            </p>

                            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                                <a href="#schedule" style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 8,
                                    padding: '13px 26px',
                                    background: C.white, color: C.textPrimary, border: `1px solid ${C.black}`,
                                    borderRadius: 10,
                                    fontSize: 14, fontWeight: 600,
                                    textDecoration: 'none',
                                    boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
                                    transition: 'background 0.14s, transform 0.14s',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.transform = 'translateY(0)'; }}
                                >
                                    <Calendar size={15} /> Book a Live Demo
                                </a>
                                <a href="#interactive" style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 8,
                                    padding: '13px 22px',
                                    background: C.white, color: C.textPrimary,
                                    border: `1px solid ${C.border}`, borderRadius: 10,
                                    fontSize: 14, fontWeight: 500, textDecoration: 'none',
                                    transition: 'background 0.14s, border-color 0.14s',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = C.surfaceAlt; e.currentTarget.style.borderColor = C.border; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.borderColor = C.border; }}
                                >
                                    <Mic size={15} /> Try Interactive Demo
                                </a>
                            </div>

                            {/* Trust row */}
                            <div style={{ display: 'flex', gap: 20, marginTop: 28, flexWrap: 'wrap' }}>
                                {['No credit card', '30-min call', 'Live Q&A'].map(t => (
                                    <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: C.textMuted }}>
                                        <CheckCircle size={13} color={C.green} />
                                        {t}
                                    </div>
                                ))}
                            </div>
                        </Reveal>

                        {/* Right: Pipeline Image */}
                        <Reveal delay={0.15}>
                            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
                                <img
                                    src="/images/demopipeline.png"
                                    alt="Demo Pipeline Flow"
                                    style={{ width: '100%', maxWidth: 480, height: 'auto', display: 'block' }}
                                />
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ── 2. INTERACTIVE DEMO ──────────────────────────────────────────────── */}
            <Section id="interactive" style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.8)), url(${demoBanner})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
            }}>
                <div style={{ textAlign: 'center', marginBottom: 52 }}>
                    <Reveal>
                        <EyeBrow>Interactive Demo</EyeBrow>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(17px, 2.8vw, 27px)',
                            fontWeight: 700, letterSpacing: '0px', color: C.textPrimary,
                        }}>
                            Try it right now. No signup needed.
                        </h2>
                        <p style={{
                            fontSize: 15, color: C.textSecond, maxWidth: 500,
                            margin: '14px auto 0', lineHeight: 1.7,
                        }}>
                            This is a simulated version of the VocalizeWeb widget embedded on a
                            Namal University website. Click a sample question to run the full pipeline.
                        </p>
                    </Reveal>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'start' }}>
                    {/* Widget */}
                    <Reveal>
                        <InteractiveDemo />
                    </Reveal>

                    {/* Explanation */}
                    <Reveal delay={0.15}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                            <h3 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: 22, fontWeight: 700,
                                color: C.textPrimary, letterSpacing: '1px',
                                margin: 0,
                            }}>
                                What's happening under the hood?
                            </h3>

                            {[
                                { step: '01', color: C.black, label: 'STT — Speech to Text', desc: 'OpenAI Whisper transcribes the spoken query with multilingual accuracy.' },
                                { step: '02', color: C.black, label: 'RAG — Retrieval', desc: 'FAISS searches the university\'s knowledge base and retrieves the most relevant chunks.' },
                                { step: '03', color: C.black, label: 'LLM — Generation', desc: 'GPT/Claude synthesises a grounded, contextual answer from retrieved content.' },
                                { step: '04', color: C.black, label: 'TTS — Voice Output', desc: 'ElevenLabs or open-source TTS converts the text answer to natural-sounding speech.' },
                                { step: '05', color: C.black, label: 'Navigation', desc: 'The widget surfaces the exact source page so users can read more if they want.' },
                            ].map(({ step, label, desc, color }) => (
                                <div key={step} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                                    <div style={{
                                        width: 32, height: 32, borderRadius: '50%',
                                        background: C.surfaceAlt, border: `1px solid ${C.border}`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        flexShrink: 0,
                                    }}>
                                        <span style={{
                                            fontSize: 10, fontWeight: 800, color: C.black,
                                            fontFamily: 'var(--font-mono)',
                                        }}>{step}</span>
                                    </div>
                                    <div>
                                        <p style={{ fontSize: 13.5, fontWeight: 700, color: C.textPrimary, margin: '0 0 3px' }}>{label}</p>
                                        <p style={{ fontSize: 13, color: C.textSecond, lineHeight: 1.6, margin: 0 }}>{desc}</p>
                                    </div>
                                </div>
                            ))}

                            <div style={{
                                marginTop: 6,
                                padding: '14px 18px',
                                background: C.surfaceAlt, border: `1px solid ${C.border}`,
                                borderRadius: 10,
                                fontSize: 12.5, color: C.textSecond, lineHeight: 1.65,
                            }}>
                                <strong style={{ color: C.black }}>This is a simulation.</strong> The real widget
                                speaks the answer aloud via your device's audio. Book a demo call to hear it live.
                            </div>
                        </div>
                    </Reveal>
                </div>
            </Section>

            {/* ── 3. VIDEO DEMO ────────────────────────────────────────────────────── */}
            <Section bg="rgb(206, 206, 206)">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
                    <Reveal>
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: 7,
                            fontSize: 11, fontWeight: 700,
                            color: '#000000', background: 'transparent',
                            border: `1px solid rgba(0,0,0,0.2)`,
                            borderRadius: 999, padding: '4px 12px',
                            marginBottom: 20
                        }}>
                            Video Walkthrough
                        </span>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(17px, 2.8vw, 27px)',
                            fontWeight: 700, letterSpacing: '0px',
                            color: '#000000', margin: '0 0 16px', lineHeight: 1.2,
                        }}>
                            Watch the 2-minute product tour.
                        </h2>
                        <p style={{ fontSize: 14.5, color: '#333333', lineHeight: 1.75, margin: '0 0 28px' }}>
                            See VocalizeWeb installed on a real university website, handling live voice
                            queries from scratch — including the SaaS analytics portal.
                        </p>

                        <img 
                            src={productTourImage} 
                            alt="Product tour walkthrough"
                            style={{ 
                                width: '100%', 
                                maxWidth: 480,
                                margin: '14px 0 0 0',
                                height: 'auto', 
                                display: 'block', 
                                mixBlendMode: 'multiply',
                            }} 
                        />
                    </Reveal>

                    {/* Video placeholder */}
                    <Reveal delay={0.15}>
                        <div style={{
                            background: 'transparent',
                            border: `1px solid rgba(0,0,0,0.15)`,
                            borderRadius: 18, overflow: 'hidden',
                            aspectRatio: '16/9',
                            display: 'flex', flexDirection: 'column',
                            alignItems: 'center', justifyContent: 'center',
                            gap: 18, position: 'relative',
                        }}>
                            {/* Grid */}
                            <div style={{
                                position: 'absolute', inset: 0,
                                backgroundImage: `linear-gradient(rgba(0,0,0,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.08) 1px, transparent 1px)`,
                                backgroundSize: '32px 32px', opacity: 0.5,
                            }} />
                            {/* Play button */}
                            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                                <div style={{
                                    width: 64, height: 64, borderRadius: '50%',
                                    background: 'transparent', border: `1px solid rgba(0,0,0,0.2)`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 14px',
                                    boxShadow: '0 0 0 8px rgba(0,0,0,0.03), 0 4px 20px rgba(0,0,0,0.05)',
                                    cursor: 'pointer',
                                    transition: 'transform 0.2s',
                                }}
                                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    <Play size={24} color={'#000000'} fill={'#000000'} style={{ marginLeft: 3 }} />
                                </div>
                                <p style={{ fontSize: 14, fontWeight: 700, color: '#000000', margin: '0 0 4px' }}>
                                    VocalizeWeb — Product Demo
                                </p>
                                <p style={{ fontSize: 12, color: 'rgba(0,0,0,0.6)', margin: 0 }}>
                                    2 min · No audio required
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </Section>

            {/* ── 4. WHAT YOU'LL SEE ───────────────────────────────────────────────── */}
            <Section style={{
                backgroundImage: `url(${newBackgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}>
                <div style={{ textAlign: 'center', marginBottom: 52 }}>
                    <Reveal>
                        <EyeBrow>Demo Agenda</EyeBrow>
                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(17px, 2.8vw, 27px)',
                            fontWeight: 700, letterSpacing: '0px', color: C.textPrimary,
                        }}>
                            What you'll see in the live demo.
                        </h2>
                    </Reveal>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                    {whatYoullSee.map(({ icon, title, desc }, i) => (
                        <Reveal key={title} delay={i * 0.08}>
                            <div style={{
                                padding: '26px 24px',
                                background: C.white, border: `1px solid ${C.border}`,
                                borderRadius: 14, height: '100%',
                                transition: 'border-color 0.15s, transform 0.2s',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = 'translateY(0)'; }}
                            >
                                <div style={{
                                    display: 'inline-flex', padding: 9, borderRadius: 10,
                                    background: C.surfaceAlt, border: `1px solid ${C.border}`,
                                    color: C.black, marginBottom: 14,
                                }}>
                                    {icon}
                                </div>
                                <h4 style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 16, fontWeight: 700,
                                    color: C.textPrimary, letterSpacing: '1px',
                                    margin: '0 0 9px',
                                }}>
                                    {title}
                                </h4>
                                <p style={{ fontSize: 13.5, color: C.textSecond, lineHeight: 1.7, margin: 0 }}>
                                    {desc}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* ── 5. SCHEDULE FORM & 6. BOTTOM CTA ─────────────────────────────────── */}
            <section id="schedule" style={{ position: 'relative', overflow: 'hidden', backgroundColor: C.surface }}>
                <video 
                    src={bookACallVideo}
                    autoPlay muted loop playsInline
                    ref={(el) => { if (el) el.playbackRate = 0.5; }}
                    style={{
                        position: 'absolute', 
                        top: '50%', left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '55%', 
                        maxWidth: 760,
                        height: 'auto',
                        borderRadius: 24,
                        objectFit: 'contain',
                        zIndex: 0,
                        opacity: 0.22
                    }}
                />
                <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ paddingTop: 96 }}>
                        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '0 24px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>

                                {/* Left: copy */}
                                <Reveal>
                                    <EyeBrow>Book a Call</EyeBrow>
                                    <h2 style={{
                                        fontFamily: 'var(--font-display)',
                                        fontSize: 'clamp(17px, 2.8vw, 27px)',
                                        fontWeight: 700, letterSpacing: '0px',
                                        color: C.textPrimary, margin: '0 0 18px', lineHeight: 1.15,
                                    }}>
                                        Schedule a personalised<br />30-minute demo.
                                    </h2>
                                    <p style={{
                                        fontSize: 15, color: C.textSecond, lineHeight: 1.75, margin: '0 0 32px',
                                    }}>
                                        Tell us your use case and we'll tailor the walkthrough — whether you're a
                                        university admissions office, enterprise IT department, or government portal.
                                    </p>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                                        {[
                                            { icon: <Headphones size={15} />, title: 'Personalised walkthrough', sub: 'Tailored to your website and users' },
                                            { icon: <MessageSquare size={15} />, title: 'Live Q&A with the team', sub: 'Ask anything — we\'re not sales bots' },
                                            { icon: <Zap size={15} />, title: 'Setup guidance included', sub: 'We\'ll help you install it live' },
                                            { icon: <Calendar size={15} />, title: 'Flexible scheduling', sub: 'Mon–Fri, 9 am–5 pm PKT' },
                                        ].map(({ icon, title, sub }) => (
                                            <div key={title} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                                                <div style={{
                                                    padding: 8, borderRadius: 9,
                                                    background: C.white, border: `1px solid ${C.border}`,
                                                    color: C.black, display: 'flex', flexShrink: 0,
                                                }}>
                                                    {icon}
                                                </div>
                                                <div>
                                                    <p style={{ fontSize: 13.5, fontWeight: 600, color: C.textPrimary, margin: '0 0 2px' }}>{title}</p>
                                                    <p style={{ fontSize: 12.5, color: C.textMuted, margin: 0 }}>{sub}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </Reveal>

                                {/* Right: form */}
                                <Reveal delay={0.15}>
                                    <div style={{
                                        background: C.white,
                                        border: `1px solid ${C.border}`,
                                        borderRadius: 18, overflow: 'hidden',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                                    }}>
                                        {/* Form header */}
                                        <div style={{
                                            padding: '20px 28px',
                                            borderBottom: `1px solid ${C.border}`,
                                            background: C.surfaceAlt,
                                            display: 'flex', alignItems: 'center', gap: 12,
                                        }}>
                                            <div style={{
                                                padding: 9, borderRadius: 10,
                                                background: C.white, border: `1px solid ${C.border}`,
                                                color: C.black, display: 'flex',
                                            }}>
                                                <Calendar size={16} />
                                            </div>
                                            <div>
                                                <h3 style={{
                                                    fontFamily: 'var(--font-display)',
                                                    fontSize: 15, fontWeight: 700,
                                                    color: C.textPrimary, margin: '0 0 3px',
                                                    letterSpacing: '1px',
                                                }}>
                                                    Book your demo slot
                                                </h3>
                                                <p style={{ fontSize: 12.5, color: C.textSecond, margin: 0 }}>
                                                    30 minutes · Free · No commitment
                                                </p>
                                            </div>
                                        </div>
                                        <ScheduleForm />
                                    </div>
                                </Reveal>
                            </div>
                        </div>
                    </div>

                    <div style={{ padding: '72px 0 96px' }}>
                        <Reveal>
                            <div style={{
                                textAlign: 'center', maxWidth: 640, margin: '0 auto',
                            }}>
                                <EyeBrow>Ready to Start?</EyeBrow>
                                <h2 style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 'clamp(17px, 2.8vw, 27px)',
                                    fontWeight: 700, letterSpacing: '0px',
                                    color: C.textPrimary, margin: '0 0 14px',
                                }}>
                                    Not ready for a call yet?
                                </h2>
                                <p style={{
                                    fontSize: 15, color: C.textSecond, lineHeight: 1.7, margin: '0 0 36px',
                                }}>
                                    Start a 14-day free trial. No credit card. No setup fee.
                                    Have a working voice assistant on your website in 5 minutes.
                                </p>
                                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                                    <button style={{
                                        display: 'inline-flex', alignItems: 'center', gap: 8,
                                        padding: '13px 28px', background: C.white, color: C.textPrimary, border: `1px solid ${C.black}`,
                                        borderRadius: 10,
                                        fontSize: 14, fontWeight: 600,
                                        cursor: 'pointer', fontFamily: 'var(--font-body)',
                                        boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
                                        transition: 'background 0.14s, transform 0.14s',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.background = C.surfaceAlt; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.transform = 'translateY(0)'; }}
                                    >
                                        Start Free Trial <ArrowRight size={15} />
                                    </button>
                                    <button style={{
                                        display: 'inline-flex', alignItems: 'center', gap: 8,
                                        padding: '13px 22px', background: C.white, color: C.textPrimary,
                                        border: `1px solid ${C.border}`, borderRadius: 10,
                                        fontSize: 14, fontWeight: 500,
                                        cursor: 'pointer', fontFamily: 'var(--font-body)',
                                        transition: 'background 0.14s, border-color 0.14s',
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.background = C.surfaceAlt; e.currentTarget.style.borderColor = C.border; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.borderColor = C.border; }}
                                    >
                                        View Pricing
                                    </button>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 22, flexWrap: 'wrap' }}>
                                    {['14-day free trial', 'No credit card', 'Cancel anytime'].map(t => (
                                        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: C.textMuted }}>
                                            <CheckCircle size={13} color={C.green} /> {t}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

        </div>
    );
}

// tiny icon not in lucide-react set used above
const BarChart = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
    </svg>
);




