import React, { useState } from 'react';
import { Save, Globe, Shield, EyeOff, CheckCircle } from 'lucide-react';

/* ── Shared tokens ───────────────────────────────────────────────────────── */
const t = {
    white: '#0c1a2e',
    surface: '#0e2240',
    border: '1px solid rgba(125,211,252,0.18)',
    borderColor: 'rgba(125,211,252,0.18)',
    blue: '#0ea5e9',
    blue50: 'rgba(14,165,233,0.10)',
    blue100: 'rgba(14,165,233,0.08)',
    blue200: 'rgba(56,189,248,0.25)',
    blue300: 'rgba(56,189,248,0.40)',
    textPrimary: '#ffffff',
    textSecond: '#e0f2fe',
    textMuted: 'rgba(186,230,253,0.65)',
    radius: 12,
    radiusSm: 8,
};

const ScrapingPermissions = () => {
    const [permissions, setPermissions] = useState({
        allowedDomains: 'example.edu\nportal.example.edu',
        disallowedPaths: '/admin/*\n/private/users/*',
    });
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        console.log('Sending configuration to Admin Dashboard:', permissions);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="animate-in" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 28 }}>

            {/* ── Page Header ─────────────────────────────────────────────── */}
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, paddingTop: 8 }}>
                <div>
                    <h1 style={{
                        fontSize: 26, fontWeight: 700, margin: '0 0 6px',
                        fontFamily: 'var(--font-display)',
                        color: t.textPrimary, letterSpacing: '-0.03em'
                    }}>
                        Scraping Permissions
                    </h1>
                    <p style={{ fontSize: 14, color: t.textSecond, margin: 0, lineHeight: 1.6 }}>
                        Configure access controls and exclusion rules for web crawlers.
                    </p>
                </div>

                {/* Save — blue CTA, green when saved */}
                <button
                    onClick={handleSave}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 8,
                        padding: '9px 20px',
                        background: saved ? '#10B981' : t.blue,
                        color: '#fff',
                        border: 'none', borderRadius: t.radiusSm,
                        fontSize: 12.5, fontWeight: 600,
                        cursor: 'pointer', fontFamily: 'var(--font-body)',
                        boxShadow: saved
                            ? '0 1px 3px rgba(16,185,129,0.30)'
                            : '0 1px 3px rgba(37,99,235,0.25)',
                        transition: 'background 0.2s, box-shadow 0.2s, transform 0.13s'
                    }}
                    onMouseEnter={e => { if (!saved) { e.currentTarget.style.background = '#38bdf8'; e.currentTarget.style.transform = 'translateY(-1px)'; } }}
                    onMouseLeave={e => { if (!saved) { e.currentTarget.style.background = t.blue; e.currentTarget.style.transform = 'translateY(0)'; } }}
                >
                    {saved
                        ? <CheckCircle size={14} />
                        : <Save size={14} />
                    }
                    {saved ? 'Saved to Dashboard!' : 'Save Configuration'}
                </button>
            </div>

            {/* ── Access Control Card ─────────────────────────────────────── */}
            <div className="linear-card" style={{ padding: 28 }}>

                {/* Card header */}
                <div style={{
                    display: 'flex', alignItems: 'flex-start', gap: 14,
                    paddingBottom: 22, marginBottom: 24,
                    borderBottom: t.border
                }}>
                    {/* Blue accent icon chip */}
                    <div style={{
                        padding: 9, borderRadius: t.radiusSm,
                        background: t.blue50,
                        border: `1px solid ${t.blue200}`,
                        color: t.blue, display: 'flex', flexShrink: 0
                    }}>
                        <Shield size={17} />
                    </div>
                    <div>
                        <h3 style={{
                            fontSize: 15, fontWeight: 700,
                            color: t.textPrimary, margin: '0 0 4px',
                            fontFamily: 'var(--font-display)'
                        }}>
                            Access Control Rules
                        </h3>
                        <p style={{ fontSize: 13, color: t.textSecond, margin: 0, lineHeight: 1.5 }}>
                            Define which websites and paths are permitted or restricted.
                        </p>
                    </div>
                </div>

                {/* Two-column textarea grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

                    {/* Allowed Domains */}
                    <TextareaField
                        label="Allowed Domains"
                        icon={Globe}
                        iconColor={t.blue}
                        value={permissions.allowedDomains}
                        onChange={v => setPermissions({ ...permissions, allowedDomains: v })}
                        placeholder={'example.com\nsub.example.com'}
                        hint="One domain per line."
                        accentColor={t.blue}
                    />

                    {/* Disallowed Paths */}
                    <TextareaField
                        label="Disallowed Paths"
                        icon={EyeOff}
                        iconColor="#EF4444"
                        value={permissions.disallowedPaths}
                        onChange={v => setPermissions({ ...permissions, disallowedPaths: v })}
                        placeholder={'/admin/*\n/login'}
                        hint="Supports glob patterns (*)."
                        accentColor="#EF4444"
                        accentBg="rgba(239,68,68,0.06)"
                        accentBorder="rgba(239,68,68,0.20)"
                    />

                </div>

                {/* Footer info row */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    marginTop: 24, padding: '12px 16px',
                    background: t.surface, border: t.border,
                    borderRadius: t.radiusSm
                }}>
                    <div style={{
                        width: 6, height: 6, borderRadius: '50%',
                        background: '#10B981',
                        boxShadow: '0 0 0 3px rgba(16,185,129,0.15)',
                        flexShrink: 0
                    }} />
                    <span style={{ fontSize: 12, color: t.textSecond }}>
                        Changes apply to the next scheduled crawl.
                    </span>
                    {/* Blue count chips — accent data */}
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                        <Chip label={`${permissions.allowedDomains.split('\n').filter(Boolean).length} domains`} />
                        <Chip label={`${permissions.disallowedPaths.split('\n').filter(Boolean).length} paths`} color="#EF4444" bg="rgba(239,68,68,0.07)" border="rgba(239,68,68,0.20)" />
                    </div>
                </div>

            </div>

        </div>
    );
};

