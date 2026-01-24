import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Package, CheckCircle, Weight, AlertCircle } from 'lucide-react';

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
  const getBottleStyle = (color) => {
    const colorMap = {
      clear: {
        background: 'rgba(255, 255, 255, 0.05)',
        border: '2px solid #9CA3AF',
        textColor: 'text-slate-800',
        backdropFilter: 'backdrop-blur-sm'
      },
      light_blue: {
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(59, 130, 246, 0.12) 100%)',
        border: '2px solid rgba(59, 130, 246, 0.6)',
        textColor: 'text-slate-800',
        backdropFilter: 'backdrop-blur-sm'
      },
      green: {
        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(16, 185, 129, 0.12) 100%)',
        border: '2px solid rgba(16, 185, 129, 0.6)',
        textColor: 'text-slate-800',
        backdropFilter: 'backdrop-blur-sm'
      },
      brown: {
        background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(245, 158, 11, 0.12) 100%)',
        border: '2px solid rgba(245, 158, 11, 0.6)',
        textColor: 'text-slate-800',
        backdropFilter: 'backdrop-blur-sm'
      },
      mixed: {
        background: 'linear-gradient(135deg, rgba(107, 114, 128, 0.08) 0%, rgba(107, 114, 128, 0.12) 100%)',
        border: '2px solid rgba(107, 114, 128, 0.6)',
        textColor: 'text-slate-800',
        backdropFilter: 'backdrop-blur-sm'
      }
    };
    return colorMap[color] || colorMap.mixed;
  };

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

  const bottleStyle = getBottleStyle(bottle.color);

  return (
    <div 
      className={`rounded-lg shadow-md p-4 hover:shadow-lg transition-all duration-300 ${bottleStyle.textColor} relative overflow-hidden`}
      style={{
        background: bottleStyle.background,
        border: bottleStyle.border,
        backdropFilter: bottleStyle.backdropFilter
      }}
    >
      {/* Bottle shape highlight effect */}
      <div 
        className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-2 rounded-b-full opacity-20"
        style={{ backgroundColor: getColorDot(bottle.color) }}
      ></div>
      
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold">Instance #{bottle.instance}</h4>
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
            className="w-3 h-3 rounded-full border border-white shadow-sm"
            style={{ backgroundColor: getColorDot(bottle.color) }}
          ></span>
          <span className="font-medium capitalize">{bottle.color.replace('_', ' ')}</span>
        </div>
        
        <div>Size: {bottle.size}</div>
        <div>Brand: {bottle.brand}</div>
        <div>Weight: ~{bottle.weight}g</div>
        <div>Source: {bottle.source_image}</div>
        
        {/* Coordinates Display */}
        <div className="mt-2 p-2 bg-slate-100 rounded text-xs">
          <div className="font-medium mb-1">Coordinates:</div>
          <div>x1: {bottle.coordinates?.x1}, y1: {bottle.coordinates?.y1}</div>
          <div>x2: {bottle.coordinates?.x2}, y2: {bottle.coordinates?.y2}</div>
        </div>
        
        <div className="mt-3">
          <div className="flex justify-between text-xs mb-1">
            <span>Confidence</span>
            <span>{bottle.confidence}%</span>
          </div>
          <div className="w-full bg-white/30 rounded-full h-2 border border-white/50">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full transition-all duration-300 shadow-sm"
              style={{ width: `${bottle.confidence}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ResultsPage() {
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

  const { bottles, stats, pricing, imagePreviews = [] } = analysisData;
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 24; // Show 24 bottles per page as requested
  
  // Calculate pagination
  const totalPages = Math.ceil(bottles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentBottles = bottles.slice(startIndex, endIndex);
  
  const goToPage = (page) => {
    setCurrentPage(page);
    // Scroll to bottles section when changing pages
    const bottlesSection = document.getElementById('bottles-section');
    if (bottlesSection) {
      bottlesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Analysis Status */}
          <div className="bg-emerald-50 rounded-xl p-6 text-center border border-emerald-200">
            <div className="text-emerald-600 text-xl font-semibold mb-2">✓ Analysis Complete</div>
            <div className="text-slate-700">Successfully detected {stats.totalBottles} bottles with high accuracy</div>
          </div>
          
          {/* Uploaded Images */}
          {imagePreviews && imagePreviews.length > 0 && (
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h4 className="text-lg font-semibold text-slate-800 mb-3">Analyzed Images ({imagePreviews.length})</h4>
              <div className="grid grid-cols-2 gap-2">
                {imagePreviews.slice(0, 4).map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image.preview}
                      alt={`Analyzed image ${index + 1}`}
                      className="w-full h-20 object-cover rounded-lg border border-slate-300"
                    />
                    <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1 py-0.5 rounded">
                      {image.name.split('.')[0].substring(0, 8)}...
                    </div>
                  </div>
                ))}
                {imagePreviews.length > 4 && (
                  <div className="flex items-center justify-center bg-slate-200 rounded-lg h-20 text-slate-600 text-sm font-medium">
                    +{imagePreviews.length - 4} more
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Processed Images with Bounding Boxes */}
      {analysisData.processed_images && analysisData.processed_images.length > 0 && (
        <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 relative z-10">
          <h3 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
            📸 Processed Images with Detections
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {analysisData.processed_images.map((processedImg, index) => (
              <div key={index} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                <h4 className="text-lg font-medium text-slate-800 mb-2">{processedImg.filename}</h4>
                <div className="relative">
                  <img
                    src={processedImg.processed_image}
                    alt={`Processed ${processedImg.filename}`}
                    className="w-full rounded-lg border border-slate-300"
                  />
                  <div className="absolute top-2 right-2 bg-emerald-600 text-white text-xs px-2 py-1 rounded">
                    {processedImg.detections_count} bottles detected
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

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
      <div id="bottles-section" className="bg-white rounded-xl shadow-md border border-slate-200 p-6 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
            🔍 Detected Bottles ({stats.totalBottles})
          </h3>
          <div className="text-sm text-slate-600">
            Showing {startIndex + 1}-{Math.min(endIndex, bottles.length)} of {bottles.length} bottles
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6 p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl relative">
          {/* Subtle pattern background */}
          <div className="absolute inset-0 opacity-5 rounded-xl" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)`,
            backgroundSize: '20px 20px'
          }}></div>
          {currentBottles.map((bottle) => (
            <div key={bottle.id} className="relative z-10">
              <BottleCard bottle={bottle} />
            </div>
          ))}
        </div>
        
        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-200 pt-6">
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
