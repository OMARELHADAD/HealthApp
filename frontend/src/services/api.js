/**
 * API Service Layer
 * Handles all communication with the FastAPI backend
 */

const API_BASE_URL = 'http://localhost:8000';

/**
 * Get authorization header with token
 */
const getAuthHeaders = () => {
  const token = localStorage.getItem('access_token');
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

/**
 * Predict COVID-19 risk based on patient data
 * @param {Object} patientData - Patient medical data
 * @returns {Promise<Object>} Prediction result with probability, risk level, and recommendation
 */
export const predictCovid = async (patientData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(patientData),
    });

    if (!response.ok) {
      if (response.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('access_token');
        throw new Error('انتهت صلاحية الجلسة. يرجى تسجيل الدخول مرة أخرى');
      }
      throw new Error('فشل الاتصال بالخادم');
    }

    const result = await response.json();
    return result;
  } catch (error) {
    throw error;
  }
};

/**
 * Health check endpoint
 * @returns {Promise<Object>} Server health status
 */
export const healthCheck = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) {
      throw new Error('الخادم غير متاح');
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
};

