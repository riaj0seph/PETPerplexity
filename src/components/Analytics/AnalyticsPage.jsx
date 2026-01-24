import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getColorDistribution, getSizeDistribution, getMaterialDistribution, getBrandDistribution } from '../../utils/mockData';
import { Recycle, Sparkles, Target, Zap } from 'lucide-react';

const COLORS = {
  clear: '#10B981',
  light_blue: '#3B82F6', 
  green: '#059669',
  brown: '#F59E0B',
  mixed: '#6B7280'
};

const CHART_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export default function AnalyticsPage({ bottles }) {
  const colorData = getColorDistribution(bottles);
  const sizeData = getSizeDistribution(bottles);
  const materialData = getMaterialDistribution(bottles);
  const brandData = getBrandDistribution(bottles);

  // Mock data to match specifications
  const mockColorData = [
    { name: 'Clear', value: 45 },
    { name: 'Light Blue', value: 30 },
    { name: 'Green', value: 15 },
    { name: 'Brown', value: 7 },
    { name: 'Mixed', value: 3 }
  ];

  const mockSizeData = [
    { name: '200ml', value: 12 },
    { name: '500ml', value: 48 },
    { name: '1L', value: 20 },
    { name: '2L', value: 7 }
  ];

  const mockMaterialData = [
    { name: 'PET', value: 82 },
    { name: 'Non-PET', value: 5 }
  ];

  const mockBrandData = [
    { name: 'Bisleri', value: 25 },
    { name: 'Kinley', value: 18 },
    { name: 'Aquafina', value: 15 },
    { name: 'Coca-Cola', value: 12 },
    { name: 'Generic', value: 17 }
  ];

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize="11"
        fontWeight="600"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="space-y-8 relative">
      {/* Professional Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-40 h-40 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full opacity-8 animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-60 left-20 w-32 h-32 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full opacity-6 animate-pulse" style={{ animationDelay: '3s', animationDuration: '10s' }} />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-br from-emerald-200 to-emerald-300 rounded-full opacity-10 animate-pulse" style={{ animationDelay: '1s', animationDuration: '6s' }} />
      </div>

      {/* Professional Header */}
      <div className="relative z-10">
        <h1 className="text-3xl font-bold text-slate-800">Analytics Dashboard</h1>
        <p className="mt-2 text-lg text-slate-600">
          Detailed breakdown and insights from your bottle analysis
        </p>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {/* Color Distribution Pie Chart */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
          <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
            🎨 Color Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={mockColorData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                stroke="#fff"
                strokeWidth={2}
              >
                {mockColorData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Size Distribution Bar Chart */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
          <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
            📏 Size Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockSizeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#475569', fontSize: 12, fontWeight: 'bold' }}
                axisLine={{ stroke: '#cbd5e1' }}
              />
              <YAxis 
                tick={{ fill: '#475569', fontSize: 12, fontWeight: 'bold' }}
                axisLine={{ stroke: '#cbd5e1' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Bar 
                dataKey="value" 
                fill="#3B82F6" 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Material Breakdown Donut Chart */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
          <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
            ♻️ Material Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={mockMaterialData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={100}
                innerRadius={40}
                fill="#8884d8"
                dataKey="value"
                stroke="#fff"
                strokeWidth={2}
              >
                <Cell fill="#10B981" />
                <Cell fill="#EF4444" />
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Brand Distribution Horizontal Bar Chart */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
          <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
            🏷️ Brand Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockBrandData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                type="number" 
                tick={{ fill: '#475569', fontSize: 12, fontWeight: 'bold' }}
                axisLine={{ stroke: '#cbd5e1' }}
              />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={80} 
                tick={{ fill: '#475569', fontSize: 12, fontWeight: 'bold' }}
                axisLine={{ stroke: '#cbd5e1' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }} 
              />
              <Bar 
                dataKey="value" 
                fill="#F59E0B" 
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden relative z-10">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
          <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
            📊 Detailed Bottle List
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-800 uppercase tracking-wider">#</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-800 uppercase tracking-wider">Color</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-800 uppercase tracking-wider">Material</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-800 uppercase tracking-wider">Size</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-800 uppercase tracking-wider">Brand</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-800 uppercase tracking-wider">Weight (g)</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-800 uppercase tracking-wider">Confidence</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {bottles.slice(0, 15).map((bottle, index) => (
                <tr key={bottle.id} className={`${index % 2 === 0 ? 'bg-slate-50/50' : 'bg-white'} hover:bg-slate-100 transition-colors duration-200`}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-800">#{bottle.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-800">
                    <div className="flex items-center">
                      <span 
                        className="w-3 h-3 rounded-full mr-2 border border-slate-400"
                        style={{ backgroundColor: COLORS[bottle.color] || '#6B7280' }}
                      ></span>
                      <span className="capitalize font-medium">{bottle.color.replace('_', ' ')}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-800">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                      bottle.material === 'PET' 
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200' 
                        : 'bg-red-100 text-red-800 border-red-200'
                    }`}>
                      {bottle.material}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-800">{bottle.size}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-800">{bottle.brand}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-800">{bottle.weight}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-800">{bottle.confidence}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {bottles.length > 15 && (
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
            <p className="text-sm text-slate-700 text-center font-medium">
              Showing first 15 bottles of {bottles.length} total analyzed bottles
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
