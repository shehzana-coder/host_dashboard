import React, { useState } from 'react';
import {
    Palette, Settings, Code, Eye, Save, Copy,
    Volume2, Mic, Type, MapPin, CheckCircle
} from 'lucide-react';

/* ── Shared token object — single source of truth ───────────────────────── */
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
    radiusLg: 14,
};

const PluginSettings = () => {
    const [activeTab, setActiveTab] = useState('appearance');
    const [showPreview, setShowPreview] = useState(true);
    const [copied, setCopied] = useState(false);

    const [appearance, setAppearance] = useState({
        position: 'bottom-right',
        primaryColor: '#2563EB',
        accentColor: '#60A5FA',
        textColor: '#FFFFFF',
        iconStyle: 'default',
        size: 'medium',
        animation: 'slide',
        greetingMessage: 'Hi! How can I help you today?',
        logo: null,
    });

    const [functional, setFunctional] = useState({
        voiceInput: true,
        textInput: true,
        voiceFeedback: true,
        voiceSelection: 'female-1',
        showTranscript: true,
        autoOpen: false,
    });

    const embedCode = `<!-- Voice AI Assistant Widget -->
<script>
  (function(w,d,s,o,f,js,fjs){
    w['VoiceAI']=o;w[o]=w[o]||function(){(w[o].q=w[o].q||[]).push(arguments)};
    js=d.createElement(s),fjs=d.getElementsByTagName(s)[0];
    js.id=o;js.src=f;js.async=1;fjs.parentNode.insertBefore(js,fjs);
  }(window,document,'script','vai','https://cdn.voiceai.com/widget.js'));

  vai('init', {
    apiKey:       'your_api_key_here',
    position:     '${appearance.position}',
    primaryColor: '${appearance.primaryColor}',
    autoOpen:     ${functional.autoOpen}
  });
</script>`;

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const positions = [
        { value: 'bottom-left', label: 'Bottom Left', icon: '↙' },
        { value: 'bottom-right', label: 'Bottom Right', icon: '↘' },
        { value: 'top-left', label: 'Top Left', icon: '↖' },
        { value: 'top-right', label: 'Top Right', icon: '↗' },
    ];

    const voices = [
        { value: 'female-1', label: 'Female Voice 1 (Natural)' },
        { value: 'female-2', label: 'Female Voice 2 (Professional)' },
        { value: 'male-1', label: 'Male Voice 1 (Friendly)' },
        { value: 'male-2', label: 'Male Voice 2 (Authoritative)' },
    ];

    const tabs = [
        { id: 'appearance', label: 'Appearance', icon: Palette },
        { id: 'functional', label: 'Functional', icon: Settings },
        { id: 'integration', label: 'Integration', icon: Code },
    ];

    /* ── Reusable sub-components ─────────────────────────────────────────── */
    const SectionCard = ({ children, style = {} }) => (
        <div className="linear-card" style={{ padding: 24, ...style }}>{children}</div>
    );

    const SectionTitle = ({ icon: Icon, children }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <div style={{
                padding: 7, borderRadius: 8,
                background: t.blue50, border: `1px solid ${t.blue200}`,
                color: t.blue, display: 'flex'
            }}>
                <Icon size={14} />
            </div>
            <span style={{ fontSize: 14, fontWeight: 700, color: t.textPrimary, fontFamily: 'var(--font-display)' }}>
                {children}
            </span>
        </div>
    );

    const FieldLabel = ({ children }) => (
        <label style={{
            display: 'block', fontSize: 12, fontWeight: 600,
            color: t.textSecond, marginBottom: 8,
            letterSpacing: '0.01em'
        }}>
            {children}
        </label>
    );

    const TextInput = ({ value, onChange, defaultValue, readOnly, mono }) => (
        <input
            type="text"
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            readOnly={readOnly}
            style={{
                width: '100%', flex: 1,
                padding: '9px 13px',
                background: t.surface,
                border: t.border,
                borderRadius: t.radiusSm,
                fontSize: mono ? 12.5 : 13.5,
                fontFamily: mono ? 'var(--font-mono)' : 'var(--font-body)',
                color: t.textPrimary,
                outline: 'none',
                boxSizing: 'border-box',
                transition: 'border-color 0.13s'
            }}
            onFocus={e => e.target.style.borderColor = t.blue300}
            onBlur={e => e.target.style.borderColor = t.borderColor}
        />
    );

    /* Toggle switch */
    const Toggle = ({ checked, onChange }) => (
        <label style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', cursor: 'pointer' }}>
            <input
                type="checkbox"
                checked={checked}
                onChange={onChange}
                style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
            />
            <div style={{
                width: 36, height: 20, borderRadius: 999,
                background: checked ? t.blue : 'rgba(125,211,252,0.12)',
                position: 'relative',
                transition: 'background 0.2s',
                border: `1px solid ${checked ? t.blue : 'rgba(125,211,252,0.18)'}`
            }}>
                <div style={{
                    position: 'absolute',
                    top: 2, left: checked ? 17 : 2,
                    width: 14, height: 14,
                    borderRadius: '50%',
                    background: '#fff',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
                    transition: 'left 0.18s cubic-bezier(0.22,1,0.36,1)'
                }} />
            </div>
        </label>
    );

    /* Icon button (copy etc.) */
    const IconBtn = ({ onClick, children }) => (
        <button
            onClick={onClick}
            style={{
                padding: '8px 10px', display: 'flex', alignItems: 'center',
                background: t.white, border: t.border,
                borderRadius: t.radiusSm, cursor: 'pointer', color: t.textSecond,
                transition: 'background 0.13s, color 0.13s, border-color 0.13s'
            }}
            onMouseEnter={e => {
                e.currentTarget.style.background = t.blue50;
                e.currentTarget.style.color = t.blue;
                e.currentTarget.style.borderColor = t.blue200;
            }}
            onMouseLeave={e => {
                e.currentTarget.style.background = t.white;
                e.currentTarget.style.color = t.textSecond;
                e.currentTarget.style.borderColor = t.borderColor;
            }}
        >
            {children}
        </button>
    );

    return (
        <div className="animate-in" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>

            {/* ── Page Header ─────────────────────────────────────────────── */}
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, paddingTop: 8 }}>
                <div>
                    <h1 style={{
                        fontSize: 26, fontWeight: 700, margin: '0 0 6px',
                        fontFamily: 'var(--font-display)',
                        color: t.textPrimary, letterSpacing: '-0.03em'
                    }}>
                        Plugin Settings
                    </h1>
                    <p style={{ fontSize: 14, color: t.textSecond, margin: 0, lineHeight: 1.6 }}>
                        Configure your voice AI assistant widget
                    </p>
                </div>

                <div style={{ display: 'flex', gap: 10 }}>
                    {/* Toggle preview — ghost */}
                    <button
                        onClick={() => setShowPreview(v => !v)}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 7,
                            padding: '8px 16px',
                            background: t.white, border: t.border,
                            borderRadius: t.radiusSm,
                            fontSize: 12.5, fontWeight: 500,
                            color: t.textSecond, cursor: 'pointer',
                            fontFamily: 'var(--font-body)',
                            transition: 'background 0.13s, color 0.13s'
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(125,211,252,0.06)'; e.currentTarget.style.color = '#e0f2fe'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = t.white; e.currentTarget.style.color = t.textSecond; }}
                    >
                        <Eye size={14} />
                        {showPreview ? 'Hide' : 'Show'} Preview
                    </button>

                    {/* Save — blue CTA */}
                    <button
                        style={{
                            display: 'flex', alignItems: 'center', gap: 7,
                            padding: '8px 18px',
                            background: t.blue, color: '#fff',
                            border: 'none', borderRadius: t.radiusSm,
                            fontSize: 12.5, fontWeight: 600,
                            cursor: 'pointer', fontFamily: 'var(--font-body)',
                            boxShadow: '0 1px 3px rgba(37,99,235,0.25)',
                            transition: 'background 0.13s, transform 0.13s'
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#1D4ED8'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = t.blue; e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                        <Save size={14} />
                        Save Changes
                    </button>
                </div>
            </div>

            {/* ── Tab Bar ─────────────────────────────────────────────────── */}
            <div style={{
                display: 'flex', gap: 4,
                padding: 4,
                background: t.surface,
                border: t.border,
                borderRadius: t.radius,
                width: 'fit-content'
            }}>
                {tabs.map(tab => {
                    const active = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: 7,
                                padding: '7px 16px',
                                borderRadius: t.radiusSm,
                                fontSize: 13, fontWeight: active ? 600 : 500,
                                cursor: 'pointer',
                                border: active ? `1px solid ${t.blue200}` : '1px solid transparent',
                                background: active ? t.blue50 : 'transparent',
                                color: active ? t.blue : t.textSecond,
                                fontFamily: 'var(--font-body)',
                                transition: 'all 0.14s',
                                whiteSpace: 'nowrap'
                            }}
                            onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'rgba(125,211,252,0.06)'; e.currentTarget.style.color = '#e0f2fe'; } }}
                            onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = t.textSecond; } }}
                        >
                            <tab.icon size={13} />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* ── Content + Preview grid ──────────────────────────────────── */}
            <div style={{ display: 'grid', gridTemplateColumns: showPreview ? '1fr 300px' : '1fr', gap: 20 }}>

                {/* ── Left: Settings panels ──────────────────────────────── */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

                    {/* APPEARANCE TAB */}
                    {activeTab === 'appearance' && (<>

                        {/* Widget Position */}
                        <SectionCard>
                            <SectionTitle icon={MapPin}>Widget Position</SectionTitle>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                                {positions.map(pos => {
                                    const sel = appearance.position === pos.value;
                                    return (
                                        <button
                                            key={pos.value}
                                            onClick={() => setAppearance({ ...appearance, position: pos.value })}
                                            style={{
                                                padding: '16px 12px',
                                                borderRadius: t.radiusSm,
                                                border: sel ? `2px solid ${t.blue200}` : `2px solid ${t.borderColor}`,
                                                background: sel ? t.blue50 : t.surface,
                                                cursor: 'pointer',
                                                textAlign: 'left',
                                                transition: 'all 0.14s'
                                            }}
                                            onMouseEnter={e => { if (!sel) { e.currentTarget.style.borderColor = 'rgba(56,189,248,0.40)'; e.currentTarget.style.background = 'rgba(14,165,233,0.06)'; } }}
                                            onMouseLeave={e => { if (!sel) { e.currentTarget.style.borderColor = t.borderColor; e.currentTarget.style.background = t.surface; } }}
                                        >
                                            <div style={{ fontSize: 22, marginBottom: 6 }}>{pos.icon}</div>
                                            <div style={{ fontSize: 13, fontWeight: 500, color: sel ? t.blue : t.textPrimary }}>{pos.label}</div>
                                        </button>
                                    );
                                })}
                            </div>
                        </SectionCard>

                        {/* Color Scheme */}
                        <SectionCard>
                            <SectionTitle icon={Palette}>Color Scheme</SectionTitle>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                                {[
                                    { label: 'Primary Color', key: 'primaryColor' },
                                    { label: 'Accent Color', key: 'accentColor' },
                                    { label: 'Text Color', key: 'textColor' },
                                ].map(({ label, key }) => (
                                    <div key={key}>
                                        <FieldLabel>{label}</FieldLabel>
                                        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                                            <input
                                                type="color"
                                                value={appearance[key]}
                                                onChange={e => setAppearance({ ...appearance, [key]: e.target.value })}
                                                style={{
                                                    width: 44, height: 36,
                                                    border: t.border, borderRadius: 7,
                                                    cursor: 'pointer', padding: 2,
                                                    background: t.surface
                                                }}
                                            />
                                            <TextInput
                                                value={appearance[key]}
                                                onChange={e => setAppearance({ ...appearance, [key]: e.target.value })}
                                                mono
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </SectionCard>

                        {/* Messages & Branding */}
                        <SectionCard>
                            <SectionTitle icon={Settings}>Messages & Branding</SectionTitle>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                {[
                                    { label: 'Greeting Message', key: 'greetingMessage', val: appearance.greetingMessage, state: true },
                                    { label: 'Microphone Button Tooltip', def: 'Click to speak' },
                                    { label: 'Placeholder Text', def: 'Type or speak your question...' },
                                    { label: 'Loading Message', def: 'Thinking...' },
                                ].map(({ label, key, val, def, state }) => (
                                    <div key={label}>
                                        <FieldLabel>{label}</FieldLabel>
                                        <TextInput
                                            value={state ? val : undefined}
                                            defaultValue={!state ? def : undefined}
                                            onChange={state ? e => setAppearance({ ...appearance, [key]: e.target.value }) : undefined}
                                        />
                                    </div>
                                ))}
                                <div>
                                    <FieldLabel>Logo / Avatar</FieldLabel>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                        <button
                                            style={{
                                                padding: '8px 16px',
                                                background: t.white, border: t.border,
                                                borderRadius: t.radiusSm,
                                                fontSize: 13, fontWeight: 500,
                                                color: t.textPrimary, cursor: 'pointer',
                                                fontFamily: 'var(--font-body)',
                                                transition: 'background 0.13s, border-color 0.13s, color 0.13s'
                                            }}
                                            onMouseEnter={e => { e.currentTarget.style.background = t.blue50; e.currentTarget.style.borderColor = t.blue200; e.currentTarget.style.color = t.blue; }}
                                            onMouseLeave={e => { e.currentTarget.style.background = t.white; e.currentTarget.style.borderColor = t.borderColor; e.currentTarget.style.color = t.textPrimary; }}
                                        >
                                            Upload Logo
                                        </button>
                                        <span style={{ fontSize: 12, color: t.textMuted }}>PNG or SVG, max 200 KB</span>
                                    </div>
                                </div>
                            </div>
                        </SectionCard>
                    </>)}

                    {/* FUNCTIONAL TAB */}
                    {activeTab === 'functional' && (<>

                        <SectionCard>
                            <SectionTitle icon={Volume2}>Voice Settings</SectionTitle>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                {[
                                    { id: 'voiceInput', label: 'Voice Input', sub: 'Allow users to speak queries', icon: Mic },
                                    { id: 'textInput', label: 'Text Input', sub: 'Allow users to type queries', icon: Type },
                                    { id: 'voiceFeedback', label: 'Voice Feedback (TTS)', sub: 'Play audio responses', icon: Volume2 },
                                ].map(item => (
                                    <div key={item.id} style={{
                                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                        padding: '13px 16px',
                                        background: t.surface, border: t.border,
                                        borderRadius: t.radiusSm,
                                        transition: 'border-color 0.13s'
                                    }}
                                        onMouseEnter={e => e.currentTarget.style.borderColor = '#D1D5DB'}
                                        onMouseLeave={e => e.currentTarget.style.borderColor = t.borderColor}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                            {/* Blue icon chip — accent */}
                                            <div style={{
                                                padding: 7, borderRadius: 8,
                                                background: t.blue50, border: `1px solid ${t.blue200}`,
                                                color: t.blue, display: 'flex'
                                            }}>
                                                <item.icon size={14} />
                                            </div>
                                            <div>
                                                <p style={{ fontSize: 13.5, fontWeight: 500, color: t.textPrimary, margin: '0 0 2px' }}>{item.label}</p>
                                                <p style={{ fontSize: 12, color: t.textMuted, margin: 0 }}>{item.sub}</p>
                                            </div>
                                        </div>
                                        <Toggle
                                            checked={functional[item.id]}
                                            onChange={e => setFunctional({ ...functional, [item.id]: e.target.checked })}
                                        />
                                    </div>
                                ))}

                                {/* Voice selector */}
                                <div style={{ marginTop: 8 }}>
                                    <FieldLabel>Voice Selection</FieldLabel>
                                    <select
                                        value={functional.voiceSelection}
                                        onChange={e => setFunctional({ ...functional, voiceSelection: e.target.value })}
                                        style={{
                                            width: '100%', padding: '9px 13px',
                                            background: t.surface, border: t.border,
                                            borderRadius: t.radiusSm,
                                            fontSize: 13.5, color: t.textPrimary,
                                            fontFamily: 'var(--font-body)',
                                            outline: 'none', cursor: 'pointer',
                                            transition: 'border-color 0.13s'
                                        }}
                                        onFocus={e => e.target.style.borderColor = t.blue300}
                                        onBlur={e => e.target.style.borderColor = t.borderColor}
                                    >
                                        {voices.map(v => (
                                            <option key={v.value} value={v.value}>{v.label}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </SectionCard>

                        <SectionCard>
                            <SectionTitle icon={Settings}>Behaviour Settings</SectionTitle>
                            <div style={{
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                padding: '13px 16px',
                                background: t.surface, border: t.border,
                                borderRadius: t.radiusSm
                            }}>
                                <div>
                                    <p style={{ fontSize: 13.5, fontWeight: 500, color: t.textPrimary, margin: '0 0 2px' }}>Show Transcript</p>
                                    <p style={{ fontSize: 12, color: t.textMuted, margin: 0 }}>Display text alongside audio</p>
                                </div>
                                <Toggle
                                    checked={functional.showTranscript}
                                    onChange={e => setFunctional({ ...functional, showTranscript: e.target.checked })}
                                />
                            </div>
                        </SectionCard>
                    </>)}

                    {/* INTEGRATION TAB */}
                    {activeTab === 'integration' && (<>

                        <SectionCard>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <div style={{ padding: 7, borderRadius: 8, background: t.blue50, border: `1px solid ${t.blue200}`, color: t.blue, display: 'flex' }}>
                                        <Code size={14} />
                                    </div>
                                    <span style={{ fontSize: 14, fontWeight: 700, color: t.textPrimary, fontFamily: 'var(--font-display)' }}>
                                        Installation Code
                                    </span>
                                </div>
                                {/* Copy code — blue on copy */}
                                <button
                                    onClick={() => copyToClipboard(embedCode)}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 7,
                                        padding: '7px 14px',
                                        background: copied ? t.blue50 : t.white,
                                        border: copied ? `1px solid ${t.blue200}` : t.border,
                                        color: copied ? t.blue : t.textSecond,
                                        borderRadius: t.radiusSm,
                                        fontSize: 12, fontWeight: 600,
                                        cursor: 'pointer', fontFamily: 'var(--font-body)',
                                        transition: 'all 0.14s'
                                    }}
                                    onMouseEnter={e => { if (!copied) { e.currentTarget.style.background = t.blue50; e.currentTarget.style.borderColor = t.blue200; e.currentTarget.style.color = t.blue; } }}
                                    onMouseLeave={e => { if (!copied) { e.currentTarget.style.background = t.white; e.currentTarget.style.borderColor = t.borderColor; e.currentTarget.style.color = t.textSecond; } }}
                                >
                                    {copied ? <CheckCircle size={13} /> : <Copy size={13} />}
                                    {copied ? 'Copied!' : 'Copy Code'}
                                </button>
                            </div>

                            {/* Code block */}
                            <div style={{
                                background: '#081526',
                                border: t.border,
                                borderRadius: t.radiusSm,
                                padding: '16px 20px',
                                overflowX: 'auto'
                            }}>
                                <pre style={{
                                    margin: 0,
                                    fontSize: 12.5, lineHeight: 1.7,
                                    color: '#7dd3fc',
                                    fontFamily: 'var(--font-mono)',
                                    whiteSpace: 'pre'
                                }}>
                                    <code>{embedCode}</code>
                                </pre>
                            </div>
                            <p style={{ fontSize: 11, color: t.textMuted, margin: '12px 0 0', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                Paste before the closing &lt;/body&gt; tag on your website
                            </p>
                        </SectionCard>

                        <SectionCard>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                                <div style={{ padding: 7, borderRadius: 8, background: t.blue50, border: `1px solid ${t.blue200}`, color: t.blue, display: 'flex' }}>
                                    <Settings size={14} />
                                </div>
                                <span style={{ fontSize: 14, fontWeight: 700, color: t.textPrimary, fontFamily: 'var(--font-display)' }}>
                                    API Credentials
                                </span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                {[
                                    { label: 'API Key', value: 'vai_sk_1234567890abcdef1234567890abcdef' },
                                    { label: 'Widget ID', value: 'widget_abc123xyz789' },
                                ].map(({ label, value }) => (
                                    <div key={label}>
                                        <FieldLabel>{label}</FieldLabel>
                                        <div style={{ display: 'flex', gap: 8 }}>
                                            <input
                                                type="text"
                                                value={value}
                                                readOnly
                                                style={{
                                                    flex: 1, padding: '9px 13px',
                                                    background: t.surface, border: t.border,
                                                    borderRadius: t.radiusSm,
                                                    fontSize: 12.5, color: t.textSecond,
                                                    fontFamily: 'var(--font-mono)',
                                                    outline: 'none'
                                                }}
                                            />
                                            <IconBtn onClick={() => copyToClipboard(value)}>
                                                <Copy size={14} />
                                            </IconBtn>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </SectionCard>
                    </>)}
                </div>

                {/* ── Right: Live Preview ─────────────────────────────────── */}
                {showPreview && (
                    <div style={{ position: 'sticky', top: 24, alignSelf: 'start' }}>
                        <div className="linear-card" style={{ padding: 22 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                                <div style={{ padding: 7, borderRadius: 8, background: t.blue50, border: `1px solid ${t.blue200}`, color: t.blue, display: 'flex' }}>
                                    <Eye size={14} />
                                </div>
                                <span style={{ fontSize: 14, fontWeight: 700, color: t.textPrimary, fontFamily: 'var(--font-display)' }}>
                                    Live Preview
                                </span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

                                {/* Desktop */}
                                <PreviewDevice label="Desktop">
                                    <div style={{
                                        width: '100%', height: 110,
                                        background: '#0c1a2e',
                                        border: t.border,
                                        borderRadius: t.radiusSm,
                                        overflow: 'hidden', position: 'relative'
                                    }}>
                                        {/* Browser bar */}
                                        <div style={{ height: 18, background: '#0e2240', borderBottom: t.border, display: 'flex', alignItems: 'center', padding: '0 8px', gap: 4 }}>
                                            {['#F87171', '#FBBF24', '#34D399'].map((c, i) => (
                                                <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: c, opacity: 0.7 }} />
                                            ))}
                                            <div style={{ flex: 1, margin: '0 8px', height: 8, background: 'rgba(125,211,252,0.1)', borderRadius: 4 }} />
                                        </div>
                                        {/* Page chrome */}
                                        <div style={{ padding: 8, display: 'flex', gap: 8 }}>
                                            <div style={{ width: 36, height: 56, background: 'rgba(125,211,252,0.08)', borderRadius: 4 }} />
                                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
                                                <div style={{ height: 7, background: 'rgba(125,211,252,0.12)', borderRadius: 3, width: '50%' }} />
                                                <div style={{ height: 7, background: 'rgba(125,211,252,0.07)', borderRadius: 3, width: '75%' }} />
                                                <div style={{ height: 7, background: 'rgba(125,211,252,0.07)', borderRadius: 3, width: '60%' }} />
                                            </div>
                                        </div>
                                        <WidgetDot position={appearance.position} color={appearance.primaryColor} size={28} topOffset={18} />
                                    </div>
                                </PreviewDevice>

                                {/* Mobile */}
                                <PreviewDevice label="Mobile">
                                    <div style={{
                                        width: 90, height: 160,
                                        background: '#0e2240',
                                        borderRadius: 14, padding: 4,
                                        border: `2px solid ${t.borderColor}`,
                                        margin: '0 auto', position: 'relative', overflow: 'hidden'
                                    }}>
                                        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 28, height: 10, background: 'rgba(125,211,252,0.1)', borderRadius: '0 0 8px 8px', zIndex: 10 }} />
                                        <div style={{ width: '100%', height: '100%', background: '#0c1a2e', borderRadius: 10, padding: '14px 8px 8px', overflow: 'hidden', position: 'relative' }}>
                                            {[50, 100, 75, 90, 60].map((w, i) => (
                                                <div key={i} style={{ height: 6, background: i === 0 ? 'rgba(125,211,252,0.12)' : 'rgba(125,211,252,0.07)', borderRadius: 3, width: `${w}%`, marginBottom: 5 }} />
                                            ))}
                                            <WidgetDot position={appearance.position} color={appearance.primaryColor} size={22} topOffset={0} />
                                        </div>
                                    </div>
                                </PreviewDevice>

                            </div>

                            {/* Position label */}
                            <div style={{
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                marginTop: 18, padding: '8px 14px',
                                background: t.surface, border: t.border,
                                borderRadius: t.radiusSm
                            }}>
                                <span style={{ fontSize: 11, fontWeight: 600, color: t.textMuted, textTransform: 'uppercase', letterSpacing: '0.07em' }}>Position</span>
                                <span style={{
                                    fontSize: 11, fontWeight: 700,
                                    fontFamily: 'var(--font-mono)',
                                    color: t.blue,
                                    background: t.blue50,
                                    border: `1px solid ${t.blue200}`,
                                    borderRadius: 999, padding: '2px 9px'
                                }}>
                                    {appearance.position}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

/* ── Preview sub-components ─────────────────────────────────────────────── */
const PreviewDevice = ({ label, children }) => (
    <div>
        <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(186,230,253,0.65)', textTransform: 'uppercase', letterSpacing: '0.07em', margin: '0 0 8px' }}>
            {label}
        </p>
        {children}
    </div>
);

const WidgetDot = ({ position, color, size, topOffset }) => {
    const pos = {
        'bottom-right': { bottom: 6, right: 6 },
        'bottom-left': { bottom: 6, left: 6 },
        'top-right': { top: topOffset + 6, right: 6 },
        'top-left': { top: topOffset + 6, left: 6 },
    }[position] ?? { bottom: 6, right: 6 };

    return (
        <div style={{
            position: 'absolute', ...pos,
            width: size, height: size,
            borderRadius: '50%',
            background: color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 2px 8px ${color}55`
        }}>
            <Mic size={size * 0.45} color="#fff" />
        </div>
    );
};

export default PluginSettings;