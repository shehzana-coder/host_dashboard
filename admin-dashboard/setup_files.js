const fs = require('fs');
const path = require('path');

const files = [
    'Platform_Overview',
    'Organization_Management',
    'Organization_Details',
    'System_Health_Monitor',
    'Subscription_Management',
    'Revenue_Analytics',
    'Plugin_Distribution',
    'Support_Ticket_System',
    'Platform_Configuration',
    'Audit_Logs',
    'Admin_User_Management',
    'Resource_Allocation'
];

const contentTemplate = (name) => `import React from 'react';
import { Activity, Users, Server } from 'lucide-react';

export default function ${name}() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between pb-6 border-b border-border">
        <h1 className="text-3xl font-light tracking-tight text-white">${name.replace(/_/g, ' ')}</h1>
        <div className="flex gap-2">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs text-primary-muted font-mono">LIVE</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-6 rounded-xl border border-border bg-surface hover:bg-surface-hover transition-all duration-300 group">
            <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center mb-4 group-hover:border-white transition-colors">
              <Activity className="w-5 h-5 text-primary-muted group-hover:text-white" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">Metric {i}</h3>
            <p className="text-sm text-primary-muted">Real-time analysis of system performance.</p>
          </div>
        ))}
      </div>
      
      <div className="h-[400px] rounded-xl border border-border bg-surface p-6">
        <div className="h-full flex items-center justify-center text-primary-muted font-mono text-sm border border-dashed border-border rounded-lg">
          ${name} Visualization Component
        </div>
      </div>
    </div>
  );
}
`;

files.forEach(file => {
    const filePath = path.join(__dirname, 'src', `${file}.jsx`);
    fs.writeFileSync(filePath, contentTemplate(file));
    console.log(`Created ${file}.jsx`);
});
