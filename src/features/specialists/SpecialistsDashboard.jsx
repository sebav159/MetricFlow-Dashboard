import { useSpecialistsMetrics } from '../../hooks/useSpecialistsMetrics';
import { SpecialistsKpi } from './SpecialistsKpi';
import { SpecialistsCharts } from './SpecialistsCharts';
import { SpecialistsTable } from './SpecialistsTable';
import './SpecialistsDashboard.css';

export function SpecialistsDashboard({ tickets }) {
  const { kpis, charts, tableData } = useSpecialistsMetrics(tickets);

  return (
    <div className="dashboard-wrapper">
      <div className="specialists-header fade-in">
        <h2>Centro de Rendimiento de Especialistas</h2>
        <p>Métricas consolidadas del desempeño del equipo técnico de soporte y requerimientos.</p>
      </div>
      
      <SpecialistsKpi kpis={kpis} />
      <SpecialistsCharts charts={charts} />
      <SpecialistsTable data={tableData} />
    </div>
  );
}
