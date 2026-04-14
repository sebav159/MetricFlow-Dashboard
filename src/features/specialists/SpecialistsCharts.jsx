import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell, Label
} from 'recharts';

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4'];

export function SpecialistsCharts({ charts }) {
  if (!charts || Object.keys(charts).length === 0) return null;

  return (
    <div className="charts-grid-spec fade-in" style={{ animationDelay: '0.2s' }}>
      
      {/* Gráfico 1: Leaderboard (Barras Horizontales) */}
      <div className="card spec-chart-card">
        <h3 className="card-title">Top 7 Especialistas (Tickets Cerrados)</h3>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <BarChart
              data={charts.leaderboard}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} vertical={true} />
              <XAxis type="number" />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={120} 
                tick={{ fontSize: 11 }} 
              />
              <Tooltip 
                cursor={{ fill: 'rgba(79, 70, 229, 0.05)' }} 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="total" fill="#4F46E5" radius={[0, 4, 4, 0]} barSize={20}>
                {charts.leaderboard.map((entry, index) => (
                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gráfico 2: Distribución por Grupo */}
      <div className="card spec-chart-card">
        <h3 className="card-title">Carga por Grupo Especialista</h3>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={charts.donut}
                innerRadius={70}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
              >
                {charts.donut.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                 contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gráfico 3: Volumetría por Tipo de Caso */}
      <div className="card spec-chart-card col-span-full">
        <h3 className="card-title">Volumen por Especialista (Incidentes vs Requerimientos)</h3>
        <div style={{ width: '100%', height: 350 }}>
          <ResponsiveContainer>
            <BarChart
              data={charts.stacked}
              margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 11 }} 
                angle={-45} 
                textAnchor="end" 
              />
              <YAxis />
              <Tooltip 
                cursor={{ fill: 'rgba(79, 70, 229, 0.05)' }} 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Legend verticalAlign="top" wrapperStyle={{ paddingBottom: '20px' }} />
              <Bar dataKey="Requerimientos" stackId="a" fill="#3B82F6" radius={[0, 0, 4, 4]} />
              <Bar dataKey="Incidentes" stackId="a" fill="#EF4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
