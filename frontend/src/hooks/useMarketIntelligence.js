import { useState, useCallback, useEffect } from 'react';
import { marketIntelAPI } from '../services/api';

export const useMarketIntelligence = () => {
  const [data, setData] = useState({
    overview: null,
    competitors: null,
    trends: null,
    sentiment: null,
    supplyChain: null,
  });

  const [loading, setLoading] = useState({
    overview: false,
    competitors: false,
    trends: false,
    sentiment: false,
    supplyChain: false,
  });

  const [errors, setErrors] = useState({});
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchData = useCallback(async (apiMethod, dataKey) => {
    setLoading(prev => ({ ...prev, [dataKey]: true }));
    setErrors(prev => ({ ...prev, [dataKey]: null }));

    try {
      const result = await apiMethod();
      setData(prev => ({ ...prev, [dataKey]: result }));
      setLastUpdated(new Date().toISOString());
      return result;
    } catch (error) {
      console.error(`Error fetching ${dataKey}:`, error);
      setErrors(prev => ({
        ...prev,
        [dataKey]: error.response?.data?.detail || error.message || 'Unknown error',
      }));
      return null;
    } finally {
      setLoading(prev => ({ ...prev, [dataKey]: false }));
    }
  }, []);

  const fetchOverview = useCallback(() =>
    fetchData(marketIntelAPI.getOverview, 'overview'), [fetchData]);

  const fetchCompetitors = useCallback(() =>
    fetchData(marketIntelAPI.getCompetitors, 'competitors'), [fetchData]);

  const fetchTrends = useCallback(() =>
    fetchData(marketIntelAPI.getTrends, 'trends'), [fetchData]);

  const fetchSentiment = useCallback(() =>
    fetchData(marketIntelAPI.getSentiment, 'sentiment'), [fetchData]);

  const fetchSupplyChain = useCallback(() =>
    fetchData(marketIntelAPI.getSupplyChain, 'supplyChain'), [fetchData]);

  const fetchAllData = useCallback(async () => {
    const promises = [
      fetchOverview(),
      fetchCompetitors(),
      fetchTrends(),
      fetchSentiment(),
      fetchSupplyChain(),
    ];

    try {
      await Promise.allSettled(promises);
    } catch (error) {
      console.error('Error in batch market intel fetch:', error);
    }
  }, [fetchOverview, fetchCompetitors, fetchTrends, fetchSentiment, fetchSupplyChain]);

  // Auto-refresh every 20 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      fetchAllData();
    }, 20 * 60 * 1000);

    return () => clearInterval(interval);
  }, [fetchAllData]);

  const isLoading = Object.values(loading).some(Boolean);
  const errorCount = Object.values(errors).filter(Boolean).length;

  return {
    data,
    loading,
    isLoading,
    errors,
    errorCount,
    lastUpdated,
    fetchOverview,
    fetchCompetitors,
    fetchTrends,
    fetchSentiment,
    fetchSupplyChain,
    fetchAllData,
    refreshData: fetchAllData,
  };
};
