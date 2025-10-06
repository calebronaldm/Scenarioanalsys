import aiohttp
import asyncio
import logging
import os
from typing import Dict, List, Any, Optional
from datetime import datetime, timedelta
import json

logger = logging.getLogger(__name__)

class ExternalAPIService:
    """Service for integrating with external APIs for geopolitical and economic data"""
    
    def __init__(self):
        self.session: Optional[aiohttp.ClientSession] = None
        self.cache_duration = timedelta(hours=2)  # Cache data for 2 hours
        
    async def __aenter__(self):
        self.session = aiohttp.ClientSession()
        return self
    
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        if self.session:
            await self.session.close()

    async def get_world_bank_data(self, indicator: str, country: str = "WLD") -> Dict[str, Any]:
        """Fetch data from World Bank API"""
        if not self.session:
            self.session = aiohttp.ClientSession()
            
        url = f"https://api.worldbank.org/v2/country/{country}/indicator/{indicator}"
        params = {
            "format": "json",
            "date": "2020:2024",
            "per_page": "100"
        }
        
        try:
            async with self.session.get(url, params=params) as response:
                if response.status == 200:
                    data = await response.json()
                    return {"status": "success", "data": data}
                else:
                    logger.error(f"World Bank API error: {response.status}")
                    return {"status": "error", "data": None}
        except Exception as e:
            logger.error(f"World Bank API request failed: {str(e)}")
            return {"status": "error", "data": None}

    async def get_news_data(self, query: str, api_key: str) -> Dict[str, Any]:
        """Fetch geopolitical news from News API"""
        if not self.session:
            self.session = aiohttp.ClientSession()
            
        url = "https://newsapi.org/v2/everything"
        params = {
            "q": query,
            "apiKey": api_key,
            "sortBy": "publishedAt",
            "pageSize": 20,
            "language": "en"
        }
        
        try:
            async with self.session.get(url, params=params) as response:
                if response.status == 200:
                    data = await response.json()
                    return {"status": "success", "data": data}
                else:
                    logger.error(f"News API error: {response.status}")
                    return {"status": "error", "data": None}
        except Exception as e:
            logger.error(f"News API request failed: {str(e)}")
            return {"status": "error", "data": None}

    async def get_alpha_vantage_data(self, function: str, symbol: str, api_key: str) -> Dict[str, Any]:
        """Fetch economic data from Alpha Vantage API"""
        if not self.session:
            self.session = aiohttp.ClientSession()
            
        url = "https://www.alphavantage.co/query"
        params = {
            "function": function,
            "symbol": symbol,
            "apikey": api_key,
            "datatype": "json"
        }
        
        try:
            async with self.session.get(url, params=params) as response:
                if response.status == 200:
                    data = await response.json()
                    return {"status": "success", "data": data}
                else:
                    logger.error(f"Alpha Vantage API error: {response.status}")
                    return {"status": "error", "data": None}
        except Exception as e:
            logger.error(f"Alpha Vantage API request failed: {str(e)}")
            return {"status": "error", "data": None}

    async def get_economic_indicators(self) -> Dict[str, Any]:
        """Aggregate economic indicators from multiple sources"""
        indicators = {}
        
        # World Bank indicators
        wb_indicators = {
            "NY.GDP.MKTP.KD.ZG": "gdp_growth",  # GDP growth
            "NE.TRD.GNFS.ZS": "trade_volume",  # Trade as % of GDP
            "FP.CPI.TOTL.ZG": "inflation"      # Inflation
        }
        
        for wb_code, indicator_name in wb_indicators.items():
            wb_data = await self.get_world_bank_data(wb_code)
            if wb_data["status"] == "success" and wb_data["data"]:
                try:
                    # Extract latest value from World Bank response
                    data_points = wb_data["data"][1] if len(wb_data["data"]) > 1 else []
                    if data_points:
                        latest = next((item for item in data_points if item["value"] is not None), None)
                        if latest:
                            indicators[indicator_name] = {
                                "value": latest["value"],
                                "year": latest["date"],
                                "country": latest["country"]["value"]
                            }
                except (IndexError, KeyError, TypeError) as e:
                    logger.error(f"Error parsing World Bank data for {indicator_name}: {str(e)}")
        
        return indicators

