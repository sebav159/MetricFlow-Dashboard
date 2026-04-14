import { useState, useEffect, useMemo } from 'react';

export function useCmdb() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCmdb = async () => {
      try {
        const response = await fetch('https://sheetdb.io/api/v1/kklssa9er73ig');
        if (!response.ok) {
          throw new Error('No se pudo establecer conexión con API CMDB');
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCmdb();
  }, []);

  const metrics = useMemo(() => {
    if (!data.length) return { totalEquipos: 0, brandsMap: {}, statusesMap: {}, availabilitiesMap: {} };

    const brandsMap = {};
    const statusesMap = {};
    const availabilitiesMap = {};
    
    let totalOperativos = 0;
    
    data.forEach(item => {
      const brand = item['MARCA'] || 'Desconocida';
      const status = item['ESTADO (TECNOLOGICO)']?.toUpperCase() || 'DESCONOCIDO';
      const available = item['DISPONIBILIDAD DEL EQUIPO']?.toUpperCase() || 'DESCONOCIDA';
      
      brandsMap[brand] = (brandsMap[brand] || 0) + 1;
      statusesMap[status] = (statusesMap[status] || 0) + 1;
      availabilitiesMap[available] = (availabilitiesMap[available] || 0) + 1;
      
      // Calculate operativos precisely
      if (status.includes('OPERATIVO') && !status.includes('INOPERATIVO')) {
        totalOperativos++;
      }
    });

    return {
      totalEquipos: data.length,
      brandsMap,
      statusesMap,
      availabilitiesMap,
      totalOperativos,
      availabilityInUse: availabilitiesMap['EN USO'] || 0,
      availabilityInStock: availabilitiesMap['STOCK'] || 0
    };
  }, [data]);

  return { data, loading, error, metrics };
}
