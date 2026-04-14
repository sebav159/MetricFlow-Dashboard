import React from 'react';

export function UnifiedBreakdown({ unifiedBreakdown, filterType, setFilterType, filterMonth, setFilterMonth, allMonths }) {
  return (
    <div className="card" style={{ gridColumn: '1 / -1' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', gap: '1rem' }}>
        <h2 className="card-title" style={{ margin: 0 }}>Desglose de Áreas por Tipología</h2>
        
        {/* Filtros para la tabla unificada */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <select 
            value={filterType} 
            onChange={e => setFilterType(e.target.value)}
            style={{ padding: '0.35rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-main)', fontSize: '0.8rem', outline: 'none', cursor: 'pointer', fontWeight: 500 }}
          >
            <option value="Incidente">Incidentes</option>
            <option value="Requerimiento">Requerimientos</option>
          </select>
          
          <select 
            value={filterMonth} 
            onChange={e => setFilterMonth(e.target.value)}
            style={{ padding: '0.35rem 0.75rem', borderRadius: '0.375rem', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-main)', fontSize: '0.8rem', outline: 'none', cursor: 'pointer', fontWeight: 500 }}
          >
            <option value="Todos">Año 2025 (Todos)</option>
            {allMonths.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th style={{width: '25%'}}>Área Afectada</th>
              <th style={{width: '15%'}}>Nro. Casos</th>
              <th>Categorías Principales</th>
            </tr>
          </thead>
          <tbody>
            {unifiedBreakdown.length === 0 ? (
              <tr>
                 <td colSpan="3" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No se encontraron datos para estos parámetros de búsqueda.</td>
              </tr>
            ) : unifiedBreakdown.map((item, idx) => {
              const themeColor = filterType === 'Incidente' ? '#EF4444' : '#3B82F6';
              const themeBg = filterType === 'Incidente' ? '#FEF2F2' : '#EFF6FF';
              const themeBar = filterType === 'Incidente' ? '#F87171' : '#60A5FA';
              
              return (
                <tr key={`unified-break-${idx}`}>
                  <td style={{ fontWeight: 600 }}>{item.area}</td>
                  <td style={{ fontWeight: 600, color: themeColor }}>{item.total}</td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {item.details.map((cat, i) => (
                        <div key={i} className="custom-tooltip-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', transition: 'transform 0.15s ease' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'} onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
                          <div style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-main)', width: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{cat.name}</div>
                          <div style={{ flex: 1, backgroundColor: themeBg, height: '6px', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ width: `${(cat.count / item.total) * 100}%`, backgroundColor: themeBar, height: '100%', borderRadius: '4px' }}></div>
                          </div>
                          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: themeColor, width: '28px', textAlign: 'right' }}>{cat.count}</div>

                          <div className="custom-tooltip">
                            {cat.tooltip}
                          </div>
                        </div>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