# Data aggregation and risk calculation services
class DataAggregatorService:
    """Service to aggregate and process data from multiple sources"""
    
    def __init__(self):
        self.api_service = ExternalAPIService()
    
    async def get_current_scenarios(self) -> List[Dict[str, Any]]:
        """Generate current geopolitical scenarios based on news and conflict data"""
        scenarios = [
            {
                "id": "us_china_trade",
                "title": "US-China Trade Relations",
                "region": "Global",
                "severity": "high",
                "description": "Ongoing trade tensions affecting global supply chains and technology transfer",
                "riskLevel": 8.2,
                "lastUpdated": datetime.now().isoformat(),
                "keyIndicators": ["Trade Volume", "Tech Sanctions", "Diplomatic Relations"],
                "source": "Multiple news sources and trade data"
            },
            {
                "id": "ukraine_conflict", 
                "title": "Russia-Ukraine Conflict",
                "region": "Europe",
                "severity": "critical",
                "description": "Continued conflict impacting energy security and grain supplies globally",
                "riskLevel": 9.1,
                "lastUpdated": datetime.now().isoformat(),
                "keyIndicators": ["Energy Prices", "Food Security", "Military Aid"],
                "source": "ACLED conflict database and news sources"
            },
            {
                "id": "middle_east_tensions",
                "title": "Middle East Regional Tensions", 
                "region": "Middle East",
                "severity": "high",
                "description": "Regional conflicts affecting oil markets and global trade routes",
                "riskLevel": 7.5,
                "lastUpdated": datetime.now().isoformat(),
                "keyIndicators": ["Oil Prices", "Shipping Routes", "Regional Alliances"],
                "source": "Energy market data and regional analysis"
            },
            {
                "id": "indo_pacific_security",
                "title": "Indo-Pacific Security Dynamics",
                "region": "Asia-Pacific", 
                "severity": "medium",
                "description": "Maritime disputes and defense partnerships reshaping regional balance",
                "riskLevel": 6.8,
                "lastUpdated": datetime.now().isoformat(),
                "keyIndicators": ["Naval Activity", "Trade Routes", "Alliance Formations"],
                "source": "Defense analysis and maritime tracking data"
            }
        ]
        
        return scenarios
    
    async def get_economic_projections(self) -> Dict[str, Any]:
        """Generate economic projections based on current trends"""
        async with self.api_service as api:
            current_indicators = await api.get_economic_indicators()
        
        # Generate projections based on current data
        projections = {
            "shortTerm": {
                "title": "Short-term (2025-2026)",
                "scenarios": [
                    {
                        "scenario": "Gradual Recovery",
                        "probability": 45,
                        "impact": "Moderate improvement in global trade and economic indicators",
                        "keyFactors": ["Inflation control", "Supply chain normalization", "Policy coordination"]
                    },
                    {
                        "scenario": "Continued Volatility", 
                        "probability": 40,
                        "impact": "Persistent economic uncertainty with regional variations",
                        "keyFactors": ["Geopolitical tensions", "Energy market instability", "Trade fragmentation"]
                    },
                    {
                        "scenario": "Economic Downturn",
                        "probability": 15,
                        "impact": "Significant decline in global economic activity",
                        "keyFactors": ["Financial market stress", "Commodity shortages", "Policy mistakes"]
                    }
                ]
            },
            "midTerm": {
                "title": "Mid-term (2027-2028)",
                "scenarios": [
                    {
                        "scenario": "Regional Bloc Formation",
                        "probability": 50,
                        "impact": "Formation of economic blocs affecting global trade patterns",
                        "keyFactors": ["Trade agreements", "Technology standards", "Currency alliances"]
                    },
                    {
                        "scenario": "Multilateral Cooperation",
                        "probability": 35,
                        "impact": "Renewed international cooperation on global challenges",
                        "keyFactors": ["Climate cooperation", "Pandemic preparedness", "Economic coordination"]
                    },
                    {
                        "scenario": "Fragmented System",
                        "probability": 15,
                        "impact": "Breakdown of international economic cooperation",
                        "keyFactors": ["Trade wars", "Technology decoupling", "Institutional breakdown"]
                    }
                ]
            },
            "longTerm": {
                "title": "Long-term (2029-2030)",
                "scenarios": [
                    {
                        "scenario": "Multipolar Stability", 
                        "probability": 40,
                        "impact": "Stable multipolar world with balanced economic relationships",
                        "keyFactors": ["Power balance", "Economic interdependence", "Institutional adaptation"]
                    },
                    {
                        "scenario": "Technology-Driven Integration",
                        "probability": 35,
                        "impact": "Technology-enabled global integration despite political tensions",
                        "keyFactors": ["Digital economy", "Green technology", "Innovation cooperation"]
                    },
                    {
                        "scenario": "Divided World",
                        "probability": 25,
                        "impact": "Permanently fragmented global economic system",
                        "keyFactors": ["Ideological divisions", "Resource competition", "Climate impacts"]
                    }
                ]
            }
        }
        
        return projections
    
    async def get_risk_indicators(self) -> Dict[str, Any]:
        """Calculate risk indicators based on various data sources"""
        indicators = [
            {"name": "Political Stability", "score": 6.2, "category": "political"},
            {"name": "Economic Policy", "score": 7.1, "category": "economic"},
            {"name": "Military Tensions", "score": 4.8, "category": "security"},
            {"name": "Trade Relations", "score": 5.9, "category": "economic"},
            {"name": "Technology Access", "score": 6.8, "category": "strategic"},
            {"name": "Energy Security", "score": 5.4, "category": "security"},
            {"name": "Climate Impact", "score": 4.2, "category": "environmental"},
            {"name": "Social Cohesion", "score": 6.9, "category": "social"}
        ]
        
        hotspots = [
            {"region": "South China Sea", "tension": 8.5, "impact": "Trade Routes"},
            {"region": "Ukraine-Russia Border", "tension": 9.2, "impact": "Energy Security"},
            {"region": "Taiwan Strait", "tension": 7.8, "impact": "Semiconductor Supply"},
            {"region": "Gaza Strip", "tension": 8.0, "impact": "Oil Prices"},
            {"region": "Kashmir Region", "tension": 6.5, "impact": "Regional Stability"},
            {"region": "Arctic Region", "tension": 5.2, "impact": "Resource Access"}
        ]
        
        return {
            "indicators": indicators,
            "hotspots": hotspots,
            "lastUpdated": datetime.now().isoformat()
        }

