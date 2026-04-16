import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { getToken } from '../services/auth';

const API_BASE_URL = 'http://127.0.0.1:8000';

const Scan = () => {
  const { t } = useLanguage();
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dragging, setDragging] = useState(false);

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setError(null);
      setResult(null);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setError(t('dis_error_invalid_file'));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => {
    setDragging(false);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError(t('dis_error_no_file'));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      // Get token if user is logged in
      const token = getToken();
      const headers = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`${API_BASE_URL}/predict-image`, {
        method: 'POST',
        headers: headers,
        body: formData
      });

      if (!response.ok) {
        throw new Error(t('dis_error_generic'));
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || t('dis_error_generic'));
    } finally {
      setLoading(false);
    }
  };

  const getDiseaseName = (key) => {
    const translationKey = `dis_${key.toLowerCase().replace(' ', '_')}`;
    return t(translationKey) || key;
  };

  const classColor = {
    'COVID': 'text-red-600',
    'Normal': 'text-green-600',
    'Lung_Opacity': 'text-yellow-600',
    'Viral Pneumonia': 'text-orange-600'
  };

  return (
    <section className="pt-32 pb-10 px-5 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-gray-800 mb-10"
        >
          <h1 className="text-5xl font-bold mb-3">
            <i className="fas fa-x-ray"></i> {t('scanTitle')}
          </h1>
          <p className="text-xl opacity-90">
            {t('scanSubtitle')}
          </p>
        </motion.div>

        {/* Upload Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          {/* Drag & Drop Zone */}
          <div
            className={`border-4 border-dashed rounded-xl p-10 text-center transition-all ${dragging
              ? 'border-indigo-500 bg-indigo-50'
              : 'border-gray-300 hover:border-indigo-400'
              }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            {!preview ? (
              <>
                <i className="fas fa-cloud-upload-alt text-6xl text-gray-400 mb-4"></i>
                <p className="text-xl text-gray-700 mb-2 font-semibold">
                  {t('dragDropText')}
                </p>
                <p className="text-gray-500 mb-4">{t('orText')}</p>
                <label className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg cursor-pointer hover:bg-indigo-700 transition-colors">
                  <i className="fas fa-folder-open mr-2"></i>
                  {t('chooseFileBtn')}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                <p className="text-sm text-gray-400 mt-4">
                  {t('supportedFormats')}
                </p>
              </>
            ) : (
              <div className="space-y-4">
                <img
                  src={preview}
                  alt="Preview"
                  className="max-w-full max-h-96 mx-auto rounded-lg shadow-lg"
                />
                <p className="text-gray-700">
                  <i className="fas fa-file-image mr-2"></i>
                  {selectedFile.name}
                </p>
                <button
                  onClick={() => {
                    setSelectedFile(null);
                    setPreview(null);
                    setResult(null);
                  }}
                  className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <i className="fas fa-times mr-2"></i>
                  {t('removeImage')}
                </button>
              </div>
            )}
          </div>

          {/* Analyze Button */}
          {preview && (
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full mt-6 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xl font-bold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  {t('analyzingBtn')}
                </>
              ) : (
                <>
                  <i className="fas fa-brain mr-2"></i>
                  {t('analyzeBtn')}
                </>
              )}
            </button>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg text-red-700">
              <i className="fas fa-exclamation-circle mr-2"></i>
              {error}
            </div>
          )}
        </div>

        {/* Results Card */}
        {result && (
          <div className="bg-white rounded-2xl shadow-xl p-8 animate-fade-in">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              <i className="fas fa-clipboard-check mr-2"></i>
              {t('resultTitle')}
            </h2>

            {/* Main Result */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
              <p className="text-lg text-gray-600 mb-2">{t('diagnosisLabel')}</p>
              <p className={`text-4xl font-bold mb-3 ${classColor[result.predicted_class]}`}>
                {getDiseaseName(result.predicted_class)}
              </p>
              <div className="flex items-center gap-3">
                <span className="text-gray-600">{t('confidenceLabel')}</span>
                <div className="flex-1 bg-gray-200 rounded-full h-4">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 h-4 rounded-full transition-all"
                    style={{ width: `${result.confidence * 100}%` }}
                  ></div>
                </div>
                <span className="font-bold text-xl">{(result.confidence * 100).toFixed(1)}%</span>
              </div>
            </div>

            {/* All Predictions */}
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                {t('allProbabilities')}
              </h3>
              {Object.entries(result.all_predictions).map(([className, confidence]) => (
                <div key={className} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="font-semibold text-gray-700">
                    {getDiseaseName(className)}
                  </span>
                  <span className={`font-bold ${classColor[className]}`}>
                    {(confidence * 100).toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>

            {/* Warning */}
            <div className="mt-6 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-lg text-yellow-800">
              <p className="font-semibold">
                <i className="fas fa-exclamation-triangle mr-2"></i>
                {t('warningTitle')}
              </p>
              <p className="text-sm mt-2">
                {t('warningText')}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Scan;

