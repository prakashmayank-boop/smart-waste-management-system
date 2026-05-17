const API_BASE_URL = 'http://localhost:5000/api';

export const fetchDashboardStats = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/dashboard/stats`);
    const data = await response.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return null;
  }
};

export const fetchAllBins = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/bins`);
    const data = await response.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching bins:', error);
    return [];
  }
};

export const fetchPredictions = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/predict`);
    const data = await response.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching predictions:', error);
    return null;
  }
};
export const fetchOptimizedRoute = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/optimization`);
    const data = await response.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching optimized route:', error);
    return null;
  }
};
