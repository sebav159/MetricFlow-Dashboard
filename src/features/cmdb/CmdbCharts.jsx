import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell
} from 'recharts';

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4'];

export function CmdbCharts({ metrics }) {
  if (!metrics) return null;

  const brandsData = Object.entries(metrics.brandsMap).map(([name, value]) => ({ name, value })).sort((a,b)=>b.value-a.value);
  const statusData = Object.entries(metrics.statusesMap).map(([name, value]) => ({ name, value }));

  return (
    <div className="charts-grid-spec fade-in" style={{ animationDelay: '0.2s', marginBottom: '1.5rem' }}>
      
      {/* Gráfico 1: Marcas */}
      <div className="card spec-chart-card">
        <h3 className="card-title">Distribución de Marcas de Hardware</h3>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
             <BarChart
              data={brandsData}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 60, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} vertical={true} />
              <XAxis type="number" />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={100} 
                tick={{ fontSize: 11 }} 
              />
              <Tooltip 
                cursor={{ fill: 'rgba(79, 70, 229, 0.05)' }} 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="value" fill="#4F46E5" radius={[0, 4, 4, 0]} barSize={24}>
                {brandsData.map((entry, index) => (
                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gráfico 2: Estados Tecnológicos */}
      <div className="card spec-chart-card">
        <h3 className="card-title">Estado Tecnológico y Disponibilidad</h3>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={statusData}
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[(index + 3) % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                 contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
