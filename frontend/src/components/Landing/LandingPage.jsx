import { ArrowDown, Sparkles, Target, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import image1 from '../Dashboard/img/image 1.png';
import image2 from '../Dashboard/img/image 2.png';

export default function LandingPage() {
  const navigate = useNavigate();

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartAnalysis = () => {
    navigate('/upload');
  };

  return (
    <div className="min-h-screen bg-[#f6f8fb] relative overflow-hidden">
      {/* Ambient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-20 -top-10 w-72 h-72 bg-emerald-200/50 blur-3xl rounded-full" />
        <div className="absolute right-10 top-24 w-64 h-64 bg-emerald-100/60 blur-3xl rounded-full" />
        <div className="absolute -right-24 bottom-10 w-80 h-80 bg-slate-200/70 blur-3xl rounded-full" />
      </div>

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
                onClick={handleStartAnalysis}
                className="inline-flex items-center justify-center px-6 py-4 rounded-xl bg-emerald-700 text-white font-semibold shadow-md hover:shadow-lg transition-transform duration-200 hover:-translate-y-0.5"
              >
                Start Analysis
                <ArrowDown className="w-5 h-5 ml-2" />
              </button>
              <button
                onClick={handleStartAnalysis}
                className="inline-flex items-center justify-center px-6 py-4 rounded-xl bg-white text-slate-800 font-semibold border border-slate-200 shadow-sm hover:shadow-md transition-transform duration-200 hover:-translate-y-0.5"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Analytics preview images */}
          <div className="relative w-full h-full opacity-0 translate-x-8 animate-[slideInRight_0.8s_ease-out_0.3s_forwards] hidden lg:block">
            {/* Image 1 (Analytics Dashboard) - Top image */}
            <div 
              className="absolute w-full max-w-[420px]" 
              style={{ 
                top: '0px',
                right: '160px'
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
              className="absolute max-w-[420px]"
              style={{ 
                top: '220px',
                right: '-50px'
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

      {/* Professional Features Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose Our System?</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Advanced technology meets practical solutions for comprehensive polymer analysis
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 text-center hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">AI-Powered Analysis</h3>
            <p className="text-slate-600">Advanced machine learning algorithms for precise polymer identification and classification</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 text-center hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Batch Processing</h3>
            <p className="text-slate-600">Upload and analyze multiple bottle images simultaneously for efficient workflow</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 text-center hover:shadow-lg transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Instant Results</h3>
            <p className="text-slate-600">Get comprehensive analysis reports with detailed breakdowns and value estimates</p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="relative z-10 py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Get in Touch</h2>
          <p className="text-slate-600 mb-8">Have questions about our polymer analysis system?</p>
          <a 
            href="mailto:petperplexity@iitism.ac.in" 
            className="inline-flex items-center text-emerald-700 hover:text-emerald-800 font-medium transition-colors duration-200 text-lg"
          >
            petperplexity@iitism.ac.in
          </a>
        </div>
      </div>
    </div>
  );
}