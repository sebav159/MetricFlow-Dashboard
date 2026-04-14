import React from 'react';
import { Ticket, Activity, AlertCircle, Clock } from 'lucide-react';

export function KpiGrid({ kpis }) {
  return (
    <div className="kpi-grid">
      <div className="kpi-card">
        <div className="kpi-icon">
          <Ticket size={24} />
        </div>
        <div className="kpi-info">
          <h3>Total de Trámites</h3>
          <div className="kpi-value">{kpis.total}</div>
        </div>
      </div>
      
      <div className="kpi-card">
        <div className="kpi-icon" style={{ backgroundColor: '#FCE8E8', color: '#9B1C1C' }}>
          <AlertCircle size={24} />
        </div>
        <div className="kpi-info">
          <h3>Total de Incidentes</h3>
          <div className="kpi-value">{kpis.incidentes}</div>
        </div>
      </div>

      <div className="kpi-card">
        <div className="kpi-icon" style={{ backgroundColor: '#E1EFFE', color: '#1E429F' }}>
          <Activity size={24} />
        </div>
        <div className="kpi-info">
          <h3>Total de Requerimientos</h3>
          <div className="kpi-value">{kpis.requerimientos}</div>
        </div>
      </div>

      <div className="kpi-card">
        <div className="kpi-icon" style={{ backgroundColor: '#FDF6B2', color: '#723B13' }}>
          <Clock size={24} />
        </div>
        <div className="kpi-info">
          <h3>Tiempo Prom. Resolución (MTTR)</h3>
          <div className="kpi-value">
            {kpis.mttr} <span style={{ fontSize: '0.875rem', color: '#6B7280', fontWeight: '500' }}>días</span>
          </div>
        </div>
      </div>
    </div>
  );
}
