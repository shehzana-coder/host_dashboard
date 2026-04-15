import { SK } from '../../styles/tokens';
import React, { useState } from 'react';
import { Mic, Eye, EyeOff, Check } from 'lucide-react';
import { C } from '../../styles/tokens';

// ── Sky Blue Palette ──────────────────────────────────────────────────────────

/* ── Shared field component ─────────────────────────────────────────────── */
export const Field = ({ label, type = 'text', placeholder, icon: Icon, value, onChange, error, hint }) => {
    const [focused, setFocused] = useState(false);
    const [showPass, setShowPass] = useState(false);
    const isPass = type === 'password';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{
                fontSize: 12, fontWeight: 600,
                color: SK.sky300, letterSpacing: '0.02em',
            }}>
                {label}
            </label>
            <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '0 13px',
                background: focused ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${error ? 'rgba(239,68,68,0.6)' : focused ? SK.sky400 : SK.borderDark}`,
                borderRadius: 9,
                boxShadow: focused
                    ? `0 0 0 3px ${error ? 'rgba(239,68,68,0.12)' : 'rgba(14,165,233,0.15)'}`
                    : 'none',
                transition: 'all 0.15s',
                height: 42,
            }}>
                {Icon && (
                    <Icon
                        size={14}
                        color={focused ? SK.sky400 : SK.textMuted}
                        style={{ flexShrink: 0, transition: 'color 0.15s' }}
                    />
                )}
                <input
                    type={isPass && showPass ? 'text' : type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    style={{
                        flex: 1, border: 'none', outline: 'none',
                        background: 'transparent',
                        fontSize: 13.5, color: SK.textWhite,
                        fontFamily: 'Roboto, sans-serif',
                    }}
                />
                {isPass && (
                    <button
                        type="button"
                        onClick={() => setShowPass(v => !v)}
                        style={{
                            background: 'none', border: 'none', cursor: 'pointer',
                            padding: 2, color: focused ? SK.sky300 : SK.textMuted,
                            display: 'flex', transition: 'color 0.15s',
                        }}
                    >
                        {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                )}
            </div>
            {(error || hint) && (
                <p style={{
                    fontSize: 11.5, margin: 0,
                    color: error ? 'rgba(239,68,68,0.9)' : SK.textMuted,
                }}>{error || hint}</p>
            )}
        </div>
    );
};

/* ── Left brand panel ───────────────────────────────────────────────────── */
export const BrandPanel = () => (
    <div style={{
        width: 420, flexShrink: 0,
        background: `linear-gradient(160deg, ${SK.navy} 0%, ${SK.navyMid} 55%, ${SK.deepNavy} 100%)`,
        borderRight: `1px solid ${SK.borderDark}`,
        display: 'flex', flexDirection: 'column',
        padding: '48px 44px',
        position: 'relative', overflow: 'hidden',
    }}>
        {/* Dot grid */}
        <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `radial-gradient(circle, ${SK.borderDark} 1px, transparent 1px)`,
            backgroundSize: '22px 22px',
            opacity: 0.4, pointerEvents: 'none',
        }} />

        {/* Top-right glow */}
        <div style={{
            position: 'absolute', top: -80, right: -60,
            width: 380, height: 380, borderRadius: '50%',
            background: `radial-gradient(ellipse, ${SK.glowPrimary} 0%, transparent 70%)`,
            pointerEvents: 'none',
        }} />

        {/* Bottom-left accent glow */}
        <div style={{
            position: 'absolute', bottom: -60, left: -40,
            width: 280, height: 280, borderRadius: '50%',
            background: `radial-gradient(ellipse, ${SK.glowAccent} 0%, transparent 70%)`,
            pointerEvents: 'none',
        }} />

        {/* Logo */}
        <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            marginBottom: 'auto', position: 'relative',
        }}>
            <div style={{
                width: 34, height: 34, borderRadius: 10,
                background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                boxShadow: '0 0 16px rgba(14,165,233,0.45)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
                <Mic size={17} color={SK.white} />
            </div>
            <span style={{
                fontSize: 16, fontWeight: 700, color: SK.textWhite,
                fontFamily: 'Roboto, sans-serif', letterSpacing: '-0.02em',
            }}>
                VocalizeWeb
            </span>
        </div>

        {/* Hero text */}
        <div style={{ position: 'relative', marginBottom: 48 }}>
            <h2 style={{
                fontSize: 32, fontWeight: 700, color: SK.textWhite,
                fontFamily: 'Roboto, sans-serif',
                letterSpacing: '-0.04em', lineHeight: 1.15,
                margin: '0 0 16px',
            }}>
                Your AI voice<br />assistant, ready<br />
                <span style={{ color: SK.sky300 }}>to deploy.</span>
            </h2>
            <p style={{
                fontSize: 14.5, color: SK.textSky,
                lineHeight: 1.7, margin: 0, maxWidth: 300,
            }}>
                Embed an intelligent voice interface on any website in minutes.
                Built for institutional reliability.
            </p>
        </div>

        {/* Feature bullets */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, position: 'relative' }}>
            {[
                'Real-time voice & text interactions',
                'Custom knowledge base integration',
                'Live analytics & session logs',
                'One-line integration script',
            ].map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                        width: 18, height: 18, borderRadius: '50%',
                        background: `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)`,
                        boxShadow: '0 0 8px rgba(14,165,233,0.35)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                    }}>
                        <Check size={10} color={SK.white} strokeWidth={2.5} />
                    </div>
                    <span style={{
                        fontSize: 13.5, color: SK.textSky, fontWeight: 500,
                    }}>{f}</span>
                </div>
            ))}
        </div>

        {/* Bottom sky accent line */}
        <div style={{
            position: 'absolute', bottom: 0, left: 44, right: 44,
            height: 2, borderRadius: '2px 2px 0 0',
            background: 'linear-gradient(90deg, transparent, #0ea5e9, #38bdf8, transparent)',
            opacity: 0.5,
        }} />
    </div>
);

/* ── Animated loading dots ───────────────────────────────────────────────── */
export const LoadingDots = () => (
    <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        {[0, 1, 2].map(i => (
            <span key={i} style={{
                width: 5, height: 5, borderRadius: '50%',
                background: SK.white,
                animation: 'authPulse 1.2s ease-in-out infinite',
                animationDelay: `${i * 0.2}s`,
            }} />
        ))}
        <style>{`
            @keyframes authPulse {
                0%,100% { opacity: 0.35; transform: scale(0.8); }
                50%      { opacity: 1;    transform: scale(1);   }
            }
            input::placeholder { color: rgba(186,230,253,0.35); }
            input:-webkit-autofill {
                -webkit-box-shadow: 0 0 0px 1000px rgba(14,34,64,0.95) inset !important;
                -webkit-text-fill-color: #e0f2fe !important;
            }
        `}</style>
    </span>
);


