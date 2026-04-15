import React, { useState, useMemo } from 'react';
import {
  Search, MoreHorizontal, Download, Upload, Plus,
  ChevronDown, ChevronLeft, ChevronRight,
  Mail, ShieldAlert, Trash2, ExternalLink
} from 'lucide-react';

const SK = {
  deepNavy: '#081526', navy: '#0c1a2e', navyMid: '#0e2240',
  sky500: '#0ea5e9', sky400: '#38bdf8', sky300: '#7dd3fc',
  sky200: '#bae6fd', sky100: '#e0f2fe',
  borderDark: 'rgba(125,211,252,0.18)', borderMid: 'rgba(125,211,252,0.12)',
  textWhite: '#ffffff', textSky: '#e0f2fe', textMuted: 'rgba(186,230,253,0.65)',
  green: '#10B981', red: '#EF4444', amber: '#F59E0B',
};

const generateMockOrgs = (count) => {
  const plans = ['starter', 'professional', 'enterprise'];
  const statuses = ['active', 'trial', 'suspended', 'cancelled'];
  return Array.from({ length: count }, (_, i) => ({
    id: `org_${i + 1}`,
    name: `Organization ${i + 1}`,
    domain: `org${i + 1}.com`,
    plan: plans[Math.floor(Math.random() * plans.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    interactions: Math.floor(Math.random() * 50000),
    mrr: Math.floor(Math.random() * 5000),
    created: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toLocaleDateString(),
    lastActive: new Date(Date.now() - Math.floor(Math.random() * 100000000)).toLocaleDateString(),
  }));
};

const allOrgs = generateMockOrgs(45);

const Card = ({ children, className = '' }) => (
  <div className={`admin-card ${className}`}>{children}</div>
);

const Badge = ({ children, type }) => {
  const t = type.toLowerCase();
  const styles = {
    starter: { color: SK.textMuted, bg: 'rgba(125,211,252,0.08)', border: SK.borderDark },
    professional: { color: SK.sky400, bg: 'rgba(56,189,248,0.1)', border: 'rgba(56,189,248,0.25)' },
    enterprise: { color: SK.sky300, bg: 'rgba(125,211,252,0.12)', border: 'rgba(125,211,252,0.3)' },
    active: { color: SK.green, bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' },
    trial: { color: SK.amber, bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' },
    suspended: { color: SK.red, bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.25)' },
    cancelled: { color: SK.textMuted, bg: 'rgba(125,211,252,0.05)', border: SK.borderMid },
  };
  const s = styles[t] || styles.starter;
  return (
    <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 999, color: s.color, background: s.bg, border: `1px solid ${s.border}` }}>
      {children}
    </span>
  );
};

const inputStyle = {
  background: 'rgba(8,21,38,0.6)', border: `1px solid ${SK.borderDark}`,
  borderRadius: 8, color: SK.textSky, fontSize: 13, outline: 'none',
  padding: '6px 12px',
};

const selectStyle = {
  ...inputStyle, appearance: 'none', cursor: 'pointer', paddingRight: 28,
};

export default function Organization_Management({ onNavigate }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [planFilter, setPlanFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrgs, setSelectedOrgs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const filteredOrgs = useMemo(() => allOrgs.filter(org => {
    const matchesSearch = org.name.toLowerCase().includes(searchTerm.toLowerCase()) || org.domain.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlan = planFilter === 'all' || org.plan === planFilter;
    const matchesStatus = statusFilter === 'all' || org.status === statusFilter;
    return matchesSearch && matchesPlan && matchesStatus;
  }), [searchTerm, planFilter, statusFilter]);

  const totalPages = Math.ceil(filteredOrgs.length / itemsPerPage);
  const currentItems = filteredOrgs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const toggleSelectAll = () => setSelectedOrgs(selectedOrgs.length === currentItems.length ? [] : currentItems.map(o => o.id));
  const toggleSelectOne = (id) => setSelectedOrgs(selectedOrgs.includes(id) ? selectedOrgs.filter(i => i !== id) : [...selectedOrgs, id]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: 28, fontWeight: 700, color: SK.textWhite, letterSpacing: '-0.03em', marginBottom: 6 }}>Organizations</h1>
          <p style={{ color: SK.textMuted, fontSize: 13 }}>Manage client accounts and subscriptions.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button className="sky-btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Upload style={{ width: 14, height: 14 }} /> Import CSV
          </button>
          <button className="sky-btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Download style={{ width: 14, height: 14 }} /> Export
          </button>
          <button className="sky-btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Plus style={{ width: 14, height: 14 }} /> Add Organization
          </button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <div style={{ position: 'relative' }}>
          <Search style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', width: 14, height: 14, color: SK.textMuted }} />
          <input type="text" placeholder="Search organizations..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
            style={{ ...inputStyle, paddingLeft: 32, width: 240 }} />
        </div>
        <div style={{ width: 1, height: 24, background: SK.borderMid }} />
        <div style={{ position: 'relative' }}>
          <select value={planFilter} onChange={e => setPlanFilter(e.target.value)} style={selectStyle}>
            <option value="all">All Plans</option>
            <option value="starter">Starter</option>
            <option value="professional">Professional</option>
            <option value="enterprise">Enterprise</option>
          </select>
          <ChevronDown style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', width: 12, height: 12, color: SK.textMuted, pointerEvents: 'none' }} />
        </div>
        <div style={{ position: 'relative' }}>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={selectStyle}>
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="trial">Trial</option>
            <option value="suspended">Suspended</option>
          </select>
          <ChevronDown style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', width: 12, height: 12, color: SK.textMuted, pointerEvents: 'none' }} />
        </div>
        {selectedOrgs.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 'auto' }}>
            <span style={{ fontSize: 13, color: SK.textMuted }}>{selectedOrgs.length} selected</span>
            <button style={{ padding: 6, background: 'none', border: 'none', cursor: 'pointer', color: SK.textMuted, borderRadius: 6 }} title="Email"><Mail style={{ width: 15, height: 15 }} /></button>
            <button style={{ padding: 6, background: 'none', border: 'none', cursor: 'pointer', color: SK.textMuted, borderRadius: 6 }} title="Suspend"><ShieldAlert style={{ width: 15, height: 15 }} /></button>
            <button style={{ padding: 6, background: 'none', border: 'none', cursor: 'pointer', color: SK.red, borderRadius: 6 }} title="Delete"><Trash2 style={{ width: 15, height: 15 }} /></button>
          </div>
        )}
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid rgba(125,211,252,0.1)` }}>
                {['', 'Organization', 'Plan', 'Status', 'Interactions', 'MRR', 'Created', 'Last Active', ''].map((h, i) => (
                  <th key={i} style={{ padding: '12px 16px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: SK.textMuted, textAlign: i >= 4 && i <= 5 ? 'right' : 'left' }}>
                    {i === 0 ? (
                      <input type="checkbox" onChange={toggleSelectAll} checked={currentItems.length > 0 && selectedOrgs.length === currentItems.length}
                        style={{ accentColor: SK.sky500, cursor: 'pointer' }} />
                    ) : h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentItems.map((org) => (
                <tr key={org.id} onClick={e => { if (e.target.type !== 'checkbox' && !e.target.closest('button') && !e.target.closest('a')) onNavigate?.('org_details', { id: org.id }); }}
                  style={{ borderBottom: `1px solid rgba(125,211,252,0.06)`, cursor: 'pointer', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(14,165,233,0.04)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '12px 16px' }}>
                    <input type="checkbox" onChange={() => toggleSelectOne(org.id)} checked={selectedOrgs.includes(org.id)} style={{ accentColor: SK.sky500, cursor: 'pointer' }} />
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, rgba(14,165,233,0.2) 0%, rgba(56,189,248,0.1) 100%)`, border: `1px solid ${SK.borderDark}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: SK.sky400, flexShrink: 0 }}>
                        {org.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 600, color: SK.textWhite }}>{org.name}</p>
                        <a href={`https://${org.domain}`} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} style={{ fontSize: 11, color: SK.textMuted, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 3 }}>
                          {org.domain} <ExternalLink style={{ width: 10, height: 10 }} />
                        </a>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px 16px' }}><Badge type={org.plan}>{org.plan.charAt(0).toUpperCase() + org.plan.slice(1)}</Badge></td>
                  <td style={{ padding: '12px 16px' }}><Badge type={org.status}>{org.status.charAt(0).toUpperCase() + org.status.slice(1)}</Badge></td>
                  <td style={{ padding: '12px 16px', textAlign: 'right', fontSize: 13, color: SK.textSky, fontFamily: 'JetBrains Mono, monospace' }}>{org.interactions.toLocaleString()}</td>
                  <td style={{ padding: '12px 16px', textAlign: 'right', fontSize: 13, fontWeight: 600, color: SK.textWhite, fontFamily: 'JetBrains Mono, monospace' }}>${org.mrr.toLocaleString()}</td>
                  <td style={{ padding: '12px 16px', fontSize: 12, color: SK.textMuted }}>{org.created}</td>
                  <td style={{ padding: '12px 16px', fontSize: 12, color: SK.textMuted }}>{org.lastActive}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <button onClick={e => e.stopPropagation()} style={{ padding: 6, background: 'none', border: 'none', cursor: 'pointer', color: SK.textMuted, borderRadius: 6 }}>
                      <MoreHorizontal style={{ width: 15, height: 15 }} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div style={{ borderTop: `1px solid rgba(125,211,252,0.1)`, padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <p style={{ fontSize: 12, color: SK.textMuted }}>
            Showing <span style={{ color: SK.textWhite, fontWeight: 600 }}>{Math.min((currentPage - 1) * itemsPerPage + 1, filteredOrgs.length)}</span> to <span style={{ color: SK.textWhite, fontWeight: 600 }}>{Math.min(currentPage * itemsPerPage, filteredOrgs.length)}</span> of <span style={{ color: SK.textWhite, fontWeight: 600 }}>{filteredOrgs.length}</span>
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}
              style={{ padding: 6, borderRadius: 8, border: `1px solid ${SK.borderDark}`, background: 'transparent', color: SK.textMuted, cursor: 'pointer', opacity: currentPage === 1 ? 0.4 : 1 }}>
              <ChevronLeft style={{ width: 14, height: 14 }} />
            </button>
            <span style={{ fontSize: 12, color: SK.textMuted, fontFamily: 'JetBrains Mono, monospace', minWidth: 60, textAlign: 'center' }}>Page {currentPage}</span>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}
              style={{ padding: 6, borderRadius: 8, border: `1px solid ${SK.borderDark}`, background: 'transparent', color: SK.textMuted, cursor: 'pointer', opacity: currentPage === totalPages ? 0.4 : 1 }}>
              <ChevronRight style={{ width: 14, height: 14 }} />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