/* ── TextareaField ────────────────────────────────────────────────────────── */
const TextareaField = ({
    label, icon: Icon, iconColor,
    value, onChange, placeholder, hint,
    accentColor = '#2563EB',
    accentBg = '#EFF6FF',
    accentBorder = '#BFDBFE',
}) => {
    const [focused, setFocused] = useState(false);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* Label row */}
            <label style={{
                display: 'flex', alignItems: 'center', gap: 7,
                fontSize: 11, fontWeight: 700,
                color: 'rgba(186,230,253,0.65)',
                textTransform: 'uppercase', letterSpacing: '0.07em'
            }}>
                <span style={{
                    display: 'flex', padding: 5, borderRadius: 6,
                    background: accentBg,
                    border: `1px solid ${accentBorder}`,
                    color: iconColor
                }}>
                    <Icon size={11} />
                </span>
                {label}
            </label>

            {/* Textarea */}
            <textarea
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
                rows={10}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                style={{
                    width: '100%', resize: 'none',
                    padding: '12px 14px',
                    background: '#0e2240',
                    border: `1px solid ${focused ? accentColor + '60' : 'rgba(125,211,252,0.18)'}`,
                    borderRadius: 10,
                    fontSize: 12.5, lineHeight: 1.8,
                    color: '#ffffff',
                    fontFamily: 'var(--font-mono)',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.15s, box-shadow 0.15s',
                    boxShadow: focused ? `0 0 0 3px ${accentColor}12` : 'none'
                }}
            />

            {/* Hint */}
            <p style={{ fontSize: 11.5, color: 'rgba(186,230,253,0.65)', margin: 0 }}>{hint}</p>
        </div>
    );
};

/* ── Chip ─────────────────────────────────────────────────────────────────── */
const Chip = ({
    label,
    color = '#0ea5e9',
    bg = 'rgba(14,165,233,0.10)',
    border = 'rgba(56,189,248,0.25)',
}) => (
    <span style={{
        fontSize: 11, fontWeight: 700,
        fontFamily: 'var(--font-mono)',
        color, background: bg,
        border: `1px solid ${border}`,
        borderRadius: 999,
        padding: '2px 9px',
        whiteSpace: 'nowrap'
    }}>
        {label}
    </span>
);

export default ScrapingPermissions;