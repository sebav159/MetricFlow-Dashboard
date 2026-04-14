import { Monitor, Cpu, Laptop, HardDrive } from 'lucide-react';

export function CmdbKpis({ metrics }) {
  if (!metrics) return null;

  const percentOperativo = metrics.totalEquipos 
    ? ((metrics.totalOperativos / metrics.totalEquipos) * 100).toFixed(1) 
    : 0;

  const stockPercentage = metrics.totalEquipos
    ? ((metrics.availabilityInStock / metrics.totalEquipos) * 100).toFixed(1)
    : 0;

  return (
    <div className="kpi-grid fade-in" style={{ animationDelay: '0.1s' }}>
      <div className="kpi-card cmdb-kpi">
        <div className="kpi-icon total-icon">
          <Monitor size={26} />
        </div>
        <div className="kpi-info">
          <h3>Total de Equipos (CMDB)</h3>
          <span className="kpi-value">{metrics.totalEquipos}</span>
        </div>
      </div>

      <div className="kpi-card cmdb-kpi">
        <div className="kpi-icon operative-icon">
          <Cpu size={26} />
        </div>
        <div className="kpi-info">
          <h3>Equipos Operativos</h3>
          <span className="kpi-value">{percentOperativo}%</span>
        </div>
      </div>

      <div className="kpi-card cmdb-kpi">
        <div className="kpi-icon usage-icon">
          <Laptop size={26} />
        </div>
        <div className="kpi-info">
          <h3>Equipos Asignados (En Uso)</h3>
          <span className="kpi-value">{metrics.availabilityInUse}</span>
        </div>
      </div>

      <div className="kpi-card cmdb-kpi">
        <div className="kpi-icon stock-icon">
          <HardDrive size={26} />
        </div>
        <div className="kpi-info">
          <h3>Inventario en Stock</h3>
          <span className="kpi-value">{metrics.availabilityInStock} ({stockPercentage}%)</span>
        </div>
      </div>
    </div>
  );
}
