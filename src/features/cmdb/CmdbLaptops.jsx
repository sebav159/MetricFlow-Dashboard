import { useCmdb } from '../../hooks/useCmdb';
import { CmdbKpis } from './CmdbKpis';
import { CmdbTable } from './CmdbTable';
import { CmdbCharts } from './CmdbCharts';
import { Activity } from 'lucide-react';
import './CmdbLaptops.css';

export function CmdbLaptops() {
  const { data, loading, error, metrics } = useCmdb();

  if (loading) {
    return (
      <div className="loading-container">
        <Activity className="animate-spin" size={48} />
        <h2>Cargando Base de Datos de Gestión de Configuración (CMDB)...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-wrapper">
        <div className="table-card" style={{ padding: '3rem', textAlign: 'center', color: '#EF4444' }}>
          <h2>Error al cargar datos</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-wrapper">
      <div className="specialists-header fade-in">
        <h2>Inventario Laptops y Computadoras</h2>
        <p>Centro de control maestral: CMDB de hardware y asignaciones</p>
      </div>

      <CmdbKpis metrics={metrics} />
      <CmdbCharts metrics={metrics} />
      <CmdbTable data={data} />
    </div>
  );
}
