import { useState, useMemo } from 'react';
import { useDashboardMetrics } from '../hooks/useDashboardMetrics';
import { KpiGrid } from '../features/dashboard/KpiGrid';
import { TrendChart } from '../features/dashboard/TrendChart';
import { MonthlyVariation } from '../features/dashboard/MonthlyVariation';
import { TopLists } from '../features/dashboard/TopLists';
import { UnifiedBreakdown } from '../features/dashboard/UnifiedBreakdown';

export function Dashboard({ tickets }) {
  const allMonths = useMemo(() => ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'], []);
  const [selectedMonths, setSelectedMonths] = useState(allMonths);
  const [filterType, setFilterType] = useState('Incidente');
  const [filterMonth, setFilterMonth] = useState('Todos');

  const { kpis, chartData, topClients, topAreas, unifiedBreakdown } = useDashboardMetrics(
    tickets, filterType, filterMonth, allMonths
  );

  return (
    <div className="dashboard-wrapper">
      <KpiGrid kpis={kpis} />
      <div className="content-grid">
        <TrendChart 
          chartData={chartData} 
          allMonths={allMonths} 
          selectedMonths={selectedMonths} 
          setSelectedMonths={setSelectedMonths} 
        />
        <MonthlyVariation chartData={chartData} />
        <TopLists topClients={topClients} topAreas={topAreas} />
        <UnifiedBreakdown 
          unifiedBreakdown={unifiedBreakdown}
          filterType={filterType}
          setFilterType={setFilterType}
          filterMonth={filterMonth}
          setFilterMonth={setFilterMonth}
          allMonths={allMonths}
        />
      </div>
    </div>
  );
}
