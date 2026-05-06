import React, { useState, useEffect } from 'react'
import { Mic, Volume2, User, Bot } from 'lucide-react'

const initialConversations = [
  { id: 1, user: 'How do I upgrade my subscription plan?', ai: 'Navigate to Settings → Subscription and choose your desired tier.', time: '14:32:01', assistant: 'BillingAssist', latency: '162ms' },
  { id: 2, user: 'What are the API rate limits for Pro?', ai: 'Pro allows up to 10,000 requests per minute with burst capacity up to 15,000.', time: '14:31:47', assistant: 'SupportAI v2', latency: '188ms' },
  { id: 3, user: 'Can you reset my two-factor authentication?', ai: "2FA resets require identity verification. I'll connect you with a human agent.", time: '14:31:22', assistant: 'SupportAI v2', latency: '204ms' },
]
const newMessages = [
  { user: 'What is the refund policy?', ai: 'Refunds available within 30 days for annual plans. Monthly plans are non-refundable.', assistant: 'BillingAssist', latency: '145ms' },
  { user: 'How do I add a new team member?', ai: 'Go to Settings → Team → Invite Member and assign a role.', assistant: 'OnboardingBot', latency: '171ms' },
  { user: 'Is there a mobile app?', ai: 'Yes! Available on iOS and Android — search "Vocalize" in your app store.', assistant: 'SalesBot Pro', latency: '138ms' },
]
let msgCounter = 4

export default function LiveInteractions() {
  const [conversations, setConversations] = useState(initialConversations)
  const [playing, setPlaying] = useState(null)

  useEffect(() => {
    const iv = setInterval(() => {
      const t = newMessages[Math.floor(Math.random() * newMessages.length)]
      const now = new Date()
      const time = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`
      setConversations(prev => [{ id: msgCounter++, ...t, time }, ...prev.slice(0, 2)])
    }, 4000)
    return () => clearInterval(iv)
  }, [])

  return (
    <div style={{ background: '#FFFFFF', borderRadius: '20px', border: '1px solid #E5E5E0', padding: '24px' }} className="fade-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <div className="text-title">Live Interactions</div>
          <div className="text-sub">Real-time conversation stream</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#FFFBEB', padding: '5px 12px', borderRadius: '99px', border: '1px solid #F4C84A' }}>
          <span className="status-dot-green pulse" />
          <span style={{ fontSize: '11px', fontWeight: 600, color: '#92600A' }}>Live</span>
        </div>
      </div>

      {/* Show max 3 conversations — no scroll, clean */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {conversations.slice(0, 3).map((c, i) => (
          <div key={c.id} className="fade-in" style={{
            borderRadius: '14px',
            border: `1px solid ${i === 0 ? '#F4C84A' : '#ECECE7'}`,
            background: i === 0 ? '#FFFBEB' : '#F7F7F5',
            padding: '14px',
          }}>
            {/* Row header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: 20, height: 20, borderRadius: '6px', background: '#F1F1EC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Bot size={11} color="#2F2F2F" strokeWidth={2} />
                </div>
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#1A1A1A' }}>{c.assistant}</span>
                <span style={{ fontSize: '10px', color: '#9A9A9A', background: '#F1F1EC', padding: '1px 6px', borderRadius: '99px' }}>{c.latency}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '10px', color: '#9A9A9A' }}>{c.time}</span>
                <button onClick={() => setPlaying(playing === c.id ? null : c.id)} style={{
                  width: 24, height: 24, borderRadius: '50%',
                  background: playing === c.id ? '#F4C84A' : '#F1F1EC',
                  border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Volume2 size={11} color={playing === c.id ? '#1A1A1A' : '#9A9A9A'} strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* User */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '6px' }}>
              <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#F1F1EC', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>
                <User size={10} color="#6B6B6B" strokeWidth={2} />
              </div>
              <div style={{ background: '#FFFFFF', borderRadius: '8px 8px 8px 2px', padding: '7px 10px', fontSize: '12px', color: '#1A1A1A', lineHeight: 1.45, flex: 1, border: '1px solid #E5E5E0' }}>
                {c.user}
              </div>
            </div>

            {/* AI */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>
                <Mic size={10} color="#92600A" strokeWidth={2} />
              </div>
              <div style={{ background: '#FFFFFF', borderRadius: '8px 8px 2px 8px', padding: '7px 10px', fontSize: '12px', color: '#1A1A1A', lineHeight: 1.45, flex: 1, border: '1px solid #E5E5E0' }}>
                {c.ai}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
