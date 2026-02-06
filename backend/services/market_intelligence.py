import logging
from typing import Dict, List, Any
from datetime import datetime

logger = logging.getLogger(__name__)


class MarketIntelligenceService:
    """Service for market intelligence data aggregation and analysis"""

    async def get_market_overview(self) -> Dict[str, Any]:
        """Get high-level market intelligence overview"""
        return {
            "totalMarketSize": {"value": 4.2, "unit": "$ trillion", "growth": 6.8},
            "activeCompetitors": 48,
            "marketSignals": 127,
            "sentimentScore": 62,
            "opportunities": 34,
            "supplyChainAlerts": 8,
            "lastUpdated": datetime.now().isoformat(),
        }

    async def get_competitors(self) -> Dict[str, Any]:
        """Get competitor analysis data"""
        competitors = [
            {
                "id": "comp_1",
                "name": "AlphaCorp Global",
                "sector": "Technology",
                "marketShare": 18.4,
                "marketShareChange": 1.2,
                "revenue": 142.5,
                "revenueGrowth": 12.3,
                "employeeCount": 85000,
                "hqCountry": "United States",
                "threatLevel": "high",
                "strengths": ["AI/ML capabilities", "Cloud infrastructure", "Brand recognition"],
                "weaknesses": ["Regulatory pressure", "Market saturation in core"],
                "recentMoves": [
                    {"date": "2025-12-15", "action": "Acquired DataStream AI for $2.3B", "impact": "high"},
                    {"date": "2025-11-28", "action": "Launched enterprise AI platform", "impact": "medium"},
                    {"date": "2025-11-10", "action": "Expanded to Southeast Asian markets", "impact": "medium"},
                ],
                "productPortfolio": [
                    {"name": "AlphaCloud", "category": "Cloud Services", "marketPosition": 2, "growth": 18.5},
                    {"name": "AlphaAI Suite", "category": "AI/ML", "marketPosition": 1, "growth": 34.2},
                    {"name": "AlphaSecure", "category": "Cybersecurity", "marketPosition": 5, "growth": 22.1},
                ],
                "financials": {
                    "quarterlyRevenue": [
                        {"quarter": "Q1 2025", "revenue": 32.1},
                        {"quarter": "Q2 2025", "revenue": 34.8},
                        {"quarter": "Q3 2025", "revenue": 36.2},
                        {"quarter": "Q4 2025", "revenue": 39.4},
                    ],
                    "profitMargin": 21.3,
                    "rdSpending": 18.7,
                    "debtToEquity": 0.42,
                },
            },
            {
                "id": "comp_2",
                "name": "NexGen Industries",
                "sector": "Manufacturing & Tech",
                "marketShare": 14.7,
                "marketShareChange": -0.3,
                "revenue": 98.2,
                "revenueGrowth": 5.1,
                "employeeCount": 62000,
                "hqCountry": "Germany",
                "threatLevel": "medium",
                "strengths": ["Manufacturing excellence", "European market dominance", "IP portfolio"],
                "weaknesses": ["Slow digital transformation", "High cost structure"],
                "recentMoves": [
                    {"date": "2025-12-01", "action": "Partnership with EV battery maker", "impact": "high"},
                    {"date": "2025-10-20", "action": "Restructured APAC operations", "impact": "medium"},
                ],
                "productPortfolio": [
                    {"name": "NexPrecision", "category": "Industrial IoT", "marketPosition": 3, "growth": 12.8},
                    {"name": "NexAutomate", "category": "Automation", "marketPosition": 2, "growth": 15.4},
                ],
                "financials": {
                    "quarterlyRevenue": [
                        {"quarter": "Q1 2025", "revenue": 23.1},
                        {"quarter": "Q2 2025", "revenue": 24.5},
                        {"quarter": "Q3 2025", "revenue": 24.8},
                        {"quarter": "Q4 2025", "revenue": 25.8},
                    ],
                    "profitMargin": 14.6,
                    "rdSpending": 12.3,
                    "debtToEquity": 0.58,
                },
            },
            {
                "id": "comp_3",
                "name": "PacificEdge Ltd",
                "sector": "Fintech & Services",
                "marketShare": 11.2,
                "marketShareChange": 2.8,
                "revenue": 67.8,
                "revenueGrowth": 28.4,
                "employeeCount": 28000,
                "hqCountry": "Singapore",
                "threatLevel": "high",
                "strengths": ["Rapid growth", "Digital-first approach", "APAC network"],
                "weaknesses": ["Limited brand awareness globally", "Thin margins"],
                "recentMoves": [
                    {"date": "2025-12-10", "action": "IPO filing in progress", "impact": "high"},
                    {"date": "2025-11-15", "action": "Launched blockchain payment platform", "impact": "high"},
                    {"date": "2025-10-05", "action": "Entered Indian market via JV", "impact": "medium"},
                ],
                "productPortfolio": [
                    {"name": "PacPay", "category": "Digital Payments", "marketPosition": 4, "growth": 42.1},
                    {"name": "PacLend", "category": "Lending Platform", "marketPosition": 6, "growth": 35.7},
                    {"name": "PacWealth", "category": "Wealth Management", "marketPosition": 8, "growth": 28.3},
                ],
                "financials": {
                    "quarterlyRevenue": [
                        {"quarter": "Q1 2025", "revenue": 14.2},
                        {"quarter": "Q2 2025", "revenue": 15.8},
                        {"quarter": "Q3 2025", "revenue": 17.9},
                        {"quarter": "Q4 2025", "revenue": 19.9},
                    ],
                    "profitMargin": 8.2,
                    "rdSpending": 22.5,
                    "debtToEquity": 0.31,
                },
            },
            {
                "id": "comp_4",
                "name": "Meridian Dynamics",
                "sector": "Energy & Infrastructure",
                "marketShare": 9.8,
                "marketShareChange": 0.5,
                "revenue": 156.3,
                "revenueGrowth": 3.2,
                "employeeCount": 95000,
                "hqCountry": "United Kingdom",
                "threatLevel": "low",
                "strengths": ["Infrastructure scale", "Government contracts", "Energy transition"],
                "weaknesses": ["Legacy systems", "Bureaucratic culture"],
                "recentMoves": [
                    {"date": "2025-11-22", "action": "Won $4.1B renewable energy contract", "impact": "high"},
                    {"date": "2025-10-15", "action": "Divested oil exploration division", "impact": "medium"},
                ],
                "productPortfolio": [
                    {"name": "MerGrid", "category": "Smart Grid", "marketPosition": 1, "growth": 18.9},
                    {"name": "MerGreen", "category": "Renewable Energy", "marketPosition": 3, "growth": 25.6},
                ],
                "financials": {
                    "quarterlyRevenue": [
                        {"quarter": "Q1 2025", "revenue": 37.2},
                        {"quarter": "Q2 2025", "revenue": 38.5},
                        {"quarter": "Q3 2025", "revenue": 39.8},
                        {"quarter": "Q4 2025", "revenue": 40.8},
                    ],
                    "profitMargin": 11.4,
                    "rdSpending": 8.9,
                    "debtToEquity": 0.72,
                },
            },
            {
                "id": "comp_5",
                "name": "Vertex BioSciences",
                "sector": "Healthcare & Biotech",
                "marketShare": 7.3,
                "marketShareChange": 1.9,
                "revenue": 45.6,
                "revenueGrowth": 19.7,
                "employeeCount": 18000,
                "hqCountry": "Switzerland",
                "threatLevel": "medium",
                "strengths": ["R&D pipeline", "Regulatory expertise", "Patent portfolio"],
                "weaknesses": ["Concentration risk in oncology", "Pricing pressure"],
                "recentMoves": [
                    {"date": "2025-12-08", "action": "Phase 3 trial success for VBX-401", "impact": "high"},
                    {"date": "2025-11-01", "action": "Strategic alliance with Asian pharma group", "impact": "medium"},
                ],
                "productPortfolio": [
                    {"name": "OncoShield", "category": "Oncology", "marketPosition": 4, "growth": 22.3},
                    {"name": "NeuroPath", "category": "Neuroscience", "marketPosition": 7, "growth": 31.5},
                ],
                "financials": {
                    "quarterlyRevenue": [
                        {"quarter": "Q1 2025", "revenue": 10.2},
                        {"quarter": "Q2 2025", "revenue": 10.8},
                        {"quarter": "Q3 2025", "revenue": 11.9},
                        {"quarter": "Q4 2025", "revenue": 12.7},
                    ],
                    "profitMargin": 16.8,
                    "rdSpending": 32.4,
                    "debtToEquity": 0.19,
                },
            },
        ]

        market_share_trend = [
            {"period": "Q1 2024", "AlphaCorp": 17.2, "NexGen": 15.0, "PacificEdge": 8.4, "Meridian": 9.3, "Vertex": 5.4, "Others": 44.7},
            {"period": "Q2 2024", "AlphaCorp": 17.5, "NexGen": 14.9, "PacificEdge": 9.1, "Meridian": 9.5, "Vertex": 5.9, "Others": 43.1},
            {"period": "Q3 2024", "AlphaCorp": 17.8, "NexGen": 14.8, "PacificEdge": 9.8, "Meridian": 9.6, "Vertex": 6.5, "Others": 41.5},
            {"period": "Q4 2024", "AlphaCorp": 18.0, "NexGen": 14.7, "PacificEdge": 10.4, "Meridian": 9.7, "Vertex": 6.9, "Others": 40.3},
            {"period": "Q1 2025", "AlphaCorp": 18.1, "NexGen": 14.8, "PacificEdge": 10.8, "Meridian": 9.7, "Vertex": 7.1, "Others": 39.5},
            {"period": "Q2 2025", "AlphaCorp": 18.4, "NexGen": 14.7, "PacificEdge": 11.2, "Meridian": 9.8, "Vertex": 7.3, "Others": 38.6},
        ]

        return {
            "competitors": competitors,
            "marketShareTrend": market_share_trend,
            "totalCompetitorsTracked": len(competitors),
            "lastUpdated": datetime.now().isoformat(),
        }

    async def get_market_trends(self) -> Dict[str, Any]:
        """Get market trends, signals, and emerging opportunities"""
        trends = [
            {
                "id": "trend_1",
                "name": "Generative AI Commoditization",
                "category": "Technology",
                "momentum": 92,
                "maturity": "growth",
                "timeToMainstream": "6-12 months",
                "marketImpact": 9.2,
                "description": "Rapid commoditization of generative AI capabilities driving new business models and displacing traditional software",
                "affectedSectors": ["Software", "Media", "Professional Services", "Education"],
                "investmentSignal": "strong_buy",
            },
            {
                "id": "trend_2",
                "name": "Supply Chain Nearshoring",
                "category": "Operations",
                "momentum": 78,
                "maturity": "early_majority",
                "timeToMainstream": "1-2 years",
                "marketImpact": 7.8,
                "description": "Companies accelerating nearshoring strategies to reduce geopolitical supply chain risks",
                "affectedSectors": ["Manufacturing", "Logistics", "Automotive", "Electronics"],
                "investmentSignal": "buy",
            },
            {
                "id": "trend_3",
                "name": "Green Hydrogen Economy",
                "category": "Energy",
                "momentum": 65,
                "maturity": "early_adopter",
                "timeToMainstream": "3-5 years",
                "marketImpact": 8.5,
                "description": "Green hydrogen emerging as key energy carrier for hard-to-decarbonize sectors",
                "affectedSectors": ["Energy", "Heavy Industry", "Transportation", "Chemicals"],
                "investmentSignal": "buy",
            },
            {
                "id": "trend_4",
                "name": "Embedded Finance Expansion",
                "category": "Finance",
                "momentum": 84,
                "maturity": "growth",
                "timeToMainstream": "12-18 months",
                "marketImpact": 7.2,
                "description": "Non-financial companies embedding financial services into their platforms at scale",
                "affectedSectors": ["Retail", "Technology", "Healthcare", "Real Estate"],
                "investmentSignal": "strong_buy",
            },
            {
                "id": "trend_5",
                "name": "Autonomous Systems Integration",
                "category": "Technology",
                "momentum": 58,
                "maturity": "early_adopter",
                "timeToMainstream": "2-4 years",
                "marketImpact": 8.9,
                "description": "Integration of autonomous systems across logistics, agriculture, and urban infrastructure",
                "affectedSectors": ["Logistics", "Agriculture", "Defense", "Urban Planning"],
                "investmentSignal": "hold",
            },
            {
                "id": "trend_6",
                "name": "Digital Health Convergence",
                "category": "Healthcare",
                "momentum": 71,
                "maturity": "early_majority",
                "timeToMainstream": "1-2 years",
                "marketImpact": 7.6,
                "description": "Convergence of wearables, telehealth, and AI diagnostics creating integrated health platforms",
                "affectedSectors": ["Healthcare", "Technology", "Insurance", "Pharmaceuticals"],
                "investmentSignal": "buy",
            },
        ]

        opportunities = [
            {
                "id": "opp_1",
                "title": "AI-Powered Supply Chain Optimization",
                "market": "Supply Chain Management",
                "estimatedValue": 12.4,
                "estimatedValueUnit": "$ billion",
                "confidence": 87,
                "timeHorizon": "Near-term (6-12 months)",
                "requiredCapabilities": ["Machine Learning", "IoT Integration", "Cloud Infrastructure"],
                "competitiveIntensity": "medium",
                "entryBarriers": "moderate",
                "riskLevel": 4.2,
            },
            {
                "id": "opp_2",
                "title": "Decarbonization-as-a-Service",
                "market": "Sustainability",
                "estimatedValue": 8.7,
                "estimatedValueUnit": "$ billion",
                "confidence": 72,
                "timeHorizon": "Mid-term (1-3 years)",
                "requiredCapabilities": ["Carbon Accounting", "Regulatory Knowledge", "IoT Sensors"],
                "competitiveIntensity": "low",
                "entryBarriers": "low",
                "riskLevel": 5.8,
            },
            {
                "id": "opp_3",
                "title": "Edge Computing for Smart Cities",
                "market": "Urban Infrastructure",
                "estimatedValue": 18.9,
                "estimatedValueUnit": "$ billion",
                "confidence": 65,
                "timeHorizon": "Mid-term (2-4 years)",
                "requiredCapabilities": ["Edge Computing", "5G Networks", "Data Analytics"],
                "competitiveIntensity": "high",
                "entryBarriers": "high",
                "riskLevel": 6.5,
            },
            {
                "id": "opp_4",
                "title": "Precision Agriculture Platform",
                "market": "AgriTech",
                "estimatedValue": 6.2,
                "estimatedValueUnit": "$ billion",
                "confidence": 79,
                "timeHorizon": "Near-term (6-18 months)",
                "requiredCapabilities": ["Satellite Imagery", "AI/ML", "Drone Technology"],
                "competitiveIntensity": "medium",
                "entryBarriers": "moderate",
                "riskLevel": 3.9,
            },
        ]

        signals = [
            {"timestamp": "2025-12-20T14:30:00Z", "type": "regulatory", "severity": "high", "message": "EU AI Act enforcement phase begins Q1 2026", "sector": "Technology"},
            {"timestamp": "2025-12-19T09:15:00Z", "type": "merger", "severity": "high", "message": "Major semiconductor consolidation rumored between top-5 players", "sector": "Semiconductors"},
            {"timestamp": "2025-12-18T16:45:00Z", "type": "market_shift", "severity": "medium", "message": "APAC cloud spending growth outpacing North America by 3x", "sector": "Cloud Computing"},
            {"timestamp": "2025-12-17T11:20:00Z", "type": "patent", "severity": "medium", "message": "Surge in quantum computing patent filings from Chinese firms", "sector": "Quantum Computing"},
            {"timestamp": "2025-12-16T08:00:00Z", "type": "funding", "severity": "low", "message": "Climate tech VC funding hits record $45B in 2025", "sector": "CleanTech"},
            {"timestamp": "2025-12-15T13:30:00Z", "type": "regulatory", "severity": "medium", "message": "India's Digital Personal Data Protection rules finalized", "sector": "Data Privacy"},
            {"timestamp": "2025-12-14T10:00:00Z", "type": "partnership", "severity": "high", "message": "Three major automakers announce shared EV platform", "sector": "Automotive"},
            {"timestamp": "2025-12-13T15:45:00Z", "type": "market_shift", "severity": "high", "message": "Enterprise SaaS renewal rates declining across the board", "sector": "Software"},
        ]

        return {
            "trends": trends,
            "opportunities": opportunities,
            "signals": signals,
            "totalTrends": len(trends),
            "totalOpportunities": len(opportunities),
            "totalSignals": len(signals),
            "lastUpdated": datetime.now().isoformat(),
        }

    async def get_sentiment_analysis(self) -> Dict[str, Any]:
        """Get market sentiment analysis from multiple sources"""
        overall_sentiment = {
            "score": 62,
            "label": "Cautiously Optimistic",
            "change": 3.5,
            "period": "7-day trend",
        }

        sector_sentiment = [
            {"sector": "Technology", "score": 72, "change": 5.2, "volume": 14520, "signal": "bullish"},
            {"sector": "Healthcare", "score": 68, "change": 2.1, "volume": 8340, "signal": "bullish"},
            {"sector": "Energy", "score": 45, "change": -8.3, "volume": 11200, "signal": "bearish"},
            {"sector": "Finance", "score": 58, "change": 1.4, "volume": 12890, "signal": "neutral"},
            {"sector": "Manufacturing", "score": 52, "change": -3.7, "volume": 6780, "signal": "neutral"},
            {"sector": "Real Estate", "score": 38, "change": -5.9, "volume": 5430, "signal": "bearish"},
            {"sector": "Consumer Goods", "score": 61, "change": 0.8, "volume": 9150, "signal": "neutral"},
            {"sector": "Defense", "score": 74, "change": 8.1, "volume": 4280, "signal": "bullish"},
        ]

        sentiment_timeline = [
            {"date": "Dec 14", "news": 58, "social": 52, "analyst": 65, "composite": 58},
            {"date": "Dec 15", "news": 55, "social": 54, "analyst": 64, "composite": 57},
            {"date": "Dec 16", "news": 60, "social": 56, "analyst": 66, "composite": 61},
            {"date": "Dec 17", "news": 62, "social": 58, "analyst": 67, "composite": 62},
            {"date": "Dec 18", "news": 59, "social": 61, "analyst": 68, "composite": 63},
            {"date": "Dec 19", "news": 64, "social": 59, "analyst": 65, "composite": 63},
            {"date": "Dec 20", "news": 63, "social": 60, "analyst": 64, "composite": 62},
        ]

        top_topics = [
            {"topic": "AI Regulation", "mentions": 4521, "sentiment": 48, "trend": "up"},
            {"topic": "Interest Rate Cuts", "mentions": 3892, "sentiment": 71, "trend": "up"},
            {"topic": "Supply Chain Risks", "mentions": 3154, "sentiment": 35, "trend": "down"},
            {"topic": "Green Energy Transition", "mentions": 2876, "sentiment": 67, "trend": "up"},
            {"topic": "Semiconductor Shortage", "mentions": 2543, "sentiment": 42, "trend": "stable"},
            {"topic": "Cybersecurity Threats", "mentions": 2198, "sentiment": 31, "trend": "down"},
            {"topic": "Emerging Markets Growth", "mentions": 1987, "sentiment": 64, "trend": "up"},
            {"topic": "Trade Policy Changes", "mentions": 1754, "sentiment": 44, "trend": "stable"},
        ]

        source_breakdown = [
            {"source": "News & Media", "weight": 35, "reliability": 82},
            {"source": "Analyst Reports", "weight": 30, "reliability": 91},
            {"source": "Social Media", "weight": 15, "reliability": 58},
            {"source": "SEC Filings", "weight": 12, "reliability": 95},
            {"source": "Patent Filings", "weight": 8, "reliability": 88},
        ]

        return {
            "overallSentiment": overall_sentiment,
            "sectorSentiment": sector_sentiment,
            "sentimentTimeline": sentiment_timeline,
            "topTopics": top_topics,
            "sourceBreakdown": source_breakdown,
            "lastUpdated": datetime.now().isoformat(),
        }

    async def get_supply_chain_intel(self) -> Dict[str, Any]:
        """Get supply chain intelligence and risk data"""
        supply_chain_health = {
            "overallScore": 68,
            "label": "Moderate Stress",
            "activeDisruptions": 8,
            "criticalAlerts": 3,
            "regionsAffected": 12,
        }

        disruptions = [
            {
                "id": "dis_1",
                "title": "Red Sea Shipping Route Disruption",
                "region": "Middle East",
                "severity": "critical",
                "impactScore": 9.1,
                "startDate": "2025-10-15",
                "estimatedResolution": "2026-Q2",
                "affectedCommodities": ["Crude Oil", "Consumer Electronics", "Automotive Parts"],
                "costImpact": {"value": 18.5, "unit": "$ billion/month"},
                "alternatives": ["Cape of Good Hope rerouting", "Air freight for critical components"],
            },
            {
                "id": "dis_2",
                "title": "Taiwan Strait Tension - Semiconductor Supply",
                "region": "Asia-Pacific",
                "severity": "high",
                "impactScore": 8.4,
                "startDate": "2025-11-01",
                "estimatedResolution": "Ongoing",
                "affectedCommodities": ["Advanced Semiconductors", "Display Panels", "PCBs"],
                "costImpact": {"value": 24.2, "unit": "$ billion/month"},
                "alternatives": ["Samsung fab expansion in Texas", "Intel foundry services"],
            },
            {
                "id": "dis_3",
                "title": "European Energy Price Volatility",
                "region": "Europe",
                "severity": "high",
                "impactScore": 7.6,
                "startDate": "2025-09-01",
                "estimatedResolution": "2026-Q1",
                "affectedCommodities": ["Natural Gas", "Chemicals", "Steel"],
                "costImpact": {"value": 8.9, "unit": "$ billion/month"},
                "alternatives": ["LNG imports diversification", "Renewable energy acceleration"],
            },
            {
                "id": "dis_4",
                "title": "Lithium Supply Constraints",
                "region": "South America",
                "severity": "medium",
                "impactScore": 6.2,
                "startDate": "2025-08-15",
                "estimatedResolution": "2026-Q3",
                "affectedCommodities": ["Lithium", "EV Batteries", "Energy Storage"],
                "costImpact": {"value": 5.3, "unit": "$ billion/month"},
                "alternatives": ["Australian lithium expansion", "Sodium-ion battery technology"],
            },
            {
                "id": "dis_5",
                "title": "US-China Rare Earth Export Controls",
                "region": "Global",
                "severity": "critical",
                "impactScore": 8.8,
                "startDate": "2025-07-01",
                "estimatedResolution": "Unknown",
                "affectedCommodities": ["Rare Earth Elements", "Magnets", "Defense Components"],
                "costImpact": {"value": 12.1, "unit": "$ billion/month"},
                "alternatives": ["Australian mining expansion", "Recycling programs", "Alternative materials R&D"],
            },
        ]

        commodity_prices = [
            {"commodity": "Crude Oil (Brent)", "price": 82.4, "unit": "$/barrel", "change": -2.1, "forecast": "stable"},
            {"commodity": "Natural Gas (Henry Hub)", "price": 3.85, "unit": "$/MMBtu", "change": 8.5, "forecast": "up"},
            {"commodity": "Copper", "price": 9250, "unit": "$/tonne", "change": 4.2, "forecast": "up"},
            {"commodity": "Lithium Carbonate", "price": 14800, "unit": "$/tonne", "change": -15.3, "forecast": "down"},
            {"commodity": "Silicon Wafers", "price": 2.85, "unit": "$/piece", "change": -5.8, "forecast": "stable"},
            {"commodity": "Steel (HRC)", "price": 680, "unit": "$/tonne", "change": 1.4, "forecast": "stable"},
            {"commodity": "Palladium", "price": 1180, "unit": "$/oz", "change": -8.2, "forecast": "down"},
            {"commodity": "Cobalt", "price": 28500, "unit": "$/tonne", "change": 3.7, "forecast": "up"},
        ]

        logistics_index = [
            {"month": "Jul 2025", "shippingCost": 3200, "deliveryTime": 42, "reliability": 78},
            {"month": "Aug 2025", "shippingCost": 3450, "deliveryTime": 44, "reliability": 75},
            {"month": "Sep 2025", "shippingCost": 3800, "deliveryTime": 48, "reliability": 71},
            {"month": "Oct 2025", "shippingCost": 4100, "deliveryTime": 51, "reliability": 68},
            {"month": "Nov 2025", "shippingCost": 3950, "deliveryTime": 49, "reliability": 70},
            {"month": "Dec 2025", "shippingCost": 3700, "deliveryTime": 46, "reliability": 72},
        ]

        supplier_risk_map = [
            {"region": "East Asia", "riskScore": 7.8, "suppliers": 342, "criticalDependencies": 28},
            {"region": "Southeast Asia", "riskScore": 5.4, "suppliers": 186, "criticalDependencies": 12},
            {"region": "Europe", "riskScore": 4.2, "suppliers": 278, "criticalDependencies": 15},
            {"region": "North America", "riskScore": 3.1, "suppliers": 312, "criticalDependencies": 8},
            {"region": "South America", "riskScore": 5.9, "suppliers": 94, "criticalDependencies": 6},
            {"region": "Middle East", "riskScore": 7.2, "suppliers": 67, "criticalDependencies": 9},
            {"region": "Africa", "riskScore": 6.5, "suppliers": 48, "criticalDependencies": 4},
        ]

        return {
            "supplyChainHealth": supply_chain_health,
            "disruptions": disruptions,
            "commodityPrices": commodity_prices,
            "logisticsIndex": logistics_index,
            "supplierRiskMap": supplier_risk_map,
            "lastUpdated": datetime.now().isoformat(),
        }
