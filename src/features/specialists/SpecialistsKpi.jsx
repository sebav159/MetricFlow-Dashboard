import { Trophy, Users, TrendingUp, AlertOctagon } from 'lucide-react';

export function SpecialistsKpi({ kpis }) {
  if (!kpis || Object.keys(kpis).length === 0) return null;

  return (
    <div className="kpi-grid fade-in" style={{ animationDelay: '0.1s' }}>
      <div className="kpi-card spec-kpi">
        <div className="kpi-icon trophy-icon">
          <Trophy size={26} />
        </div>
        <div className="kpi-info">
          <h3>Especialista del Mes</h3>
          <span className="kpi-value specialist-name-value" title={kpis.topSpecialist}>
            {kpis.topSpecialist}
          </span>
        </div>
      </div>

      <div className="kpi-card spec-kpi">
        <div className="kpi-icon users-icon">
          <Users size={26} />
        </div>
        <div className="kpi-info">
          <h3>Especialistas Activos</h3>
          <span className="kpi-value">{kpis.activeSpecialists}</span>
        </div>
      </div>

      <div className="kpi-card spec-kpi">
        <div className="kpi-icon trend-icon">
          <TrendingUp size={26} />
        </div>
        <div className="kpi-info">
          <h3>Promedio Tickets / Espec.</h3>
          <span className="kpi-value">{kpis.avgTickets}</span>
        </div>
      </div>

      <div className="kpi-card spec-kpi">
        <div className="kpi-icon alert-icon">
          <AlertOctagon size={26} />
        </div>
        <div className="kpi-info">
          <h3>Tasa de Reincidencia (Global)</h3>
          <span className="kpi-value">{kpis.reincidenceRate}%</span>
        </div>
      </div>
    </div>
  );
}