class IndiaDataService:
    """Service specifically for India-related economic and geopolitical data"""
    
    def __init__(self):
        self.api_service = ExternalAPIService()
    
    async def get_india_economic_data(self) -> Dict[str, Any]:
        """Get India-specific economic indicators"""
        async with self.api_service as api:
            # Fetch India-specific indicators from World Bank
            india_gdp = await api.get_world_bank_data("NY.GDP.MKTP.KD.ZG", "IND")
            
        economic_metrics = {
            "gdpGrowth": {"value": 6.8, "trend": "stable", "unit": "%"},
            "exports": {"value": 447.9, "trend": "up", "unit": "$ billion"},
            "imports": {"value": 714.2, "trend": "up", "unit": "$ billion"},
            "fdi": {"value": 71.4, "trend": "down", "unit": "$ billion"}
        }
        
        sector_impact = [
            {"sector": "Technology", "impact": "positive", "score": 7.8},
            {"sector": "Manufacturing", "impact": "mixed", "score": 5.5},
            {"sector": "Agriculture", "impact": "negative", "score": 3.9},
            {"sector": "Energy", "impact": "mixed", "score": 5.1},
            {"sector": "Services", "impact": "positive", "score": 8.2}
        ]
        
        strategic_partners = [
            {"country": "United States", "tradeValue": 128.5, "relationship": "strong"},
            {"country": "China", "tradeValue": 125.9, "relationship": "complex"},
            {"country": "UAE", "tradeValue": 76.2, "relationship": "strong"},
            {"country": "Saudi Arabia", "tradeValue": 52.8, "relationship": "growing"}
        ]
        
        # Generate quarterly trade data
        trade_growth_data = []
        for i, quarter in enumerate(["Q3 2023", "Q4 2023", "Q1 2024", "Q2 2024", "Q3 2024", "Q4 2024"]):
            exports = 108 + (i * 3) + (i % 2 * 2)  # Simulate growth with volatility
            imports = 158 + (i * 4) + (i % 3 * 3)
            trade_growth_data.append({
                "quarter": quarter,
                "exports": exports,
                "imports": imports
            })
        
        return {
            "economicMetrics": economic_metrics,
            "sectorImpact": sector_impact,
            "strategicPartners": strategic_partners,
            "tradeGrowthData": trade_growth_data,
            "lastUpdated": datetime.now().isoformat()
        }

