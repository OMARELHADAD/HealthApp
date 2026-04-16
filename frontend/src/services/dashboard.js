/**
 * Dashboard Service Layer
 * Handles all dashboard-related API calls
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
 * Get dashboard statistics
 * @returns {Promise<Object>} Dashboard statistics
 */
export const getDashboardStats = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/dashboard/stats`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('access_token');
        throw new Error('انتهت صلاحية الجلسة');
      }
      let errorMessage = 'فشل تحميل الإحصائيات';
      try {
        const errorData = await response.json();
        errorMessage = errorData.detail || errorMessage;
      } catch (e) {
        errorMessage = response.statusText || errorMessage;
      }
      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    // Handle network errors
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Cannot connect to server. Please make sure the backend is running on http://localhost:8000');
    }
    throw error;
  }
};

/**
 * Get user's prediction history
 * @param {number} limit - Number of predictions to fetch
 * @param {number} offset - Offset for pagination
 * @returns {Promise<Array>} Array of predictions
 */
export const getUserPredictions = async (limit = 10, offset = 0) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/dashboard/predictions?limit=${limit}&offset=${offset}`,
      {
        method: 'GET',
        headers: getAuthHeaders(),
      }
    );

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('access_token');
        throw new Error('انتهت صلاحية الجلسة');
      }
      // If 404 or empty, return empty array instead of error
      if (response.status === 404) {
        return [];
      }
      let errorMessage = 'فشل تحميل سجل التحليلات';
      try {
        const errorData = await response.json();
        errorMessage = errorData.detail || errorMessage;
      } catch (e) {
        errorMessage = response.statusText || errorMessage;
      }
      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    // Handle network errors
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Cannot connect to server');
    }
    // Return empty array on error instead of throwing
    console.error('Error fetching predictions:', error);
    return [];
  }
};

/**
 * Get prediction details by ID
 * @param {number} predictionId - Prediction ID
 * @returns {Promise<Object>} Prediction details
 */
export const getPredictionDetails = async (predictionId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/dashboard/predictions/${predictionId}`,
      {
        method: 'GET',
        headers: getAuthHeaders(),
      }
    );

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('access_token');
        throw new Error('انتهت صلاحية الجلسة');
      }
      throw new Error('فشل تحميل تفاصيل التحليل');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
};

