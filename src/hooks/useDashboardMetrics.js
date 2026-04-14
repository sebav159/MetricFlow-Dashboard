import { useMemo } from 'react';

export function useDashboardMetrics(tickets, filterType, filterMonth, allMonths) {
  const kpis = useMemo(() => {
    if (!tickets.length) return { total: 0, incidentes: 0, requerimientos: 0, mttr: 0 };
    
    const incidentes = tickets.filter(t => t["TIPO DE CASO"] === 'Incidente').length;
    const requerimientos = tickets.filter(t => t["TIPO DE CASO"] === 'Requerimiento').length;
    
    let totalDays = 0;
    let closedCount = 0;
    
    tickets.forEach(t => {
      if (t["FECHA DE REGISTRO"] && t["FECHA DE CIERRE"] && t.ESTADO === 'Cerrado') {
        const start = new Date(t["FECHA DE REGISTRO"]);
        const end = new Date(t["FECHA DE CIERRE"]);
        
        if (!isNaN(start) && !isNaN(end)) {
          const diffTime = Math.abs(end - start);
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          totalDays += diffDays;
          closedCount++;
        }
      }
    });

    const mttr = closedCount > 0 ? (totalDays / closedCount).toFixed(1) : 0;
    
    return { total: tickets.length, incidentes, requerimientos, mttr };
  }, [tickets]);

  const chartData = useMemo(() => {
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const dataByMonth = Array.from({ length: 12 }, (_, i) => ({
      name: months[i],
      incidentes: 0,
      requerimientos: 0,
      inc_pct: 0,
      req_pct: 0
    }));

    tickets.forEach(t => {
      if (!t["FECHA DE REGISTRO"]) return;
      const dateParts = t["FECHA DE REGISTRO"].split('/'); 
      if (dateParts.length === 3) {
        const m = parseInt(dateParts[0], 10) - 1; 
        const year = parseInt(dateParts[2], 10);
        
        if (year === 2025 && m >= 0 && m < 12) {
          if (t["TIPO DE CASO"] === 'Incidente') {
            dataByMonth[m].incidentes += 1;
          } else if (t["TIPO DE CASO"] === 'Requerimiento') {
            dataByMonth[m].requerimientos += 1;
          }
        }
      }
    });

    for (let i = 1; i < 12; i++) {
      const prevInc = dataByMonth[i - 1].incidentes;
      const currInc = dataByMonth[i].incidentes;
      const prevReq = dataByMonth[i - 1].requerimientos;
      const currReq = dataByMonth[i].requerimientos;

      dataByMonth[i].inc_pct = prevInc > 0 ? Math.round(((currInc - prevInc) / prevInc) * 100) : (currInc > 0 ? 100 : 0);
      dataByMonth[i].req_pct = prevReq > 0 ? Math.round(((currReq - prevReq) / prevReq) * 100) : (currReq > 0 ? 100 : 0);
    }
    return dataByMonth;
  }, [tickets]);

  const topClients = useMemo(() => {
    const counts = {};
    tickets.forEach(t => {
      const client = t["CLIENTE FINAL"];
      if (client) {
        counts[client] = (counts[client] || 0) + 1;
      }
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [tickets]);

  const topAreas = useMemo(() => {
    const counts = {};
    tickets.forEach(t => {
      if (t["TIPO DE CASO"] === 'Incidente') {
        const area = t["AREA"] || t["CATEGORIA"] || 'Sin Área Definida';
        counts[area] = (counts[area] || 0) + 1;
      }
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [tickets]);

  const unifiedBreakdown = useMemo(() => {
    const filteredTickets = tickets.filter(t => {
      if (t["TIPO DE CASO"] !== filterType) return false;
      if (filterMonth !== 'Todos' && t["FECHA DE REGISTRO"]) {
        const dateParts = t["FECHA DE REGISTRO"].split('/');
        if (dateParts.length === 3) {
          const m = parseInt(dateParts[0], 10) - 1;
          const monthName = allMonths[m];
          if (monthName !== filterMonth) return false;
        } else {
           return false; 
        }
      } else if (filterMonth !== 'Todos') {
           return false;
      }
      return true;
    });

    const areaCounts = {};
    filteredTickets.forEach(t => {
      const area = t["AREA"] || t["CATEGORIA"] || 'Sin Área Definida';
      areaCounts[area] = (areaCounts[area] || 0) + 1;
    });
    
    const top5AreasRaw = Object.entries(areaCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a,b) => b.count - a.count)
      .slice(0, 5);

    return top5AreasRaw.map(top => {
       const related = filteredTickets.filter(t => (t["AREA"] || t["CATEGORIA"] || 'Sin Área Definida') === top.name);
       
       const catMap = {};
       related.forEach(t => {
         const cat = t.CATEGORIA || t.SUBCATEGORIA || 'Otros';
         const subCat = t["Categoria-2"] || t["CATEGORIA 2"] || t["Categoria 2"] || t["Falla reportada"] || 'Sin especificar';
         if (!catMap[cat]) catMap[cat] = { count: 0, subCats: {} };
         catMap[cat].count += 1;
         catMap[cat].subCats[subCat] = (catMap[cat].subCats[subCat] || 0) + 1;
       });
       
       const topCategories = Object.entries(catMap)
        .sort((a,b) => b[1].count - a[1].count)
        .slice(0, 4) 
        .map(entry => {
          const subCatString = Object.entries(entry[1].subCats)
            .sort((sa, sb) => sb[1] - sa[1])
            .slice(0, 3)
            .map(sa => `• ${sa[0]}: ${sa[1]} ticket(s)`)
            .join('\n');
          return { name: entry[0], count: entry[1].count, tooltip: `Top 3 Subcategorías de ${entry[0]}:\n\n${subCatString}` };
        });
       
       return { area: top.name, total: top.count, details: topCategories || [] };
    });
  }, [tickets, filterType, filterMonth, allMonths]);

  return { kpis, chartData, topClients, topAreas, unifiedBreakdown };
}
