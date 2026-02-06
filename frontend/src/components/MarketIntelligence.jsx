import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  BarChart3,
  Users,
  TrendingUp,
  MessageSquare,
  Truck,
  RefreshCw,
  Loader2,
  Calendar,
  Activity,
  AlertTriangle,
  Target,
  DollarSign,
  Lightbulb,
  Shield,
  ArrowLeft,
} from 'lucide-react';
import CompetitorAnalysis from './CompetitorAnalysis';
import MarketTrends from './MarketTrends';
import SentimentAnalysis from './SentimentAnalysis';
import SupplyChainIntel from './SupplyChainIntel';
import { useMarketIntelligence } from '../hooks/useMarketIntelligence';
import { toast } from '../hooks/use-toast';

const MarketIntelligence = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const {
    data,
    loading,
    isLoading,
    errors,
    errorCount,
    lastUpdated,
    fetchAllData,
    refreshData,
  } = useMarketIntelligence();

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  useEffect(() => {
    if (errorCount > 0) {
      toast({
        title: 'Market Intel Data Issues',
        description: `${errorCount} data source(s) unavailable. Some sections may show incomplete data.`,
        variant: 'destructive',
      });
    }
  }, [errorCount]);

  const overview = data.overview || {};

  const navItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'competitors', label: 'Competitors', icon: Users },
    { id: 'trends', label: 'Trends & Opportunities', icon: TrendingUp },
    { id: 'sentiment', label: 'Sentiment', icon: MessageSquare },
    { id: 'supply-chain', label: 'Supply Chain', icon: Truck },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg border overflow-hidden">
          <div
            className="h-48 bg-cover bg-center relative"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(30,58,138,0.85), rgba(59,130,246,0.7)), url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxzdG9jayUyMG1hcmtldCUyMGRhdGF8ZW58MHx8fHwxNzU5NzU4Nzc3fDA&ixlib=rb-4.1.0&q=85')`,
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <h1 className="text-4xl font-bold mb-2 flex items-center gap-3 justify-center">
                  <BarChart3 className="h-10 w-10" />
                  Market Intelligence Platform
                  {isLoading && <Loader2 className="h-6 w-6 animate-spin" />}
                </h1>
                <p className="text-xl opacity-90">
                  Competitor Analysis | Market Trends | Sentiment | Supply Chain
                </p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {onBack && (
                  <Button variant="outline" size="sm" onClick={onBack} className="flex items-center gap-1">
                    <ArrowLeft className="h-3 w-3" />
                    Back to Geopolitical
                  </Button>
                )}
                <Badge variant="outline" className="flex items-center gap-1">
                  <Activity className="h-3 w-3" />
                  Live Intelligence Feed
                </Badge>
                <Badge variant="secondary">48 Competitors Tracked</Badge>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Shield className="h-3 w-3" />
                  127 Market Signals
                </Badge>
                {errorCount > 0 && (
                  <Badge variant="destructive" className="flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    {errorCount} Source{errorCount > 1 ? 's' : ''} Offline
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-3">
                <div className="text-sm text-gray-600">
                  <Calendar className="h-4 w-4 inline mr-1" />
                  Updated: {lastUpdated ? new Date(lastUpdated).toLocaleString() : 'Loading...'}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={refreshData}
                  disabled={isLoading}
                  className="flex items-center gap-1"
                >
                  <RefreshCw className={`h-3 w-3 ${isLoading ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
                <Badge className={errorCount === 0 ? 'bg-green-500' : 'bg-yellow-500'}>
                  {errorCount === 0 ? 'Operational' : 'Partial'}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-white rounded-xl shadow-lg border p-4">
          <div className="flex gap-2 overflow-x-auto">
            {navItems.map(({ id, label, icon: Icon }) => (
              <Button
                key={id}
                variant={activeTab === id ? 'default' : 'outline'}
                onClick={() => setActiveTab(id)}
                className="flex items-center gap-2 whitespace-nowrap transition-all hover:scale-105"
              >
                <Icon className="h-4 w-4" />
                {label}
              </Button>
            ))}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-600 text-xs font-medium">Market Size</p>
                      <p className="text-2xl font-bold text-blue-700">
                        {loading.overview ? <Loader2 className="h-5 w-5 animate-spin" /> : `$${overview.totalMarketSize?.value || 0}T`}
                      </p>
                      <p className="text-xs text-blue-600">+{overview.totalMarketSize?.growth || 0}% YoY</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-600 text-xs font-medium">Competitors</p>
                      <p className="text-2xl font-bold text-purple-700">
                        {loading.overview ? <Loader2 className="h-5 w-5 animate-spin" /> : overview.activeCompetitors || 0}
                      </p>
                      <p className="text-xs text-purple-600">Being tracked</p>
                    </div>
                    <Users className="h-8 w-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-amber-600 text-xs font-medium">Market Signals</p>
                      <p className="text-2xl font-bold text-amber-700">
                        {loading.overview ? <Loader2 className="h-5 w-5 animate-spin" /> : overview.marketSignals || 0}
                      </p>
                      <p className="text-xs text-amber-600">Last 24h</p>
                    </div>
                    <Activity className="h-8 w-8 text-amber-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-600 text-xs font-medium">Sentiment</p>
                      <p className="text-2xl font-bold text-green-700">
                        {loading.overview ? <Loader2 className="h-5 w-5 animate-spin" /> : overview.sentimentScore || 0}
                      </p>
                      <p className="text-xs text-green-600">Composite score</p>
                    </div>
                    <MessageSquare className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-indigo-600 text-xs font-medium">Opportunities</p>
                      <p className="text-2xl font-bold text-indigo-700">
                        {loading.overview ? <Loader2 className="h-5 w-5 animate-spin" /> : overview.opportunities || 0}
                      </p>
                      <p className="text-xs text-indigo-600">Identified</p>
                    </div>
                    <Lightbulb className="h-8 w-8 text-indigo-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-red-600 text-xs font-medium">Supply Chain Alerts</p>
                      <p className="text-2xl font-bold text-red-700">
                        {loading.overview ? <Loader2 className="h-5 w-5 animate-spin" /> : overview.supplyChainAlerts || 0}
                      </p>
                      <p className="text-xs text-red-600">Active</p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Access Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card
                className="hover:shadow-lg transition-all hover:scale-[1.02] cursor-pointer border-l-4 border-l-blue-500"
                onClick={() => setActiveTab('competitors')}
              >
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    Competitor Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">
                    Track competitor moves, market share trends, financials, and strategic positioning across {overview.activeCompetitors || 0} companies.
                  </p>
                  <Button variant="link" className="p-0 mt-2 text-blue-600">
                    View Details &rarr;
                  </Button>
                </CardContent>
              </Card>

              <Card
                className="hover:shadow-lg transition-all hover:scale-[1.02] cursor-pointer border-l-4 border-l-green-500"
                onClick={() => setActiveTab('trends')}
              >
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    Trends & Opportunities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">
                    Monitor emerging trends, market signals, and actionable opportunities worth billions in potential value.
                  </p>
                  <Button variant="link" className="p-0 mt-2 text-green-600">
                    View Details &rarr;
                  </Button>
                </CardContent>
              </Card>

              <Card
                className="hover:shadow-lg transition-all hover:scale-[1.02] cursor-pointer border-l-4 border-l-purple-500"
                onClick={() => setActiveTab('sentiment')}
              >
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-purple-600" />
                    Sentiment Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">
                    Aggregate sentiment from news, social media, analyst reports, and SEC filings across all sectors.
                  </p>
                  <Button variant="link" className="p-0 mt-2 text-purple-600">
                    View Details &rarr;
                  </Button>
                </CardContent>
              </Card>

              <Card
                className="hover:shadow-lg transition-all hover:scale-[1.02] cursor-pointer border-l-4 border-l-red-500"
                onClick={() => setActiveTab('supply-chain')}
              >
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Truck className="h-5 w-5 text-red-600" />
                    Supply Chain Intel
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">
                    Monitor disruptions, commodity prices, logistics costs, and regional supplier risk assessments.
                  </p>
                  <Button variant="link" className="p-0 mt-2 text-red-600">
                    View Details &rarr;
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Competitors Tab */}
        {activeTab === 'competitors' && (
          <CompetitorAnalysis
            competitorData={data.competitors}
            loading={loading.competitors}
          />
        )}

        {/* Trends Tab */}
        {activeTab === 'trends' && (
          <MarketTrends
            trendsData={data.trends}
            loading={loading.trends}
          />
        )}

        {/* Sentiment Tab */}
        {activeTab === 'sentiment' && (
          <SentimentAnalysis
            sentimentData={data.sentiment}
            loading={loading.sentiment}
          />
        )}

        {/* Supply Chain Tab */}
        {activeTab === 'supply-chain' && (
          <SupplyChainIntel
            supplyChainData={data.supplyChain}
            loading={loading.supplyChain}
          />
        )}
      </div>
    </div>
  );
};

export default MarketIntelligence;
