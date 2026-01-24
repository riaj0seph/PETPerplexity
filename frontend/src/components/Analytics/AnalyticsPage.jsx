import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const COLORS = {
  clear: '#10B981',
  light_blue: '#3B82F6', 
  green: '#059669',
  brown: '#F59E0B',
  mixed: '#6B7280'
};

const CHART_COLORS = {
  'Clear': '#A7F3D0',      // Light green for clear bottles
  'Light Blue': '#3B82F6', // Blue for blue bottles  
  'Green': '#059669',      // Dark green for green bottles
  'Brown': '#F59E0B',      // Brown for brown bottles
  'Mixed': '#6B7280'       // Gray for mixed bottles
};

// Distribution calculation functions
const getColorDistribution = (bottles) => {
  const distribution = {
    clear: 0,
    light_blue: 0,
    green: 0,
    brown: 0,
    mixed: 0
  };
  
  bottles.forEach(bottle => {
    distribution[bottle.color] = (distribution[bottle.color] || 0) + 1;
  });

  return Object.entries(distribution).map(([name, value]) => ({
    name: name.replace('_', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    value,
  }));
};

const getSizeDistribution = (bottles) => {
  const distribution = {
    '200ml': 0,
    '500ml': 0,
    '1L': 0,
    '2L': 0
  };
  
  bottles.forEach(bottle => {
    distribution[bottle.size] = (distribution[bottle.size] || 0) + 1;
  });

  return Object.entries(distribution).map(([name, value]) => ({
    name,
    value,
  }));
};

const getMaterialDistribution = (bottles) => {
  const distribution = {};
  bottles.forEach(bottle => {
    distribution[bottle.material] = (distribution[bottle.material] || 0) + 1;
  });

  return Object.entries(distribution).map(([name, value]) => ({
    name,
    value,
  }));
};

const getBrandDistribution = (bottles) => {
  const distribution = {};
  bottles.forEach(bottle => {
    distribution[bottle.brand] = (distribution[bottle.brand] || 0) + 1;
  });

  return Object.entries(distribution)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

export default function AnalyticsPage() {
  const { analysisData } = useOutletContext();
  
  if (!analysisData) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-slate-800 mb-2">No Analysis Data</h2>
          <p className="text-slate-600">Please upload and analyze images first.</p>
        </div>
      </div>
    );
  }

  const { bottles } = analysisData;
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20; // Show 20 bottles per page in table
  
  // Calculate pagination for table
  const totalPages = Math.ceil(bottles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentBottles = bottles.slice(startIndex, endIndex);
  
  const goToPage = (page) => {
    setCurrentPage(page);
    // Scroll to table section when changing pages
    const tableSection = document.getElementById('table-section');
    if (tableSection) {
      tableSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  
  const goToPrevious = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };
  
  const goToNext = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };
  
  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  // Get row background color based on bottle color
  const getRowStyle = (color, index) => {
    const colorMap = {
      clear: {
        background: (startIndex + index) % 2 === 0 
          ? 'rgba(255, 255, 255, 0.4)' 
          : 'rgba(248, 250, 252, 0.4)',
        border: '2px solid rgba(156, 163, 175, 0.8)'
      },
      light_blue: {
        background: (startIndex + index) % 2 === 0 
          ? 'rgba(59, 130, 246, 0.05)' 
          : 'rgba(59, 130, 246, 0.02)',
        border: '2px solid rgba(59, 130, 246, 0.6)'
      },
      green: {
        background: (startIndex + index) % 2 === 0 
          ? 'rgba(16, 185, 129, 0.05)' 
          : 'rgba(16, 185, 129, 0.02)',
        border: '2px solid rgba(16, 185, 129, 0.6)'
      },
      brown: {
        background: (startIndex + index) % 2 === 0 
          ? 'rgba(245, 158, 11, 0.05)' 
          : 'rgba(245, 158, 11, 0.02)',
        border: '2px solid rgba(245, 158, 11, 0.6)'
      },
      mixed: {
        background: (startIndex + index) % 2 === 0 
          ? 'rgba(107, 114, 128, 0.05)' 
          : 'rgba(107, 114, 128, 0.02)',
        border: '2px solid rgba(107, 114, 128, 0.6)'
      }
    };
    return colorMap[color] || colorMap.mixed;
  };
  
  const colorData = getColorDistribution(bottles);
  const sizeData = getSizeDistribution(bottles);
  const materialData = getMaterialDistribution(bottles);
  const brandData = getBrandDistribution(bottles);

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
                data={colorData}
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
                {colorData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CHART_COLORS[entry.name] || '#6B7280'} />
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
            <BarChart data={sizeData}>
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
                data={materialData}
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
            <BarChart data={brandData} layout="horizontal">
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
      <div id="table-section" className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden relative z-10">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
              📊 Detailed Bottle List
            </h3>
            <div className="text-sm text-slate-600">
              Showing {startIndex + 1}-{Math.min(endIndex, bottles.length)} of {bottles.length} bottles
            </div>
          </div>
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
              {currentBottles.map((bottle, index) => {
                const rowStyle = getRowStyle(bottle.color, index);
                return (
                  <tr 
                    key={bottle.id} 
                    className="hover:bg-slate-100 transition-colors duration-200"
                    style={{
                      background: rowStyle.background,
                      borderLeft: rowStyle.border
                    }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-800">#{bottle.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-800">
                      <div className="flex items-center">
                        <span 
                          className="w-4 h-4 rounded-full mr-3 border-2 border-white shadow-sm"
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
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-t border-slate-200">
            <div className="flex items-center gap-2">
              <button
                onClick={goToPrevious}
                disabled={currentPage === 1}
                className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  currentPage === 1
                    ? 'text-slate-400 cursor-not-allowed'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </button>
            </div>
            
            <div className="flex items-center gap-1">
              {getPageNumbers().map((page, index) => (
                <button
                  key={index}
                  onClick={() => typeof page === 'number' && goToPage(page)}
                  disabled={page === '...'}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    page === currentPage
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : page === '...'
                      ? 'text-slate-400 cursor-default'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={goToNext}
                disabled={currentPage === totalPages}
                className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  currentPage === totalPages
                    ? 'text-slate-400 cursor-not-allowed'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
