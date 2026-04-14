import { useMemo } from 'react';

export function useSpecialistsMetrics(tickets) {
  return useMemo(() => {
    if (!tickets || tickets.length === 0) return { kpis: {}, charts: {}, tableData: [] };

    let totalReincidencias = 0;
    const specialistsMap = {};
    const groupsMap = {};

    tickets.forEach(ticket => {
      let specName = ticket['ESPECIALISTA'];
      // Limpiar nombres vacíos o no asignados
      if (!specName || specName.trim() === '') specName = 'Sin Asignar';
      
      let groupName = ticket['GRUPO ESPECIALISTA'];
      if (!groupName || groupName.trim() === '') groupName = 'Sin Grupo';
      
      const caseType = ticket['TIPO DE CASO'] || 'Otro';
      const isReincidencia = String(ticket['Reincidencia']).toUpperCase() === 'SI';
      const category = ticket['CATEGORIA'] || 'Desconocida';

      if (isReincidencia) totalReincidencias++;

      // Agrupar datos por grupo
      if (groupName !== 'Sin Grupo' && groupName !== 'Sin Asignar') {
        groupsMap[groupName] = (groupsMap[groupName] || 0) + 1;
      }

      // Agrupar datos por especialista
      if (!specialistsMap[specName]) {
        specialistsMap[specName] = {
          name: specName,
          group: groupName,
          total: 0,
          incidentes: 0,
          requerimientos: 0,
          reincidencias: 0,
          categories: {}
        };
      }

      const sp = specialistsMap[specName];
      sp.total++;
      if (caseType.toLowerCase().includes('incidente')) sp.incidentes++;
      else if (caseType.toLowerCase().includes('requerimiento')) sp.requerimientos++;
      
      if (isReincidencia) sp.reincidencias++;
      sp.categories[category] = (sp.categories[category] || 0) + 1;
    });

    const activeSpecialists = Object.keys(specialistsMap).filter(n => n !== 'Sin Asignar').length;
    const avgTickets = activeSpecialists ? (tickets.length / activeSpecialists).toFixed(1) : 0;
    const reincidenceRate = tickets.length ? ((totalReincidencias / tickets.length) * 100).toFixed(1) : 0;

    // Convertir a array y ordenar de mayor a menor total
    let specialistsArray = Object.values(specialistsMap).sort((a, b) => b.total - a.total);
    // Filtrar 'Sin Asignar' del análisis principal de rendimiento
    const realSpecialists = specialistsArray.filter(s => s.name !== 'Sin Asignar');
    
    let topSpecialist = 'N/A';
    if (realSpecialists.length > 0) {
      topSpecialist = realSpecialists[0].name;
    }

    // Preparar Data para Tabla
    const tableData = specialistsArray.map(sp => {
      // Calcular la categoría más repetida para la "Especialidad"
      const cats = Object.entries(sp.categories);
      let mainSpecialty = 'N/A';
      if (cats.length > 0) {
        cats.sort((a, b) => b[1] - a[1]);
        mainSpecialty = cats[0][0];
      }

      // Agregar métricas relativas
      return {
        ...sp,
        reincidencePercent: sp.total ? ((sp.reincidencias / sp.total) * 100).toFixed(1) : 0,
        mainSpecialty
      };
    });

    // Gráficos Data
    const top5Leaderboard = realSpecialists.slice(0, 7).map(s => ({
      name: s.name.split(' ').slice(0, 2).join(' '), // Solo nombre y primer apellido
      total: s.total
    }));

    const stackedData = realSpecialists.slice(0, 10).map(s => ({
      name: s.name.split(' ').slice(0, 2).join(' '),
      Incidentes: s.incidentes,
      Requerimientos: s.requerimientos
    }));

    const donutData = Object.entries(groupsMap).map(([name, value]) => ({ 
      name, 
      value 
    })).sort((a, b) => b.value - a.value); // Mayor a menor

    const kpis = {
      topSpecialist,
      activeSpecialists,
      avgTickets,
      reincidenceRate
    };

    const charts = {
      leaderboard: top5Leaderboard,
      stacked: stackedData,
      donut: donutData
    };

    return { kpis, charts, tableData };

  }, [tickets]);
}
