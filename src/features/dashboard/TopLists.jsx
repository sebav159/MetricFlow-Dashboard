import React from 'react';

export function TopLists({ topClients, topAreas }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', gridColumn: '1 / -1' }}>
      
      {/* Tabla 1: Top Clientes */}
      <div className="card">
        <h2 className="card-title">Top 5 Clientes Finales</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Cliente Final</th>
                <th>Total de Casos</th>
              </tr>
            </thead>
            <tbody>
              {topClients.map((client, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 500 }}>{client.name}</td>
                  <td style={{ fontWeight: 600, color: '#4F46E5' }}>{client.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tabla 2: Top Áreas */}
      <div className="card">
        <h2 className="card-title">Top 5 Áreas (con más Incidentes)</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Área</th>
                <th>Cant. Incidentes</th>
              </tr>
            </thead>
            <tbody>
              {topAreas.map((area, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 500 }}>{area.name}</td>
                  <td style={{ fontWeight: 600, color: '#EF4444' }}>{area.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