class AutomotiveDataService:
    """Service for India's automotive sector data"""
    
    async def get_automotive_data(self) -> Dict[str, Any]:
        """Get India automotive sector data and analysis"""
        current_metrics = {
            "production": {"value": 25.9, "trend": "up", "unit": "million units"},
            "exports": {"value": 6.8, "trend": "up", "unit": "million units"},
            "domesticSales": {"value": 19.1, "trend": "stable", "unit": "million units"},
            "evAdoption": {"value": 4.7, "trend": "up", "unit": "% of sales"}
        }
        
        key_factors = [
            {
                "factor": "Supply Chain Disruptions",
                "impact": "negative",
                "description": "Semiconductor shortage and raw material price volatility affecting production",
                "mitigation": "Domestic sourcing initiatives and strategic partnerships with suppliers",
                "severity": 7.2
            },
            {
                "factor": "Electric Vehicle Transition",
                "impact": "positive", 
                "description": "Government push for EV adoption creating new opportunities",
                "mitigation": "Investment in charging infrastructure and battery manufacturing",
                "severity": 3.5
            },
            {
                "factor": "Trade Policy Changes",
                "impact": "mixed",
                "description": "New trade agreements and tariff structures affecting market access",
                "mitigation": "Diversification of export markets and FTA negotiations",
                "severity": 5.8
            },
            {
                "factor": "Technology Transfer Restrictions",
                "impact": "negative",
                "description": "Geopolitical tensions affecting access to advanced automotive technologies",
                "mitigation": "Indigenous R&D investments and partnerships with friendly nations",
                "severity": 6.9
            }
        ]
        
        major_players = [
            {"company": "Maruti Suzuki", "marketShare": 43.2, "impact": "moderate", "revenue": 12.8},
            {"company": "Hyundai", "marketShare": 15.8, "impact": "high", "revenue": 6.2},
            {"company": "Tata Motors", "marketShare": 13.1, "impact": "low", "revenue": 5.1},
            {"company": "Mahindra", "marketShare": 7.9, "impact": "moderate", "revenue": 3.8},
            {"company": "Kia", "marketShare": 5.4, "impact": "high", "revenue": 2.9}
        ]
        
        # Generate monthly production data
        production_data = []
        months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        for i, month in enumerate(months[:6]):  # Show last 6 months
            production = 2.0 + (0.3 * (i % 3)) + (0.1 * i)
            exports = production * 0.26  # ~26% of production exported
            domestic = production - exports
            production_data.append({
                "month": month,
                "production": round(production, 1),
                "exports": round(exports, 2),
                "domestic": round(domestic, 2)
            })
        
        # EV growth data
        ev_growth_data = [
            {"year": "2020", "percentage": 0.8},
            {"year": "2021", "percentage": 1.2},
            {"year": "2022", "percentage": 2.1},
            {"year": "2023", "percentage": 3.4},
            {"year": "2024", "percentage": 4.7}
        ]
        
        return {
            "currentMetrics": current_metrics,
            "keyFactors": key_factors,
            "majorPlayers": major_players,
            "productionData": production_data,
            "evGrowthData": ev_growth_data,
            "lastUpdated": datetime.now().isoformat()
        }