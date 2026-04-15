import React, { useState } from 'react';
import { Cpu, Shield, CreditCard, Mail, Save, RotateCcw, Globe, Database, Zap, ChevronDown, ChevronRight, Plus } from 'lucide-react';

const SK = {
  deepNavy: '#081526', navy: '#0c1a2e', navyMid: '#0e2240',
  sky500: '#0ea5e9', sky400: '#38bdf8', sky300: '#7dd3fc',
  borderDark: 'rgba(125,211,252,0.18)', borderMid: 'rgba(125,211,252,0.12)',
  textWhite: '#ffffff', textSky: '#e0f2fe', textMuted: 'rgba(186,230,253,0.65)',
  green: '#10B981', red: '#EF4444', amber: '#F59E0B',
};

const inputStyle = {
  width: '100%', background: 'rgba(8,21,38,0.6)', border: `1px solid rgba(125,211,252,0.18)`,
  borderRadius: 8, color: '#e0f2fe', fontSize: 13, outline: 'none', padding: '8px 12px', boxSizing: 'border-box',
};

const Input = ({ label, placeholder, defaultValue, type = 'text', hint }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <label style={{ fontSize: 12, fontWeight: 600, color: SK.textMuted }}>{label}</label>
    <input type={type} defaultValue={defaultValue} placeholder={placeholder} style={inputStyle} />
    {hint && <p style={{ fontSize: 11, color: SK.textMuted }}>{hint}</p>}
  </div>
);

const Select = ({ label, options, defaultValue }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <label style={{ fontSize: 12, fontWeight: 600, color: SK.textMuted }}>{label}</label>
    <div style={{ position: 'relative' }}>
      <select defaultValue={defaultValue} style={{ ...inputStyle, appearance: 'none', cursor: 'pointer', paddingRight: 28 }}>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', width: 13, height: 13, color: SK.textMuted, pointerEvents: 'none' }} />
    </div>
  </div>
);

const Toggle = ({ label, description, defaultChecked }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
    <div>
      <p style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite }}>{label}</p>
      <p style={{ fontSize: 12, color: SK.textMuted, marginTop: 3, maxWidth: 320 }}>{description}</p>
    </div>
    <div style={{ width: 40, height: 22, borderRadius: 999, padding: 2, cursor: 'pointer', flexShrink: 0, background: defaultChecked ? `linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)` : 'rgba(125,211,252,0.1)', border: `1px solid ${defaultChecked ? SK.sky500 : SK.borderDark}`, transition: 'all 0.2s' }}>
      <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#fff', transform: defaultChecked ? 'translateX(18px)' : 'translateX(0)', transition: 'transform 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.3)' }} />
    </div>
  </div>
);

const Section = ({ title, icon: Icon, isOpen, onToggle, children }) => (
  <div style={{ border: `1px solid ${isOpen ? 'rgba(125,211,252,0.25)' : SK.borderMid}`, borderRadius: 14, overflow: 'hidden', transition: 'border-color 0.2s', background: 'rgba(12,26,46,0.6)' }}>
    <button onClick={onToggle} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', background: 'transparent', border: 'none', cursor: 'pointer', transition: 'background 0.15s' }}
      onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.04)'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ padding: 8, borderRadius: 10, background: 'rgba(14,165,233,0.12)', border: `1px solid rgba(125,211,252,0.2)`, display: 'flex' }}>
          <Icon style={{ width: 16, height: 16, color: SK.sky400 }} />
        </div>
        <span style={{ fontSize: 14, fontWeight: 600, color: SK.textWhite }}>{title}</span>
      </div>
      {isOpen ? <ChevronDown style={{ width: 16, height: 16, color: SK.textMuted }} /> : <ChevronRight style={{ width: 16, height: 16, color: SK.textMuted }} />}
    </button>
    {isOpen && (
      <div style={{ padding: '0 20px 20px', borderTop: `1px solid rgba(125,211,252,0.1)`, paddingTop: 20 }}>
        {children}
      </div>
    )}
  </div>
);

