import React, { useState } from 'react'
import { Globe, CheckCircle, Clock } from 'lucide-react'

const initialRequests = [
  { id: 1, domain: 'competitor-docs.io',         pages: 312, requestedBy: 'SalesBot Pro',  time: '2m ago'  },
  { id: 2, domain: 'api-reference.external.com', pages: 89,  requestedBy: 'SupportAI v2', time: '8m ago'  },
  { id: 3, domain: 'pricing.saasplatform.com',   pages: 24,  requestedBy: 'BillingAssist', time: '15m ago' },
]

export default function ScrapingApproval() {
  const [requests, setRequests] = useState(initialRequests)
  const [actioned, setActioned] = useState({})

  const handleAction = (id, action) => {
    setActioned(prev => ({ ...prev, [id]: action }))
    setTimeout(() => {
      setRequests(prev => prev.filter(r => r.id !== id))
      setActioned(prev => { const n = { ...prev }; delete n[id]; return n })
    }, 600)
  }

  return (
    <div style={{ background: '#FFFFFF', borderRadius: '20px', border: '1px solid #E5E5E0', padding: '24px' }} className="fade-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <div className="text-title">Scraping Queue</div>
          <div className="text-sub">Pending approval</div>
        </div>
        {requests.length > 0 && (
          <div style={{ background: '#FFFBEB', color: '#92600A', fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '99px', border: '1px solid #F4C84A' }}>
            {requests.length}
          </div>
        )}
      </div>

      {requests.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '28px 0', color: '#9A9A9A', fontSize: '13px' }}>
          <CheckCircle size={28} color="#4ade80" style={{ margin: '0 auto 8px', display: 'block' }} />
          All clear
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {requests.map(r => (
            <div key={r.id} style={{
              padding: '12px 14px', borderRadius: '12px',
              background: actioned[r.id] === 'approve' ? '#ECFDF5' : actioned[r.id] === 'reject' ? '#FEF2F2' : '#F7F7F5',
              border: `1px solid ${actioned[r.id] === 'approve' ? '#bbf7d0' : actioned[r.id] === 'reject' ? '#fecaca' : '#ECECE7'}`,
              transition: 'all 0.25s', opacity: actioned[r.id] ? 0.5 : 1,
            }}>
              {/* Domain + meta */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <div style={{ width: 28, height: 28, borderRadius: '8px', background: '#FEF9E7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Globe size={13} color="#92600A" strokeWidth={1.8} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#1A1A1A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.domain}</div>
                  <div style={{ display: 'flex', gap: '6px', marginTop: '1px' }}>
                    <span style={{ fontSize: '10px', color: '#9A9A9A' }}>{r.pages} pages</span>
                    <span style={{ fontSize: '10px', color: '#BDBDBD' }}>·</span>
                    <span style={{ fontSize: '10px', color: '#9A9A9A', display: 'flex', alignItems: 'center', gap: '2px' }}>
                      <Clock size={9} strokeWidth={2} /> {r.time}
                    </span>
                  </div>
                </div>
              </div>
              {/* Actions */}
              <div style={{ display: 'flex', gap: '6px' }}>
                <button className="btn-approve" style={{ flex: 1, textAlign: 'center' }} onClick={() => handleAction(r.id, 'approve')} disabled={!!actioned[r.id]}>Approve</button>
                <button className="btn-reject"  style={{ flex: 1, textAlign: 'center' }} onClick={() => handleAction(r.id, 'reject')}  disabled={!!actioned[r.id]}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
