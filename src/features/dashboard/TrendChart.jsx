import React from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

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
                  border: isSelected ? `1px solid var(--primary)` : `1px solid var(--border-light)`,
                  backgroundColor: isSelected ? 'var(--primary)' : 'transparent',
                  color: isSelected ? '#FFFFFF' : 'var(--text-muted)',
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
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6B7280' }} />
            <YAxis yAxisId="left" tick={{ fontSize: 12, fill: '#6B7280' }} orientation="left" />
            <YAxis yAxisId="right" tick={{ fontSize: 12, fill: '#6B7280' }} orientation="right" tickFormatter={(v) => `${v}%`} />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
              cursor={{ fill: 'rgba(79, 70, 229, 0.05)' }}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Bar yAxisId="left" dataKey="incidentes" name="Incidentes" fill="#4F46E5" radius={[4, 4, 0, 0]} barSize={24} />
            <Bar yAxisId="left" dataKey="requerimientos" name="Requerimientos" fill="#38BDF8" radius={[4, 4, 0, 0]} barSize={24} />
            <Line yAxisId="right" type="monotone" dataKey="inc_pct" name="Var. Incidentes (%)" stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
            <Line yAxisId="right" type="monotone" dataKey="req_pct" name="Var. Requerimientos (%)" stroke="#F59E0B" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
