import { useState } from 'react';
import { BarChart3, FileText, Upload, Download, Recycle, ArrowDown, Sparkles, Target, Zap, Leaf, TreePine, Waves } from 'lucide-react';
import UploadPage from '../Upload/UploadPage';
import ResultsPage from '../Results/ResultsPage';
import AnalyticsPage from '../Analytics/AnalyticsPage';
import { generateMockBottles, calculateStats, calculatePricing } from '../../utils/mockData';
import { exportToCSV, exportToPDF } from '../../utils/exportUtils';
import image1 from './img/image 1.png';
import image2 from './img/image 2.png';

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [activeTab, setActiveTab] = useState('results');
  const [loading, setLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);

  const handleAnalyze = (imagePreviews) => {
    setLoading(true);

    setTimeout(() => {
      const bottles = generateMockBottles(87);
      const stats = calculateStats(bottles);
      const pricing = calculatePricing(bottles);

      setAnalysisData({
        bottles,
        stats,
        pricing,
        imagePreviews, // Now handling multiple images
      });

      setCurrentPage('results');
      setActiveTab('results');
      setLoading(false);
    }, 2000);
  };

  const handleNewBatch = () => {
    setCurrentPage('upload');
    setAnalysisData(null);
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

  const scrollToUpload = () => {
    const uploadSection = document.getElementById('upload-section');
    if (uploadSection) {
      uploadSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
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
        </div>
      </div>
    );
  }

  if (currentPage === 'landing') {
    return (
      <div className="min-h-screen bg-[#f6f8fb] relative overflow-hidden">
        {/* Ambient blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -left-20 -top-10 w-72 h-72 bg-emerald-200/50 blur-3xl rounded-full" />
          <div className="absolute right-10 top-24 w-64 h-64 bg-emerald-100/60 blur-3xl rounded-full" />
          <div className="absolute -right-24 bottom-10 w-80 h-80 bg-slate-200/70 blur-3xl rounded-full" />
        </div>

        {/* Top bar */}
        <nav className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-md">
                <Recycle className="w-5 h-5 text-white" />
              </div>
              <div className="flex items-center gap-2 text-lg font-semibold text-slate-800">
                <span className="text-emerald-700">PET</span>
                <span className="text-slate-700">- Perplexity</span>
              </div>
            </div>
            <button className="text-slate-600 hover:text-emerald-700 font-semibold transition-colors" onClick={scrollToContact}>
              Contact Us
            </button>
          </div>
        </nav>

        <main className="relative z-10 max-w-7xl mx-auto px-4 py-16 lg:py-24 min-h-[75vh]">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <div className="space-y-6 opacity-0 -translate-x-8 animate-[slideInLeft_0.8s_ease-out_0.1s_forwards]">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white shadow-sm border border-slate-200 text-sm font-semibold text-emerald-700">
                AI-Powered Bottle Recognition & Recycling Value Assessment
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                Advanced Polymer
                <br />
                <span className="text-emerald-700">Analysis System</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                Upload multiple bottle images and receive comprehensive polymer composition analysis, material classification, and accurate recycling value estimates using advanced machine learning technology.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-12">
                <button
                  onClick={scrollToUpload}
                  className="inline-flex items-center justify-center px-6 py-4 rounded-xl bg-emerald-700 text-white font-semibold shadow-md hover:shadow-lg transition-transform duration-200 hover:-translate-y-0.5"
                >
                  Start Analysis
                  <ArrowDown className="w-5 h-5 ml-2" />
                </button>
                <button
                  onClick={scrollToUpload}
                  className="inline-flex items-center justify-center px-6 py-4 rounded-xl bg-white text-slate-800 font-semibold border border-slate-200 shadow-sm hover:shadow-md transition-transform duration-200 hover:-translate-y-0.5"
                >
                  Learn More
                </button>
              </div>
            </div>

            {/* Analytics preview images - Adjust values in style for easy positioning */}
            <div className="relative w-full h-full opacity-0 translate-x-8 animate-[slideInRight_0.8s_ease-out_0.3s_forwards] hidden lg:block">
              {/* Image 1 (Analytics Dashboard) - Top image */}
              <div 
                className="absolute w-full max-w-[420px]" 
                style={{ 
                  top: 'px',      /* Adjust vertical position - increase to move down */
                  right: '160px'    /* Adjust horizontal position - increase to move left */
                }}
              >
                <img 
                  src={image2} 
                  alt="Analytics Dashboard Preview" 
                  className="w-full h-auto rounded-2xl"
                />
              </div>

              {/* Image 2 (Analysis Results) - Bottom overlapping image */}
              <div 
                className="absolute max-w-[420px]"  /* Change max-w value to scale: max-w-[300px] smaller, max-w-[450px] larger */
                style={{ 
                  top: '220px',    /* Adjust vertical position - increase to move down, decrease to move up */
                  right: '-50px'     /* Adjust horizontal position - increase to move left, decrease to move right */
                }}
              >
                <img 
                  src={image1} 
                  alt="Analysis Results Preview" 
                  className="w-full h-auto rounded-2xl"
                />
              </div>
            </div>
          </div>
        </main>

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
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg flex items-center justify-center">
                  <Recycle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-800">PET Perplexity</h1>
                  <p className="text-xs text-slate-500">Analysis Results</p>
                </div>
              </div>
              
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
          />
        )}

        {activeTab === 'analytics' && analysisData && (
          <AnalyticsPage bottles={analysisData.bottles} />
        )}
      </div>
    </div>
  );
}
