import { useState, useEffect, useCallback } from 'react';
import { geopoliticalAPI } from '../services/api';

// Custom hook for fetching and managing geopolitical data
export const useGeopoliticalData = () => {
  const [data, setData] = useState({
    currentScenarios: null,
    projections: null,
    globalEconomic: null,
    indiaData: null,
    automotiveData: null,
    riskIndicators: null,
  });
  
  const [loading, setLoading] = useState({
    currentScenarios: false,
    projections: false,
    globalEconomic: false,
    indiaData: false,
    automotiveData: false,
    riskIndicators: false,
  });
  
  const [errors, setErrors] = useState({});
  const [lastUpdated, setLastUpdated] = useState(null);

  // Generic data fetcher with error handling
  const fetchData = useCallback(async (apiMethod, dataKey) => {
    setLoading(prev => ({ ...prev, [dataKey]: true }));
    setErrors(prev => ({ ...prev, [dataKey]: null }));
    
    try {
      console.log(`🔄 Fetching ${dataKey} data...`);
      const result = await apiMethod();
      
      setData(prev => ({ ...prev, [dataKey]: result }));
      setLastUpdated(new Date().toISOString());
      
      console.log(`✅ Successfully fetched ${dataKey} data`);
      return result;
    } catch (error) {
      console.error(`❌ Error fetching ${dataKey}:`, error);
      setErrors(prev => ({ 
        ...prev, 
        [dataKey]: error.response?.data?.detail || error.message || 'Unknown error'
      }));
      return null;
    } finally {
      setLoading(prev => ({ ...prev, [dataKey]: false }));
    }
  }, []);

  // Individual data fetching functions
  const fetchCurrentScenarios = useCallback(() => 
    fetchData(geopoliticalAPI.getCurrentScenarios, 'currentScenarios'), [fetchData]);
  
  const fetchProjections = useCallback((timeframe = null) => 
    fetchData(() => geopoliticalAPI.getProjections(timeframe), 'projections'), [fetchData]);
  
  const fetchGlobalEconomic = useCallback(() => 
    fetchData(geopoliticalAPI.getGlobalEconomic, 'globalEconomic'), [fetchData]);
  
  const fetchIndiaData = useCallback(() => 
    fetchData(geopoliticalAPI.getIndiaData, 'indiaData'), [fetchData]);
  
  const fetchAutomotiveData = useCallback(() => 
    fetchData(geopoliticalAPI.getAutomotiveData, 'automotiveData'), [fetchData]);
  
  const fetchRiskIndicators = useCallback(() => 
    fetchData(geopoliticalAPI.getRiskIndicators, 'riskIndicators'), [fetchData]);

  // Fetch all data at once
  const fetchAllData = useCallback(async () => {
    console.log('🔄 Fetching all geopolitical data...');
    
    const promises = [
      fetchCurrentScenarios(),
      fetchProjections(),
      fetchGlobalEconomic(),
      fetchIndiaData(),
      fetchAutomotiveData(),
      fetchRiskIndicators(),
    ];
    
    try {
      await Promise.allSettled(promises);
      console.log('✅ All data fetch operations completed');
    } catch (error) {
      console.error('❌ Error in batch data fetch:', error);
    }
  }, [
    fetchCurrentScenarios,
    fetchProjections, 
    fetchGlobalEconomic,
    fetchIndiaData,
    fetchAutomotiveData,
    fetchRiskIndicators
  ]);

  // Auto-refresh data every 30 minutes
  useEffect(() => {
    let refreshInterval;
    
    const startAutoRefresh = () => {
      refreshInterval = setInterval(() => {
        console.log('🔄 Auto-refreshing data...');
        fetchAllData();
      }, 30 * 60 * 1000); // 30 minutes
    };

    startAutoRefresh();

    return () => {
      if (refreshInterval) {
        clearInterval(refreshInterval);
      }
    };
  }, [fetchAllData]);

  // Check if any data is loading
  const isLoading = Object.values(loading).some(Boolean);
  
  // Check if all data is loaded
  const isAllDataLoaded = Object.values(data).every(Boolean);
  
  // Get error count
  const errorCount = Object.values(errors).filter(Boolean).length;

  return {
    // Data
    data,
    
    // Loading states
    loading,
    isLoading,
    isAllDataLoaded,
    
    // Errors
    errors,
    errorCount,
    
    // Metadata
    lastUpdated,
    
    // Fetch functions
    fetchCurrentScenarios,
    fetchProjections,
    fetchGlobalEconomic,
    fetchIndiaData,
    fetchAutomotiveData,
    fetchRiskIndicators,
    fetchAllData,
    
    // Utility functions
    refreshData: fetchAllData,
    clearErrors: () => setErrors({}),
  };
};

// Hook for specific data sections
export const useCurrentScenarios = () => {
  const [scenarios, setScenarios] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchScenarios = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await geopoliticalAPI.getCurrentScenarios();
      setScenarios(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchScenarios();
  }, [fetchScenarios]);

  return { scenarios, loading, error, refetch: fetchScenarios };
};

export const useProjections = (timeframe = null) => {
  const [projections, setProjections] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProjections = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await geopoliticalAPI.getProjections(timeframe);
      setProjections(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [timeframe]);

  useEffect(() => {
    fetchProjections();
  }, [fetchProjections]);

  return { projections, loading, error, refetch: fetchProjections };
};