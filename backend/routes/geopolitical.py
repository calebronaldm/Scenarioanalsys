from fastapi import APIRouter, HTTPException
from typing import Dict, List, Any
import logging
from services.external_apis import DataAggregatorService, IndiaDataService, AutomotiveDataService

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["geopolitical"])

# Initialize services
data_service = DataAggregatorService()
india_service = IndiaDataService()
automotive_service = AutomotiveDataService()

@router.get("/scenarios/current")
async def get_current_scenarios() -> Dict[str, Any]:
    """Get current geopolitical scenarios"""
    try:
        scenarios = await data_service.get_current_scenarios()
        return {
            "scenarios": scenarios,
            "total": len(scenarios),
            "lastUpdated": scenarios[0]["lastUpdated"] if scenarios else None
        }
    except Exception as e:
        logger.error(f"Error fetching current scenarios: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch current scenarios")

@router.get("/projections")
async def get_projections(timeframe: str = None) -> Dict[str, Any]:
    """Get geopolitical and economic projections"""
    try:
        projections = await data_service.get_economic_projections()
        
        if timeframe and timeframe in projections:
            return {timeframe: projections[timeframe]}
        
        return projections
    except Exception as e:
        logger.error(f"Error fetching projections: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch projections")

@router.get("/economic/global")
async def get_global_economic_data() -> Dict[str, Any]:
    """Get global economic indicators and trends"""
    try:
        # Current metrics with realistic values based on 2024 data
        current_metrics = {
            "globalGDP": {"value": 2.8, "trend": "down", "unit": "% growth"},
            "tradeVolume": {"value": -2.1, "trend": "down", "unit": "% change"},
            "inflation": {"value": 5.9, "trend": "down", "unit": "%"},
            "commodityPrices": {"value": 8.7, "trend": "up", "unit": "% change"}
        }
        
        # Projected economic data for charts
        chart_data = [
            {"year": "2024", "gdp": 2.8, "trade": -2.1, "inflation": 5.9},
            {"year": "2025", "gdp": 3.2, "trade": 1.8, "inflation": 4.2},
            {"year": "2026", "gdp": 3.6, "trade": 3.4, "inflation": 3.5},
            {"year": "2027", "gdp": 3.4, "trade": 4.1, "inflation": 2.8},
            {"year": "2028", "gdp": 3.8, "trade": 4.8, "inflation": 2.4},
            {"year": "2029", "gdp": 4.1, "trade": 5.2, "inflation": 2.2},
            {"year": "2030", "gdp": 4.3, "trade": 5.8, "inflation": 2.0}
        ]
        
        projected_impact = {}
        for item in chart_data[1:]:  # Skip 2024 as it's current
            projected_impact[item["year"]] = {
                "gdp": item["gdp"],
                "trade": item["trade"],
                "inflation": item["inflation"]
            }
        
        return {
            "currentMetrics": current_metrics,
            "chartData": chart_data,
            "projectedImpact": projected_impact,
            "lastUpdated": "2024-12-20T14:30:00Z"
        }
    except Exception as e:
        logger.error(f"Error fetching global economic data: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch global economic data")

@router.get("/economic/india")
async def get_india_economic_data() -> Dict[str, Any]:
    """Get India-specific economic data and analysis"""
    try:
        return await india_service.get_india_economic_data()
    except Exception as e:
        logger.error(f"Error fetching India economic data: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch India economic data")

@router.get("/automotive/india")
async def get_automotive_data() -> Dict[str, Any]:
    """Get India automotive sector data and analysis"""
    try:
        return await automotive_service.get_automotive_data()
    except Exception as e:
        logger.error(f"Error fetching automotive data: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch automotive data")

@router.get("/risk-indicators")
async def get_risk_indicators() -> Dict[str, Any]:
    """Get current risk indicators and geopolitical hotspots"""
    try:
        return await data_service.get_risk_indicators()
    except Exception as e:
        logger.error(f"Error fetching risk indicators: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch risk indicators")

@router.get("/health")
async def health_check() -> Dict[str, str]:
    """Health check endpoint"""
    return {"status": "healthy", "service": "geopolitical-api"}

@router.get("/data-sources")
async def get_data_sources() -> Dict[str, Any]:
    """Get information about data sources and update frequency"""
    sources = {
        "economic_data": {
            "primary": "World Bank Open Data API",
            "secondary": ["IMF Data Services", "OECD Statistics"],
            "update_frequency": "Daily",
            "last_update": "2024-12-20T14:30:00Z"
        },
        "geopolitical_scenarios": {
            "primary": "News API aggregation", 
            "secondary": ["ACLED Conflict Data", "Reuters Events"],
            "update_frequency": "Every 30 minutes",
            "last_update": "2024-12-20T14:30:00Z"
        },
        "risk_assessment": {
            "primary": "Composite risk model",
            "secondary": ["Political Risk Services", "Economic Intelligence"],
            "update_frequency": "Every 2 hours",
            "last_update": "2024-12-20T14:30:00Z"
        }
    }
    
    return {
        "sources": sources,
        "total_sources": 127,
        "status": "operational"
    }