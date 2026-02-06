import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import {
  TrendingUp,
  Zap,
  Target,
  Clock,
  AlertTriangle,
  Activity,
  ArrowUpRight,
  DollarSign,
  Loader2,
  Radio,
  Lightbulb,
  Shield,
  BarChart3,
} from 'lucide-react';

const MarketTrends = ({ trendsData, loading }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
        <span className="ml-3 text-xl">Analyzing market trends...</span>
      </div>
    );
  }

  const trends = trendsData?.trends || [];
  const opportunities = trendsData?.opportunities || [];
  const signals = trendsData?.signals || [];

  const categories = ['all', ...new Set(trends.map(t => t.category))];

  const filteredTrends = selectedCategory === 'all'
    ? trends
    : trends.filter(t => t.category === selectedCategory);

  const getMaturityLabel = (maturity) => {
    switch (maturity) {
      case 'early_adopter': return { label: 'Early Adopter', color: 'bg-purple-100 text-purple-700' };
      case 'early_majority': return { label: 'Early Majority', color: 'bg-blue-100 text-blue-700' };
      case 'growth': return { label: 'Growth Phase', color: 'bg-green-100 text-green-700' };
      case 'mature': return { label: 'Mature', color: 'bg-gray-100 text-gray-700' };
      default: return { label: maturity, color: 'bg-gray-100 text-gray-700' };
    }
  };

  const getSignalColor = (signal) => {
    switch (signal) {
      case 'strong_buy': return 'bg-green-500 text-white';
      case 'buy': return 'bg-green-100 text-green-700';
      case 'hold': return 'bg-yellow-100 text-yellow-700';
      case 'sell': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getSignalTypeIcon = (type) => {
    switch (type) {
      case 'regulatory': return <Shield className="h-4 w-4 text-blue-500" />;
      case 'merger': return <Target className="h-4 w-4 text-purple-500" />;
      case 'market_shift': return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'patent': return <Lightbulb className="h-4 w-4 text-yellow-500" />;
      case 'funding': return <DollarSign className="h-4 w-4 text-green-500" />;
      case 'partnership': return <Activity className="h-4 w-4 text-blue-500" />;
      default: return <Radio className="h-4 w-4 text-gray-500" />;
    }
  };

  const getSeverityBorder = (severity) => {
    switch (severity) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-600 text-sm font-medium">Active Trends</p>
                <p className="text-3xl font-bold text-indigo-700">{trends.length}</p>
                <p className="text-xs text-indigo-600 mt-1">Being monitored</p>
              </div>
              <TrendingUp className="h-10 w-10 text-indigo-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm font-medium">Opportunities</p>
                <p className="text-3xl font-bold text-green-700">{opportunities.length}</p>
                <p className="text-xs text-green-600 mt-1">Identified</p>
              </div>
              <Lightbulb className="h-10 w-10 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-600 text-sm font-medium">Market Signals</p>
                <p className="text-3xl font-bold text-amber-700">{signals.length}</p>
                <p className="text-xs text-amber-600 mt-1">Last 7 days</p>
              </div>
              <Radio className="h-10 w-10 text-amber-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-600 text-sm font-medium">Total Opportunity Value</p>
                <p className="text-3xl font-bold text-purple-700">
                  ${opportunities.reduce((sum, o) => sum + o.estimatedValue, 0).toFixed(1)}B
                </p>
                <p className="text-xs text-purple-600 mt-1">Combined TAM</p>
              </div>
              <DollarSign className="h-10 w-10 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {categories.map(cat => (
          <Button
            key={cat}
            variant={selectedCategory === cat ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(cat)}
            className="capitalize"
          >
            {cat}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trends Column */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            Market Trends
          </h3>

          {filteredTrends.map((trend) => {
            const maturity = getMaturityLabel(trend.maturity);
            return (
              <Card key={trend.id} className="hover:shadow-lg transition-all border-l-4 border-l-indigo-500">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base flex items-center gap-2">
                        {trend.name}
                        <Badge className={maturity.color}>{maturity.label}</Badge>
                      </CardTitle>
                      <CardDescription className="mt-1">{trend.category}</CardDescription>
                    </div>
                    <Badge className={getSignalColor(trend.investmentSignal)}>
                      {trend.investmentSignal.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{trend.description}</p>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Momentum</p>
                      <div className="flex items-center gap-2">
                        <Progress value={trend.momentum} className="flex-1 h-2" />
                        <span className="text-sm font-bold">{trend.momentum}%</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Market Impact</p>
                      <div className="flex items-center gap-2">
                        <Progress value={trend.marketImpact * 10} className="flex-1 h-2" />
                        <span className="text-sm font-bold">{trend.marketImpact}/10</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Time to Mainstream</p>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-gray-400" />
                        <span className="text-sm font-medium">{trend.timeToMainstream}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 mb-1">Affected Sectors</p>
                    <div className="flex flex-wrap gap-1">
                      {trend.affectedSectors.map((sector, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {sector}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Signals Sidebar */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Radio className="h-5 w-5 text-amber-600" />
            Live Signals
          </h3>

          <div className="space-y-3">
            {signals.map((signal, index) => (
              <Card key={index} className={`border-l-4 ${getSeverityBorder(signal.severity)}`}>
                <CardContent className="p-3">
                  <div className="flex items-start gap-2">
                    {getSignalTypeIcon(signal.type)}
                    <div className="flex-1">
                      <p className="text-sm font-medium">{signal.message}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">{signal.sector}</Badge>
                        <span className="text-xs text-gray-400">
                          {new Date(signal.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Opportunities Section */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-green-600" />
          Market Opportunities
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {opportunities.map((opp) => (
            <Card key={opp.id} className="hover:shadow-lg transition-all border-l-4 border-l-green-500">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base">{opp.title}</CardTitle>
                    <CardDescription>{opp.market}</CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">
                      ${opp.estimatedValue}B
                    </p>
                    <p className="text-xs text-gray-500">TAM</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Confidence</p>
                    <div className="flex items-center gap-2">
                      <Progress value={opp.confidence} className="flex-1 h-2" />
                      <span className="text-sm font-bold">{opp.confidence}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Risk Level</p>
                    <div className="flex items-center gap-2">
                      <Progress value={opp.riskLevel * 10} className="flex-1 h-2" />
                      <span className="text-sm font-bold">{opp.riskLevel}/10</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Time Horizon</p>
                    <p className="text-sm font-medium flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {opp.timeHorizon}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Competition</p>
                    <Badge variant="outline" className="capitalize text-xs">
                      {opp.competitiveIntensity}
                    </Badge>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">Required Capabilities</p>
                  <div className="flex flex-wrap gap-1">
                    {opp.requiredCapabilities.map((cap, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {cap}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketTrends;
