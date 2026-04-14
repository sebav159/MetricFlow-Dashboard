import React from 'react';

export function MonthlyVariation({ chartData }) {
  return (
    <div className="card" style={{ gridColumn: '1 / -1' }}>
      <h2 className="card-title">Variación Mensual (Incidentes vs Requerimientos)</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Mes</th>
              <th>Cant. Incidentes</th>
              <th>Var. Incidentes (%)</th>
              <th>Valoración de Incidentes</th>
              <th>Cant. Requerimientos</th>
              <th>Var. Requerimientos (%)</th>
            </tr>
          </thead>
          <tbody>
            {chartData.map((row, idx) => {
              let valuationBadge;
              if (row.inc_pct > 0) {
                valuationBadge = <span style={{ backgroundColor: 'var(--bg-danger)', color: 'var(--text-danger)', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: '600' }}>Crítico (Aumento)</span>;
              } else if (row.inc_pct < 0) {
                valuationBadge = <span style={{ backgroundColor: 'var(--bg-success)', color: 'var(--text-success)', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: '600' }}>Positivo (Mejora)</span>;
              } else {
                valuationBadge = <span style={{ backgroundColor: 'var(--bg-stable)', color: 'var(--text-stable)', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: '600' }}>Estable</span>;
              }

              return (
                <tr key={idx}>
                  <td style={{ fontWeight: 600 }}>{row.name}</td>
                  <td>{row.incidentes}</td>
                  <td>
                    <span style={{ color: row.inc_pct > 0 ? 'var(--text-danger)' : row.inc_pct < 0 ? 'var(--text-success)' : 'var(--text-stable)', fontWeight: '600'}}>
                        {row.inc_pct > 0 ? '▲ ' : row.inc_pct < 0 ? '▼ ' : ''}{row.inc_pct}%
                    </span>
                  </td>
                  <td>{valuationBadge}</td>
                  <td>{row.requerimientos}</td>
                  <td>
                      <span style={{ color: row.req_pct > 0 ? 'var(--text-info)' : row.req_pct < 0 ? 'var(--text-stable)' : 'var(--text-stable)', fontWeight: '500'}}>
                        {row.req_pct > 0 ? '▲ ' : row.req_pct < 0 ? '▼ ' : ''}{row.req_pct}%
                    </span>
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
