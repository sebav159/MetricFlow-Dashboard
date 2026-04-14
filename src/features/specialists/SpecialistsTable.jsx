export function SpecialistsTable({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="card table-card fade-in" style={{ animationDelay: '0.3s' }}>
      <div className="table-header">
        <div className="header-info">
          <h2>Rendimiento Individual (Auditoría)</h2>
          <span className="ticket-count">{data.length} Especialistas registrados</span>
        </div>
      </div>
      
      <div className="table-responsive">
        <table className="custom-table spec-table">
          <thead>
            <tr>
              <th>Especialista</th>
              <th>Grupo Técnico</th>
              <th className="text-center">Total Resueltos</th>
              <th className="text-center">Inc. / Req.</th>
              <th className="text-center">Reincidencias</th>
              <th>Especialidad Principal</th>
            </tr>
          </thead>
          <tbody>
            {data.map((sp, idx) => (
              <tr key={idx} className="table-row">
                <td className="font-medium spec-name">{sp.name}</td>
                <td>
                  <span className="group-badge">{sp.group}</span>
                </td>
                <td className="text-center font-bold text-primary">{sp.total}</td>
                <td className="text-center">
                   <span className="count-inc">{sp.incidentes}</span> 
                   <span className="count-sep"> / </span> 
                   <span className="count-req">{sp.requerimientos}</span>
                </td>
                <td className="text-center">
                  {sp.reincidencias > 0 ? (
                    <span className={`reincidence-badge ${sp.reincidencePercent > 10 ? 'danger' : 'warning'}`}>
                      {sp.reincidencias} ({sp.reincidencePercent}%)
                    </span>
                  ) : (
                    <span className="reincidence-badge success">0 (0%)</span>
                  )}
                </td>
                <td className="truncate-text specialty-col" title={sp.mainSpecialty}>
                  {sp.mainSpecialty}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
