import React from 'react';
import { ComposedChart, Area, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function TrendChart({ chartData, allMonths, selectedMonths, setSelectedMonths }) {
  return (
    <div className="card" style={{ gridColumn: '1 / -1' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', gap: '1rem' }}>
        <h2 className="card-title" style={{ margin: 0 }}>Evolución de Casos 2025 (Cant. vs Var. Mensual %)</h2>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', alignItems: 'center' }}>
          {allMonths.map(m => {
            const isSelected = selectedMonths.includes(m);
            return (
              <button
                key={m}
                onClick={() => setSelectedMonths(prev => isSelected ? prev.filter(x => x !== m) : [...prev, m])}
                style={{
                  padding: '0.2rem 0.65rem',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  border: isSelected ? `1px solid var(--primary)` : `1px solid var(--glass-border)`,
                  backgroundColor: isSelected ? 'var(--primary)' : 'var(--bg-surface)',
                  color: isSelected ? '#FFFFFF' : 'var(--text-muted)',
                  backdropFilter: 'var(--glass-blur)',
                  transition: 'all 0.2s',
                }}
              >
                {m}
              </button>
            )
          })}
          <button
            onClick={() => setSelectedMonths(selectedMonths.length === 12 ? [] : allMonths)}
            style={{
              padding: '0.2rem 0.65rem',
              marginLeft: '0.5rem',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
              border: 'none',
              backgroundColor: 'transparent',
              color: 'var(--primary)',
              textDecoration: 'underline'
            }}
          >
            {selectedMonths.length === 12 ? 'Deseleccionar' : 'Todos'}
          </button>
        </div>
      </div>

      <div style={{ width: '100%', height: 350 }}>
        <ResponsiveContainer>
          <ComposedChart data={chartData.filter(d => selectedMonths.includes(d.name))} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="colorInc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C4B5FD" stopOpacity={0.85}/>
                <stop offset="95%" stopColor="#C4B5FD" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="colorReq" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#A7F3D0" stopOpacity={0.85}/>
                <stop offset="95%" stopColor="#A7F3D0" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="left" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} orientation="left" axisLine={false} tickLine={false} />
            <YAxis yAxisId="right" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} orientation="right" tickFormatter={(v) => `${v}%`} axisLine={false} tickLine={false} />
            
            <Tooltip 
              contentStyle={{ borderRadius: '16px', border: '1px solid var(--glass-border)', background: 'var(--bg-surface)', backdropFilter: 'var(--glass-blur)', boxShadow: 'var(--glass-shadow)', color: 'var(--text-main)' }}
              cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            
            <Area yAxisId="left" type="monotone" dataKey="incidentes" name="Incidentes" stroke="#C4B5FD" fillOpacity={1} fill="url(#colorInc)" strokeWidth={3} />
            <Area yAxisId="left" type="monotone" dataKey="requerimientos" name="Requerimientos" stroke="#A7F3D0" fillOpacity={1} fill="url(#colorReq)" strokeWidth={3} />
            
            <Line yAxisId="right" type="monotone" dataKey="inc_pct" name="Var. Incidentes (%)" stroke="#FDA4AF" strokeWidth={2.5} dot={{ r: 4, strokeWidth: 2, fill: 'var(--bg-main)' }} activeDot={{ r: 7 }} />
            <Line yAxisId="right" type="monotone" dataKey="req_pct" name="Var. Requerimientos (%)" stroke="#FBBF24" strokeWidth={2.5} dot={{ r: 4, strokeWidth: 2, fill: 'var(--bg-main)' }} activeDot={{ r: 7 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
