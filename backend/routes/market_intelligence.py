from fastapi import APIRouter, HTTPException
from typing import Dict, Any
import logging
from services.market_intelligence import MarketIntelligenceService

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/market-intel", tags=["market-intelligence"])

market_service = MarketIntelligenceService()


@router.get("/overview")
async def get_market_overview() -> Dict[str, Any]:
    """Get market intelligence overview with key metrics"""
    try:
        return await market_service.get_market_overview()
    except Exception as e:
        logger.error(f"Error fetching market overview: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch market overview")


@router.get("/competitors")
async def get_competitors() -> Dict[str, Any]:
    """Get competitor analysis data with market share trends"""
    try:
        return await market_service.get_competitors()
    except Exception as e:
        logger.error(f"Error fetching competitor data: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch competitor data")


@router.get("/trends")
async def get_market_trends() -> Dict[str, Any]:
    """Get market trends, signals, and emerging opportunities"""
    try:
        return await market_service.get_market_trends()
    except Exception as e:
        logger.error(f"Error fetching market trends: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch market trends")


@router.get("/sentiment")
async def get_sentiment_analysis() -> Dict[str, Any]:
    """Get market sentiment analysis from multiple sources"""
    try:
        return await market_service.get_sentiment_analysis()
    except Exception as e:
        logger.error(f"Error fetching sentiment data: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch sentiment data")


@router.get("/supply-chain")
async def get_supply_chain_intel() -> Dict[str, Any]:
    """Get supply chain intelligence and risk assessment"""
    try:
        return await market_service.get_supply_chain_intel()
    except Exception as e:
        logger.error(f"Error fetching supply chain data: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch supply chain data")
