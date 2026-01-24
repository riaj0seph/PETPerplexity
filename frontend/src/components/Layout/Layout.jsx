import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { BarChart3, FileText, Upload, Download, Recycle } from 'lucide-react';
import { exportToCSV, exportToPDF } from '../../utils/exportUtils';
import ApiService from '../../services/api';

export default function Layout() {
  const [loading, setLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleAnalyze = async (imagePreviews) => {
    setLoading(true);

    try {
      // Extract files from previews
      const files = imagePreviews.map(preview => preview.file);
      
      // Call the real API
      const response = await ApiService.analyzeImages(files);
      
      if (response.success) {
        setAnalysisData({
          bottles: response.data.bottles,
          stats: response.data.stats,
          pricing: response.data.pricing,
          processed_images: response.data.processed_images,
          imagePreviews,
        });
        navigate('/results');
      } else {
        console.error('Analysis failed:', response.message);
        // Handle error - you might want to show an error message to the user
      }
    } catch (error) {
      console.error('Analysis error:', error);
      // Handle error - you might want to show an error message to the user
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = () => {
    if (analysisData) {
      exportToCSV(analysisData.bottles, analysisData.stats);
    }
  };

  const handleExportPDF = () => {
    if (analysisData) {
      exportToPDF(analysisData.bottles, analysisData.stats, analysisData.pricing);
    }
  };

  const isResultsOrAnalytics = location.pathname === '/results' || location.pathname === '/analytics';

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
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 relative overflow-hidden">
      {/* Professional Background Elements */}
      {isResultsOrAnalytics && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full opacity-15 animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-40 right-20 w-24 h-24 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full opacity-10 animate-pulse" style={{ animationDelay: '2s', animationDuration: '6s' }} />
          <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-gradient-to-br from-emerald-200 to-emerald-300 rounded-full opacity-12 animate-pulse" style={{ animationDelay: '1s', animationDuration: '5s' }} />
        </div>
      )}

      {/* Persistent Top Navigation */}
      <nav className="bg-white/90 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg flex items-center justify-center">
                  <Recycle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-800">PET Perplexity</h1>
                  <p className="text-xs text-slate-500">
                    {location.pathname === '/' ? 'Polymer Analysis System' :
                     location.pathname === '/upload' ? 'Upload Images' :
                     location.pathname === '/results' ? 'Analysis Results' :
                     location.pathname === '/analytics' ? 'Analytics Dashboard' : 'Analysis System'}
                  </p>
                </div>
              </div>
              
              {/* Navigation Tabs */}
              <div className="flex space-x-1">
                <button
                  onClick={() => navigate('/')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                    location.pathname === '/'
                      ? 'bg-emerald-100 text-emerald-800 shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="w-4 h-4 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  Home
                </button>
                <button
                  onClick={() => {
                    // Clear analysis data when going to upload (equivalent to "New Analysis")
                    setAnalysisData(null);
                    navigate('/upload');
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    location.pathname === '/upload'
                      ? 'bg-emerald-100 text-emerald-800 shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Upload className="w-4 h-4 inline mr-2" />
                  Upload
                </button>
                
                {/* Only show Results/Analytics tabs after analysis data exists */}
                {analysisData && (
                  <>
                    <button
                      onClick={() => navigate('/results')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                        location.pathname === '/results'
                          ? 'bg-emerald-100 text-emerald-800 shadow-sm'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <FileText className="w-4 h-4 inline mr-2" />
                      Results
                    </button>
                    <button
                      onClick={() => navigate('/analytics')}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                        location.pathname === '/analytics'
                          ? 'bg-emerald-100 text-emerald-800 shadow-sm'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <BarChart3 className="w-4 h-4 inline mr-2" />
                      Analytics
                    </button>
                  </>
                )}
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              {/* Export buttons - Only show on results/analytics pages */}
              {isResultsOrAnalytics && analysisData && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleExportCSV}
                    className="inline-flex items-center px-4 py-2 border border-slate-300 rounded-lg text-slate-700 bg-white hover:bg-slate-50 transition-all duration-300 text-sm font-medium shadow-sm"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    CSV
                  </button>
                  <button
                    onClick={handleExportPDF}
                    className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 text-sm font-medium shadow-sm"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    PDF
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <div className={`relative z-10 ${isResultsOrAnalytics ? 'max-w-7xl mx-auto px-6 lg:px-8 py-8' : ''}`}>
        <Outlet context={{ analysisData, handleAnalyze }} />
      </div>
    </div>
  );
}