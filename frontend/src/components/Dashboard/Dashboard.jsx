import { useState } from 'react';
import { BarChart3, FileText, Upload, Download, Recycle, ArrowDown, Sparkles, Target, Zap } from 'lucide-react';
import UploadPage from '../Upload/UploadPage';
import ResultsPage from '../Results/ResultsPage';
import AnalyticsPage from '../Analytics/AnalyticsPage';
import ApiService from '../../services/api';

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [activeTab, setActiveTab] = useState('results');
  const [loading, setLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);

  const [error, setError] = useState(null);

  const handleAnalyze = async (imagePreviews) => {
    setLoading(true);
    setError(null);

    try {
      // Extract actual files from previews
      const files = imagePreviews.map(preview => preview.file);
      
      // Call backend API
      const response = await ApiService.analyzeImages(files);
      
      if (response.success) {
        const { bottles, stats, pricing } = response.data;
        
        setAnalysisData({
          bottles,
          stats,
          pricing,
          imagePreviews, // Keep the image previews for display
        });

        setCurrentPage('results');
        setActiveTab('results');
      } else {
        throw new Error(response.message || 'Analysis failed');
      }
    } catch (error) {
      console.error('Analysis error:', error);
      setError(error.message || 'Failed to analyze images. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleNewBatch = () => {
    setCurrentPage('upload');
    setAnalysisData(null);
    setError(null);
  };

  // Export functions
  const exportToCSV = () => {
    if (!analysisData) return;
    
    const headers = ['ID', 'Color', 'Material', 'Size', 'Brand', 'Weight (g)', 'Confidence (%)'];
    const csvContent = [
      headers.join(','),
      ...analysisData.bottles.map(bottle => [
        bottle.id,
        bottle.color.replace('_', ' '),
        bottle.material,
        bottle.size,
        bottle.brand,
        bottle.weight,
        bottle.confidence
      ].join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bottle_analysis_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const exportToPDF = () => {
    if (!analysisData) return;
    window.print();
  };

  const scrollToUpload = () => {
    const uploadSection = document.getElementById('upload-section');
    if (uploadSection) {
      uploadSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center relative overflow-hidden">
        {/* Professional Loading Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full opacity-20 animate-pulse" style={{ animationDuration: '3s' }} />
          <div className="absolute bottom-40 right-20 w-24 h-24 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full opacity-15 animate-pulse" style={{ animationDelay: '1s', animationDuration: '4s' }} />
          <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-gradient-to-br from-emerald-200 to-emerald-300 rounded-full opacity-10 animate-pulse" style={{ animationDelay: '2s', animationDuration: '5s' }} />
        </div>
        
        <div className="text-center z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white shadow-xl border border-slate-200 mb-6">
            <div className="w-10 h-10 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <h2 className="text-2xl font-semibold text-slate-800 mb-3">Analyzing Images...</h2>
          <p className="text-slate-600">Processing your bottle images with AI technology</p>
          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg max-w-md mx-auto">
              <p className="text-red-700 font-medium">{error}</p>
              <button
                onClick={() => {
                  setLoading(false);
                  setError(null);
                  setCurrentPage('upload');
                }}
                className="mt-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (currentPage === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 relative overflow-hidden">
        {/* Professional Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-40 h-40 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full opacity-20 animate-pulse" style={{ animationDuration: '6s' }} />
          <div className="absolute bottom-40 right-20 w-32 h-32 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full opacity-15 animate-pulse" style={{ animationDelay: '2s', animationDuration: '8s' }} />
          <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-gradient-to-br from-emerald-200 to-emerald-300 rounded-full opacity-10 animate-pulse" style={{ animationDelay: '4s', animationDuration: '7s' }} />
          <div className="absolute bottom-20 left-1/3 w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full opacity-12 animate-pulse" style={{ animationDelay: '1s', animationDuration: '5s' }} />
        </div>

        {/* Professional Navigation */}
        <nav className="bg-white/90 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <button 
                onClick={() => setCurrentPage('landing')}
                className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-200"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg flex items-center justify-center">
                  <Recycle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-800">PET Perplexity</h1>
                  <p className="text-xs text-slate-500">Polymer Analysis System</p>
                </div>
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 p-6 rounded-2xl shadow-xl">
                <Recycle className="w-12 h-12 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl font-bold text-slate-800 mb-6 leading-tight">
              Advanced Polymer<br />
              <span className="text-emerald-600">Analysis System</span>
            </h1>
            <p className="text-xl text-slate-600 mb-4 font-medium">
              AI-Powered Bottle Recognition & Recycling Value Assessment
            </p>
            <p className="text-lg text-slate-500 max-w-3xl mx-auto mb-10 leading-relaxed">
              Upload multiple bottle images and receive comprehensive polymer composition analysis, 
              material classification, and accurate recycling value estimates using advanced machine learning technology.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button
                onClick={scrollToUpload}
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Start Analysis
                <ArrowDown className="w-5 h-5 ml-2" />
              </button>
              <button
                onClick={scrollToUpload}
                className="inline-flex items-center px-8 py-4 bg-white text-slate-700 rounded-xl hover:bg-slate-50 transition-all duration-300 font-semibold text-lg border border-slate-200 shadow-sm hover:shadow-md"
              >
                Learn More
              </button>
            </div>

            {/* Professional Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-md hover:shadow-lg transition-all duration-300">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4">AI-Powered Recognition</h3>
                <p className="text-slate-600 leading-relaxed">Advanced deep learning algorithms provide 95%+ accuracy in polymer identification and material classification</p>
              </div>
              
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-md hover:shadow-lg transition-all duration-300">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Target className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4">Batch Processing</h3>
                <p className="text-slate-600 leading-relaxed">Upload and analyze multiple bottle images simultaneously for efficient large-scale processing workflows</p>
              </div>
              
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-md hover:shadow-lg transition-all duration-300">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4">Instant Analytics</h3>
                <p className="text-slate-600 leading-relaxed">Comprehensive analysis reports with detailed breakdowns, value estimates, and exportable data formats</p>
              </div>
            </div>
          </div>
        </div>

        {/* Upload Section */}
        <div id="upload-section" className="relative z-10">
          <UploadPage onAnalyze={handleAnalyze} />
        </div>
      </div>
    );
  }

  if (currentPage === 'upload') {
    return <UploadPage onAnalyze={handleAnalyze} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 relative overflow-hidden">
      {/* Professional Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full opacity-15 animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-40 right-20 w-24 h-24 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full opacity-10 animate-pulse" style={{ animationDelay: '2s', animationDuration: '6s' }} />
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-gradient-to-br from-emerald-200 to-emerald-300 rounded-full opacity-12 animate-pulse" style={{ animationDelay: '1s', animationDuration: '5s' }} />
      </div>

      {/* Professional Top Navigation */}
      <nav className="bg-white/90 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-6">
              <button 
                onClick={() => setCurrentPage('landing')}
                className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-200"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg flex items-center justify-center">
                  <Recycle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-800">PET Perplexity</h1>
                  <p className="text-xs text-slate-500">Analysis Results</p>
                </div>
              </button>
              
              {/* Professional Navigation Tabs */}
              <div className="flex space-x-1">
                <button
                  onClick={() => setActiveTab('results')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeTab === 'results'
                      ? 'bg-emerald-100 text-emerald-800 shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <FileText className="w-4 h-4 inline mr-2" />
                  Results
                </button>
                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeTab === 'analytics'
                      ? 'bg-emerald-100 text-emerald-800 shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <BarChart3 className="w-4 h-4 inline mr-2" />
                  Analytics
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={handleNewBatch}
                className="inline-flex items-center px-4 py-2 border border-slate-300 rounded-lg text-slate-700 bg-white hover:bg-slate-50 transition-all duration-300 text-sm font-medium shadow-sm"
              >
                <Upload className="w-4 h-4 mr-2" />
                New Analysis
              </button>
              <div className="flex items-center space-x-2">
                <button
                  onClick={exportToCSV}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 text-sm font-medium shadow-sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  CSV
                </button>
                <button
                  onClick={exportToPDF}
                  className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-300 text-sm font-medium shadow-sm"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {activeTab === 'results' && analysisData && (
          <ResultsPage
            bottles={analysisData.bottles}
            stats={analysisData.stats}
            pricing={analysisData.pricing}
            imagePreviews={analysisData.imagePreviews}
          />
        )}

        {activeTab === 'analytics' && analysisData && (
          <AnalyticsPage bottles={analysisData.bottles} />
        )}
      </div>
    </div>
  );
}