export default function Platform_Configuration() {
  const [openSection, setOpenSection] = useState('general');
  const toggle = (id) => setOpenSection(openSection === id ? null : id);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em', marginBottom: 6 }}>Platform Configuration</h1>
          <p style={{ color: SK.textMuted, fontSize: 13 }}>Global settings for optimal system performance.</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="sky-btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><RotateCcw style={{ width: 13, height: 13 }} /> Discard Changes</button>
          <button className="sky-btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Save style={{ width: 13, height: 13 }} /> Save Configuration</button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Section title="General Settings" icon={Globe} isOpen={openSection === 'general'} onToggle={() => toggle('general')}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Platform Name" defaultValue="Vocalize Admin" />
            <Input label="Support Email" defaultValue="support@vocalize.ai" />
            <Select label="Default Language" options={['English (US)', 'English (UK)', 'Spanish', 'French']} defaultValue="English (US)" />
            <Select label="Timezone" options={['UTC', 'EST', 'PST', 'CET']} defaultValue="UTC" />
          </div>
        </Section>

        <Section title="AI Model Configuration" icon={Cpu} isOpen={openSection === 'ai'} onToggle={() => toggle('ai')}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Select label="STT Model" options={['Whisper v3 (Large)', 'Whisper v2', 'Deepgram Nova']} defaultValue="Whisper v3 (Large)" />
              <Select label="LLM Provider" options={['GPT-4 Turbo', 'Claude 3 Opus', 'Gemini Pro']} defaultValue="GPT-4 Turbo" />
              <Select label="TTS Engine" options={['ElevenLabs Turbo v2', 'OpenAI TTS HD', 'PlayHT']} defaultValue="ElevenLabs Turbo v2" />
            </div>
            <div style={{ borderTop: `1px solid rgba(125,211,252,0.1)`, paddingTop: 20 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite, marginBottom: 16 }}>Model Parameters</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: SK.textMuted, marginBottom: 8 }}>
                    <span>Temperature</span><span style={{ color: SK.sky400 }}>0.7</span>
                  </div>
                  <input type="range" style={{ width: '100%', accentColor: SK.sky500, height: 4 }} />
                </div>
                <Input label="Max Tokens" defaultValue="4096" type="number" />
              </div>
            </div>
          </div>
        </Section>

        <Section title="Service Limits & Quotas" icon={Database} isOpen={openSection === 'limits'} onToggle={() => toggle('limits')}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Default API Rate Limit (req/min)" defaultValue="1000" type="number" hint="Applies to Starter tier" />
            <Input label="Max Concurrent Requests" defaultValue="50" type="number" />
            <Input label="Storage Quota (GB)" defaultValue="10" type="number" />
            <Input label="Max Audio Duration (s)" defaultValue="300" type="number" />
          </div>
        </Section>

        <Section title="Security Settings" icon={Shield} isOpen={openSection === 'security'} onToggle={() => toggle('security')}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select label="API Key Rotation Policy" options={['90 Days', '180 Days', 'Never']} defaultValue="90 Days" />
              <Select label="Session Timeout" options={['30 Minutes', '1 Hour', '4 Hours']} defaultValue="1 Hour" />
            </div>
            <div style={{ borderTop: `1px solid rgba(125,211,252,0.1)`, paddingTop: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Toggle label="Enforce 2FA for Admins" description="Require two-factor authentication for all platform administrators." defaultChecked={true} />
              <Toggle label="IP Whitelist Enforcement" description="Only allow access from configured IP ranges." defaultChecked={false} />
            </div>
          </div>
        </Section>

        <Section title="Email & Notifications" icon={Mail} isOpen={openSection === 'email'} onToggle={() => toggle('email')}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="SMTP Host" defaultValue="smtp.sendgrid.net" />
              <Input label="SMTP Port" defaultValue="587" />
              <Input label="Sender Name" defaultValue="Vocalize Platform" />
              <Input label="Sender Email" defaultValue="noreply@vocalize.ai" />
            </div>
            <div style={{ borderTop: `1px solid rgba(125,211,252,0.1)`, paddingTop: 20 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite, marginBottom: 12 }}>Email Templates</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {['Welcome Email', 'Invoice Receipt', 'Alert Notification'].map(t => (
                  <button key={t} className="sky-btn-ghost" style={{ fontSize: 12 }}>Edit {t}</button>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section title="Payment Gateway" icon={CreditCard} isOpen={openSection === 'payment'} onToggle={() => toggle('payment')}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select label="Primary Gateway" options={['Stripe', 'PayPal', 'Adyen']} defaultValue="Stripe" />
              <Select label="Currency" options={['USD ($)', 'EUR (€)', 'GBP (£)']} defaultValue="USD ($)" />
            </div>
            <div style={{ padding: 16, background: 'rgba(8,21,38,0.6)', border: `1px solid ${SK.borderMid}`, borderRadius: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite }}>Tax Configuration</p>
                <button style={{ fontSize: 12, color: SK.sky400, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}><Plus style={{ width: 12, height: 12 }} /> Add Region</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: SK.textMuted, paddingBottom: 8, borderBottom: `1px solid rgba(125,211,252,0.08)` }}>
                  <span>Region</span><span>Rate (%)</span>
                </div>
                {[['United States', '0% (Sales Tax handled by Stripe)'], ['European Union', '20% (VAT)']].map(([r, v]) => (
                  <div key={r} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: SK.textSky }}>
                    <span>{r}</span><span style={{ color: SK.textMuted }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section title="Feature Flags" icon={Zap} isOpen={openSection === 'features'} onToggle={() => toggle('features')}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Toggle label="Experimental: Real-time Transcription" description="Enable low-latency streaming transcription mode (Beta)." defaultChecked={true} />
            <Toggle label="Experimental: Emotion Detection" description="Analyze user sentiment from audio input." defaultChecked={false} />
            <Toggle label="Legacy API Support" description="Maintain backward compatibility with v1 API endpoints." defaultChecked={true} />
            <Toggle label="Maintenance Mode" description="Put the entire platform into maintenance mode. USE WITH CAUTION." defaultChecked={false} />
          </div>
        </Section>
      </div>
    </div>
  );
}
