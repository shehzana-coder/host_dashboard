
import React, { useState } from 'react';
import { Mic, Eye, EyeOff, Check } from 'lucide-react';
import { C } from '../../styles/tokens';

/* ── Shared field component ─────────────────────────────────────────────── */
export const Field = ({ label, type = 'text', placeholder, icon: Icon, value, onChange, error, hint }) => {
    const [focused, setFocused] = useState(false);
    const [showPass, setShowPass] = useState(false);
    const isPass = type === 'password';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: C.textSecond, letterSpacing: '0.01em' }}>
                {label}
            </label>
            <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '0 13px',
                background: focused ? C.white : C.surface,
                border: `1px solid ${error ? C.red : focused ? C.borderDark : C.border}`,
                borderRadius: 9,
                boxShadow: focused ? `0 0 0 3px ${error ? 'rgba(0,0,0,0.10)' : 'rgba(0,0,0,0.08)'}` : 'none',
                transition: 'all 0.15s',
                height: 42,
            }}>
                {Icon && <Icon size={14} color={focused ? C.black : C.textMuted} style={{ flexShrink: 0, transition: 'color 0.15s' }} />}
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
                        fontSize: 13.5, color: C.textPrimary,
                        fontFamily: 'var(--font-body)',
                    }}
                />
                {isPass && (
                    <button
                        type="button"
                        onClick={() => setShowPass(v => !v)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, color: C.textMuted, display: 'flex' }}
                    >
                        {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                )}
            </div>
            {(error || hint) && (
                <p style={{ fontSize: 11.5, margin: 0, color: error ? C.red : C.textMuted }}>{error || hint}</p>
            )}
        </div>
    );
};

/* ── Left panel — same for both pages ──────────────────────────────────── */
export const BrandPanel = () => (
    <div style={{
        width: 420, flexShrink: 0,
        background: C.white,
        borderRight: `1px solid ${C.border}`,
        display: 'flex', flexDirection: 'column',
        padding: '48px 44px',
        position: 'relative', overflow: 'hidden',
    }}>
        {/* Subtle dot-grid overlay */}
        <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'radial-gradient(circle, rgba(206,206,206,0.18) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            opacity: 0.22,
            pointerEvents: 'none',
        }} />
        <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: "url('/textures/noise.svg')",
            backgroundRepeat: 'repeat',
            backgroundSize: '240px 240px',
            opacity: 0.08,
            pointerEvents: 'none',
            filter: 'invert(1)',
        }} />

        {/* Top-right glow blob */}
        <div style={{
            position: 'absolute', top: -60, right: -60,
            width: 320, height: 320, borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(206,206,206,0.05) 0%, transparent 70%)',
            pointerEvents: 'none',
        }} />

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'auto', position: 'relative' }}>
            <div style={{
                width: 34, height: 34, borderRadius: 10,
                background: C.surfaceAlt,
                border: `1px solid ${C.border}`,
                boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
                <Mic size={17} color={C.black} />
            </div>
            <span style={{ fontSize: 16, fontWeight: 700, color: C.textPrimary, fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                VocalizeWeb
            </span>
        </div>

        {/* Hero text */}
        <div style={{ position: 'relative', marginBottom: 48 }}>
            <h2 style={{
                fontSize: 32, fontWeight: 700, color: C.textPrimary,
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.04em', lineHeight: 1.15,
                margin: '0 0 16px',
            }}>
                Your AI voice<br />assistant, ready<br />
                <span style={{ color: C.textMuted }}>to deploy.</span>
            </h2>
            <p style={{ fontSize: 14.5, color: C.textSecond, lineHeight: 1.7, margin: 0, maxWidth: 300 }}>
                Embed an intelligent voice interface on any website in minutes. Built for institutional reliability.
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
                        background: C.surfaceAlt,
                        border: `1px solid ${C.border}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                    }}>
                        <Check size={10} color={C.black} strokeWidth={2.5} />
                    </div>
                    <span style={{ fontSize: 13.5, color: C.textSecond, fontWeight: 500 }}>{f}</span>
                </div>
            ))}
        </div>
    </div>
);

/* ── Animated loading dots ───────────────────────────────────────────────── */
export const LoadingDots = () => (
    <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        {[0, 1, 2].map(i => (
            <span key={i} style={{
                width: 5, height: 5, borderRadius: '50%',
                background: 'rgba(0,0,0,0.65)',
                animation: 'authPulse 1.2s ease-in-out infinite',
                animationDelay: `${i * 0.2}s`,
            }} />
        ))}
        <style>{`@keyframes authPulse { 0%,100%{opacity:0.35;transform:scale(0.8)} 50%{opacity:1;transform:scale(1)} }`}</style>
    </span>
);

