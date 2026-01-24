import { useState, useCallback, useEffect, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image, CheckCircle, AlertCircle, ArrowRight, Sparkles, Target, Zap, Recycle } from 'lucide-react';

export default function UploadPage({ onAnalyze }) {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [error, setError] = useState('');

  // Refs for scroll animations
  const headerRef = useRef(null);
  const uploadCardRef = useRef(null);
  const contactRef = useRef(null);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    const elements = [headerRef.current, uploadCardRef.current, contactRef.current];
    elements.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => {
      elements.forEach(el => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    setError('');
    
    if (rejectedFiles.length > 0) {
      const rejection = rejectedFiles[0];
      if (rejection.file.size > 10 * 1024 * 1024) {
        setError('One or more files exceed 10MB limit');
      } else {
        setError('Please upload JPG, JPEG, or PNG files only');
      }
      return;
    }

    if (acceptedFiles.length > 0) {
      setSelectedFiles(acceptedFiles);
      
      // Generate previews for all files
      const previewPromises = acceptedFiles.map(file => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            resolve({
              file,
              preview: e.target.result,
              name: file.name,
              size: file.size
            });
          };
          reader.readAsDataURL(file);
        });
      });

      Promise.all(previewPromises).then(setPreviews);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png']
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: true // Enable multiple file selection
  });

  const handleAnalyze = () => {
    if (selectedFiles.length > 0 && previews.length > 0) {
      onAnalyze(previews);
    }
  };

  const removeFile = (index) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);
    setSelectedFiles(newFiles);
    setPreviews(newPreviews);
  };

  const formatFileSize = (bytes) => {
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 to-gray-100 relative overflow-hidden">
      {/* Professional Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full opacity-20 animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full opacity-15 animate-pulse" style={{ animationDelay: '2s', animationDuration: '6s' }} />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-br from-emerald-200 to-emerald-300 rounded-full opacity-10 animate-pulse" style={{ animationDelay: '1s', animationDuration: '5s' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16">
        {/* Professional Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 opacity-0 translate-y-8 animate-[slideUp_0.8s_ease-out_0.2s_forwards]">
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

        {/* Professional Header */}
        <div ref={headerRef} className="text-center mb-12 opacity-0 -translate-x-8 transition-all duration-1000 ease-out">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl shadow-lg mb-6">
            <Upload className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-4">
            Upload Bottle Images
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Upload multiple bottle images for comprehensive AI-powered polymer analysis and recycling value assessment
          </p>
        </div>

        {/* Professional Upload Card */}
        <div ref={uploadCardRef} className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden opacity-0 translate-x-8 transition-all duration-1000 ease-out">
          {/* Upload Zone */}
          <div className="p-8">
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300 ${
                isDragActive
                  ? 'border-emerald-500 bg-emerald-50'
                  : error
                  ? 'border-red-400 bg-red-50'
                  : 'border-slate-300 hover:border-emerald-500 hover:bg-emerald-50'
              }`}
            >
              <input {...getInputProps()} />
              <div className="flex flex-col items-center">
                <div className={`p-4 rounded-full mb-6 transition-all duration-300 ${
                  isDragActive 
                    ? 'bg-emerald-500 shadow-lg' 
                    : 'bg-gradient-to-br from-emerald-600 to-emerald-700 hover:shadow-lg'
                }`}>
                  <Upload className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3">
                  {isDragActive ? 'Drop files here' : 'Upload Multiple Images'}
                </h3>
                <p className="text-slate-600 mb-4">
                  Drag and drop multiple files here, or click to browse
                </p>
                <div className="bg-slate-100 px-4 py-2 rounded-lg border border-slate-200">
                  <span className="text-slate-700 font-medium text-sm">Supports JPG, JPEG, PNG up to 10MB each</span>
                </div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <span className="text-red-700 font-medium">{error}</span>
              </div>
            )}

            {/* Multiple Image Previews */}
            {previews.length > 0 && (
              <div className="mt-8">
                <h4 className="text-lg font-semibold text-slate-800 mb-4">
                  Selected Images ({previews.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {previews.map((item, index) => (
                    <div key={index} className="bg-slate-50 rounded-lg border border-slate-200 p-4 relative group">
                      <button
                        onClick={() => removeFile(index)}
                        className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600"
                      >
                        ×
                      </button>
                      <img
                        src={item.preview}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Image className="w-4 h-4 text-emerald-600" />
                          <span className="font-medium text-slate-800 text-sm truncate">{item.name}</span>
                        </div>
                        <p className="text-slate-600 text-sm">Size: {formatFileSize(item.size)}</p>
                        <div className="flex items-center gap-2 text-emerald-600 bg-emerald-100 px-2 py-1 rounded text-xs">
                          <CheckCircle className="w-3 h-3" />
                          <span className="font-medium">Ready</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Analyze Button */}
            <div className="mt-8 text-center">
              <button
                onClick={handleAnalyze}
                disabled={selectedFiles.length === 0}
                className={`inline-flex items-center px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                  selectedFiles.length > 0
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white hover:from-emerald-700 hover:to-emerald-800 shadow-lg hover:shadow-xl transform hover:scale-105'
                    : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                }`}
              >
                Analyze {selectedFiles.length > 0 ? `${selectedFiles.length} Image${selectedFiles.length > 1 ? 's' : ''}` : 'Images'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section - Full Width */}
      <div id="contact-section" ref={contactRef} className="relative z-10 mt-8 opacity-0 translate-y-8 transition-all duration-1000 ease-out">
        <div className="max-w-full bg-white border-t border-slate-200 py-6">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Contact Us</h3>
            <a 
              href="mailto:petperplexity@iitism.ac.in" 
              className="inline-flex items-center text-emerald-700 hover:text-emerald-800 font-medium transition-colors duration-200"
            >
              petperplexity@iitism.ac.in
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
