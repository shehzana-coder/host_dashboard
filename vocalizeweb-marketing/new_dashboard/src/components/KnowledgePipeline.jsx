import React from 'react'
import { Database, FileText, Globe, RefreshCw } from 'lucide-react'

const scrapingJobs = [
  { name: 'docs.vocalize.ai',    pages: 142, status: 'completed' },
  { name: 'support.vocalize.ai', pages: 87,  status: 'active'    },
  { name: 'blog.vocalize.ai',    pages: 34,  status: 'failed'    },
]
const statusStyle = {
  completed: { bg: '#ECFDF5', color: '#16a34a', label: 'Done'   },
  active:    { bg: '#FFFBEB', color: '#92600A', label: 'Active' },
  failed:    { bg: '#FEF2F2', color: '#dc2626', label: 'Failed' },
}

export default function KnowledgePipeline() {
  return (
    <div style={{ background: '#FFFFFF', borderRadius: '20px', border: '1px solid #E5E5E0', padding: '24px' }} className="fade-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <div className="text-title">Knowledge Pipeline</div>
          <div className="text-sub">RAG & Vector DB</div>
        </div>
        <button className="btn-yellow" style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', fontSize: '11px' }}>
          <RefreshCw size={11} strokeWidth={2} /> Re-crawl
        </button>
      </div>

      {/* 3 stat tiles */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '20px' }}>
        {[
          { icon: FileText, label: 'Docs',    value: '8.4k',   iconBg: '#FEF9E7', iconColor: '#92600A' },
          { icon: Database, label: 'Chunks',  value: '284k',   iconBg: '#F1F1EC', iconColor: '#2F2F2F' },
          { icon: Globe,    label: 'Sources', value: '47',     iconBg: '#ECFDF5', iconColor: '#16a34a' },
        ].map((s, i) => {
          const Icon = s.icon
          return (
            <div key={i} style={{ background: '#F7F7F5', borderRadius: '12px', border: '1px solid #E5E5E0', padding: '12px', textAlign: 'center' }}>
              <div style={{ width: 28, height: 28, borderRadius: '8px', background: s.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 6px' }}>
                <Icon size={13} color={s.iconColor} strokeWidth={1.8} />
              </div>
              <div style={{ fontSize: '15px', fontWeight: 800, color: '#1A1A1A', letterSpacing: '-0.02em' }}>{s.value}</div>
              <div style={{ fontSize: '10px', color: '#9A9A9A', marginTop: '1px' }}>{s.label}</div>
            </div>
          )
        })}
      </div>

      {/* Scraping jobs — compact */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '18px' }}>
        {scrapingJobs.map((job, i) => {
          const s = statusStyle[job.status]
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', borderRadius: '10px', background: '#F7F7F5', border: '1px solid #ECECE7' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Globe size={12} color="#9A9A9A" strokeWidth={1.8} />
                <span style={{ fontSize: '12px', fontWeight: 500, color: '#1A1A1A' }}>{job.name}</span>
              </div>
              <span style={{ fontSize: '10px', fontWeight: 600, background: s.bg, color: s.color, padding: '2px 8px', borderRadius: '99px' }}>{s.label}</span>
            </div>
          )
        })}
      </div>

      {/* Vector DB bar */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
          <span style={{ fontSize: '11px', fontWeight: 500, color: '#6B6B6B' }}>Vector DB</span>
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#1A1A1A' }}>68%</span>
        </div>
        <div className="progress-bar-track" style={{ height: '6px' }}>
          <div className="progress-bar-fill-yellow" style={{ width: '68%' }} />
        </div>
      </div>
    </div>
  )
}
