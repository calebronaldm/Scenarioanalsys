import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_BASE = `${BACKEND_URL}/api`;

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`🔄 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.config.url} - ${response.status}`);
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', error.response?.data || error.message);
    
    // Handle common error scenarios
    if (error.response?.status === 404) {
      console.warn('⚠️ Endpoint not found - check API routes');
    } else if (error.response?.status === 500) {
      console.error('🔥 Server error - check backend logs');
    } else if (!error.response) {
      console.error('🌐 Network error - check connection');
    }
    
    return Promise.reject(error);
  }
);

// API service methods
export const geopoliticalAPI = {
  // Current geopolitical scenarios
  getCurrentScenarios: async () => {
    try {
      const response = await api.get('/scenarios/current');
      return response.data;
    } catch (error) {
      console.error('Error fetching current scenarios:', error);
      throw error;
    }
  },

  // Economic projections
  getProjections: async (timeframe = null) => {
    try {
      const url = timeframe ? `/projections?timeframe=${timeframe}` : '/projections';
      const response = await api.get(url);
      return response.data;
    } catch (error) {
      console.error('Error fetching projections:', error);
      throw error;
    }
  },

  // Global economic data
  getGlobalEconomic: async () => {
    try {
      const response = await api.get('/economic/global');
      return response.data;
    } catch (error) {
      console.error('Error fetching global economic data:', error);
      throw error;
    }
  },

  // India-specific economic data
  getIndiaData: async () => {
    try {
      const response = await api.get('/economic/india');
      return response.data;
    } catch (error) {
      console.error('Error fetching India data:', error);
      throw error;
    }
  },

  // Automotive sector data
  getAutomotiveData: async () => {
    try {
      const response = await api.get('/automotive/india');
      return response.data;
    } catch (error) {
      console.error('Error fetching automotive data:', error);
      throw error;
    }
  },

  // Risk indicators
  getRiskIndicators: async () => {
    try {
      const response = await api.get('/risk-indicators');
      return response.data;
    } catch (error) {
      console.error('Error fetching risk indicators:', error);
      throw error;
    }
  },

  // Data sources information
  getDataSources: async () => {
    try {
      const response = await api.get('/data-sources');
      return response.data;
    } catch (error) {
      console.error('Error fetching data sources:', error);
      throw error;
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      console.error('Error in health check:', error);
      throw error;
    }
  }
};

// Market Intelligence API methods
export const marketIntelAPI = {
  getOverview: async () => {
    try {
      const response = await api.get('/market-intel/overview');
      return response.data;
    } catch (error) {
      console.error('Error fetching market overview:', error);
      throw error;
    }
  },

  getCompetitors: async () => {
    try {
      const response = await api.get('/market-intel/competitors');
      return response.data;
    } catch (error) {
      console.error('Error fetching competitors:', error);
      throw error;
    }
  },

  getTrends: async () => {
    try {
      const response = await api.get('/market-intel/trends');
      return response.data;
    } catch (error) {
      console.error('Error fetching market trends:', error);
      throw error;
    }
  },

  getSentiment: async () => {
    try {
      const response = await api.get('/market-intel/sentiment');
      return response.data;
    } catch (error) {
      console.error('Error fetching sentiment:', error);
      throw error;
    }
  },

  getSupplyChain: async () => {
    try {
      const response = await api.get('/market-intel/supply-chain');
      return response.data;
    } catch (error) {
      console.error('Error fetching supply chain data:', error);
      throw error;
    }
  },
};

export default api;