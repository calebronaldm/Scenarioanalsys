# Geopolitical Dashboard API Contracts

## Overview
This document outlines the API contracts for integrating real-time geopolitical and economic data into the dashboard, replacing mock data with authentic sources.

## Data Sources & APIs to Integrate

### 1. World Bank API
- **Base URL**: `https://api.worldbank.org/v2/`
- **Purpose**: Economic indicators, GDP data, trade statistics
- **Authentication**: No API key required (public API)

### 2. IMF Data API  
- **Base URL**: `http://dataservices.imf.org/REST/SDMX_JSON.svc/`
- **Purpose**: Global economic data, inflation, trade volumes
- **Authentication**: No API key required

### 3. ACLED (Armed Conflict Location & Event Data)
- **Base URL**: `https://api.acleddata.com/`
- **Purpose**: Conflict and crisis data for geopolitical scenarios
- **Authentication**: Requires API key (free tier available)

### 4. News API
- **Base URL**: `https://newsapi.org/v2/`
- **Purpose**: Real-time geopolitical news and updates
- **Authentication**: Requires API key

### 5. Alpha Vantage
- **Base URL**: `https://www.alphavantage.co/`
- **Purpose**: Economic indicators, commodity prices
- **Authentication**: Requires API key

## Backend API Endpoints to Implement

### 1. Current Scenarios Endpoint
```
GET /api/scenarios/current
Response: {
  scenarios: [
    {
      id: string,
      title: string,
      region: string,
      severity: "low" | "medium" | "high" | "critical",
      description: string,
      riskLevel: number (1-10),
      lastUpdated: string,
      keyIndicators: string[],
      sourceUrl: string
    }
  ]
}
```

### 2. Projections Endpoint
```
GET /api/projections?timeframe=short|mid|long
Response: {
  timeframe: string,
  title: string,
  scenarios: [
    {
      scenario: string,
      probability: number,
      impact: string,
      keyFactors: string[]
    }
  ]
}
```

### 3. Global Economic Data Endpoint
```
GET /api/economic/global
Response: {
  currentMetrics: {
    globalGDP: { value: number, trend: string, unit: string },
    tradeVolume: { value: number, trend: string, unit: string },
    inflation: { value: number, trend: string, unit: string },
    commodityPrices: { value: number, trend: string, unit: string }
  },
  chartData: [
    { year: string, gdp: number, trade: number, inflation: number }
  ]
}
```

### 4. India-Specific Data Endpoint
```
GET /api/economic/india
Response: {
  economicMetrics: {
    gdpGrowth: { value: number, trend: string, unit: string },
    exports: { value: number, trend: string, unit: string },
    imports: { value: number, trend: string, unit: string },
    fdi: { value: number, trend: string, unit: string }
  },
  sectorImpact: [
    { sector: string, impact: string, score: number }
  ],
  tradeGrowthData: [
    { quarter: string, exports: number, imports: number }
  ]
}
```

### 5. Automotive Sector Endpoint
```
GET /api/automotive/india
Response: {
  currentMetrics: {
    production: { value: number, trend: string, unit: string },
    exports: { value: number, trend: string, unit: string },
    domesticSales: { value: number, trend: string, unit: string },
    evAdoption: { value: number, trend: string, unit: string }
  },
  keyFactors: [
    {
      factor: string,
      impact: string,
      description: string,
      mitigation: string,
      severity: number
    }
  ],
  productionData: [
    { month: string, production: number, exports: number, domestic: number }
  ]
}
```

### 6. Risk Indicators Endpoint
```
GET /api/risk-indicators
Response: {
  indicators: [
    { name: string, score: number, category: string }
  ],
  hotspots: [
    { region: string, tension: number, impact: string }
  ]
}
```

## Mock Data Replacement Plan

### Frontend Files to Update:
1. **Remove**: `/src/data/mockData.js` 
2. **Update**: `/src/components/Dashboard.jsx` - Replace mock imports with API calls
3. **Add**: `/src/services/api.js` - API service layer for backend communication
4. **Add**: `/src/hooks/useGeopoliticalData.js` - Custom hooks for data fetching

### API Integration Strategy:
1. **Data Aggregation Service**: Backend will aggregate data from multiple sources
2. **Caching Layer**: Implement Redis caching for frequently accessed data
3. **Background Jobs**: Scheduled tasks to update data every 15-30 minutes
4. **Error Handling**: Fallback to cached data when APIs are unavailable
5. **Rate Limiting**: Implement proper rate limiting for external API calls

## Backend Implementation Plan

### 1. External API Integration Services
- `services/worldbank_service.py` - World Bank API integration
- `services/imf_service.py` - IMF API integration  
- `services/acled_service.py` - Conflict data integration
- `services/news_service.py` - News API integration
- `services/alpha_vantage_service.py` - Economic indicators

### 2. Data Processing Services
- `services/data_aggregator.py` - Combine and process data from multiple sources
- `services/risk_calculator.py` - Calculate risk scores and projections
- `services/cache_service.py` - Redis caching implementation

### 3. Background Tasks
- `tasks/data_updater.py` - Scheduled data updates using Celery/APScheduler
- `tasks/risk_analyzer.py` - Periodic risk assessment calculations

### 4. Database Models
- `models/scenarios.py` - Store processed geopolitical scenarios
- `models/economic_data.py` - Store economic indicators and projections
- `models/risk_assessments.py` - Store calculated risk scores

## Frontend-Backend Integration

### API Service Layer (`/src/services/api.js`):
```javascript
const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

export const geopoliticalAPI = {
  getCurrentScenarios: () => fetch(`${API_BASE}/scenarios/current`),
  getProjections: (timeframe) => fetch(`${API_BASE}/projections?timeframe=${timeframe}`),
  getGlobalEconomic: () => fetch(`${API_BASE}/economic/global`),
  getIndiaData: () => fetch(`${API_BASE}/economic/india`),
  getAutomotiveData: () => fetch(`${API_BASE}/automotive/india`),
  getRiskIndicators: () => fetch(`${API_BASE}/risk-indicators`)
};
```

### Data Fetching Hooks:
- Replace static mock data imports with `useEffect` hooks
- Implement loading states and error handling
- Add real-time data refresh capabilities

## Error Handling & Fallbacks

### Backend:
- Graceful degradation when external APIs are unavailable
- Cached data fallback (Redis)
- Proper HTTP error codes and messages
- API rate limit handling

### Frontend:
- Loading spinners during data fetch
- Error messages for failed requests
- Retry mechanisms for failed API calls
- Offline mode with cached data

## Real-time Data Sources

### Primary Sources:
1. **World Bank Open Data** - Economic indicators
2. **IMF Data Services** - Global economic statistics  
3. **ACLED** - Conflict and crisis events
4. **Reuters/Bloomberg APIs** - Financial and geopolitical news
5. **OECD Data** - Trade and economic projections
6. **Government of India APIs** - India-specific data

### Update Frequency:
- **Economic Data**: Every 4 hours
- **Geopolitical Scenarios**: Every 30 minutes  
- **Risk Indicators**: Every 2 hours
- **News Updates**: Every 15 minutes

## Next Steps:
1. Install required Python packages for API integrations
2. Set up external API credentials and environment variables
3. Implement backend services and endpoints
4. Update frontend to use real API calls
5. Test end-to-end integration
6. Deploy with proper monitoring and alerts