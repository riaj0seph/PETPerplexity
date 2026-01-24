import { Package, CheckCircle, Weight, AlertCircle, Recycle, Sparkles, Target } from 'lucide-react';

const StatCard = ({ icon: Icon, title, value, color = 'emerald' }) => {
  const colorClasses = {
    emerald: 'text-emerald-700 bg-emerald-100 border-emerald-200',
    blue: 'text-blue-700 bg-blue-100 border-blue-200',
    orange: 'text-orange-700 bg-orange-100 border-orange-200',
    slate: 'text-slate-700 bg-slate-100 border-slate-200'
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-xl ${colorClasses[color]} border`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <div className="text-2xl font-bold text-slate-800">{value}</div>
          <div className="text-sm text-slate-600 font-medium">{title}</div>
        </div>
      </div>
    </div>
  );
};

const BottleCard = ({ bottle }) => {
  const getColorDot = (color) => {
    const colorMap = {
      clear: '#E5E7EB',
      light_blue: '#3B82F6',
      green: '#10B981',
      brown: '#F59E0B',
      mixed: '#6B7280'
    };
    return colorMap[color] || '#6B7280';
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-4 hover:shadow-lg hover:border-slate-300 transition-all duration-300">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-slate-800">Bottle #{bottle.id}</h4>
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
          bottle.material === 'PET' 
            ? 'bg-emerald-100 text-emerald-800 border-emerald-200' 
            : 'bg-red-100 text-red-800 border-red-200'
        }`}>
          {bottle.material}
        </span>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <span 
            className="w-3 h-3 rounded-full border border-slate-400"
            style={{ backgroundColor: getColorDot(bottle.color) }}
          ></span>
          <span className="text-slate-700 font-medium capitalize">{bottle.color.replace('_', ' ')}</span>
        </div>
        
        <div className="text-slate-700">Size: {bottle.size}</div>
        <div className="text-slate-700">Brand: {bottle.brand}</div>
        <div className="text-slate-700">Weight: ~{bottle.weight}g</div>
        
        <div className="mt-3">
          <div className="flex justify-between text-xs text-slate-700 mb-1">
            <span>Confidence</span>
            <span>{bottle.confidence}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2 border border-slate-300">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${bottle.confidence}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ResultsPage({ bottles, stats, pricing }) {
  return (
    <div className="space-y-8 relative">
      {/* Professional Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full opacity-10 animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full opacity-8 animate-pulse" style={{ animationDelay: '2s', animationDuration: '8s' }} />
      </div>

      {/* Professional Header */}
      <div className="relative z-10">
        <h1 className="text-3xl font-bold text-slate-800">Analysis Results</h1>
        <p className="mt-2 text-lg text-slate-600">
          Comprehensive breakdown of your bottle analysis
        </p>
      </div>

      {/* Summary Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        <StatCard 
          icon={Package} 
          title="Total Bottles" 
          value={stats.totalBottles} 
          color="blue"
        />
        <StatCard 
          icon={CheckCircle} 
          title="PET Rate" 
          value={`${stats.petRate}%`} 
          color="emerald"
        />
        <StatCard 
          icon={Weight} 
          title="Total Weight" 
          value={`${stats.totalWeight} kg`} 
          color="orange"
        />
        <StatCard 
          icon={AlertCircle} 
          title="Quality Grade" 
          value={`Grade ${stats.grade}`} 
          color="slate"
        />
      </div>

      {/* Detection Results Section */}
      <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 relative z-10">
        <h3 className="text-xl font-semibold text-slate-800 mb-4">Detection Summary</h3>
        <div className="bg-emerald-50 rounded-xl p-6 text-center border border-emerald-200">
          <div className="text-emerald-600 text-xl font-semibold mb-2">✓ Analysis Complete</div>
          <div className="text-slate-700">Successfully detected {stats.totalBottles} bottles with high accuracy</div>
        </div>
      </div>

      {/* Pricing Breakdown */}
      <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 relative z-10">
        <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
          💰 Estimated Value
        </h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center py-3 px-4 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-700 font-medium">Clear PET: {pricing.clearWeight} kg × ₹45/kg</span>
            <span className="font-bold text-lg text-slate-800">₹{pricing.clearValue}</span>
          </div>
          <div className="flex justify-between items-center py-3 px-4 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-slate-700 font-medium">Colored PET: {pricing.coloredWeight} kg × ₹32/kg</span>
            <span className="font-bold text-lg text-slate-800">₹{pricing.coloredValue}</span>
          </div>
          <div className="border-t border-slate-300 pt-4">
            <div className="flex justify-between items-center py-4 px-6 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl text-white shadow-lg">
              <span className="text-xl font-bold">Total Estimated Value</span>
              <span className="text-2xl font-bold">₹{pricing.totalValue}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Detected Bottles Grid */}
      <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
            🔍 Detected Bottles ({stats.totalBottles})
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {bottles.slice(0, 20).map((bottle) => (
            <BottleCard key={bottle.id} bottle={bottle} />
          ))}
        </div>
        {bottles.length > 20 && (
          <div className="mt-6 text-center">
            <div className="bg-slate-50 px-4 py-3 rounded-xl border border-slate-200">
              <p className="text-slate-700 font-medium">
                Showing first 20 bottles of {bottles.length} total
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
