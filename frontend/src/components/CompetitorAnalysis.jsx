import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Users,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  DollarSign,
  Target,
  Shield,
  Eye,
  BarChart3,
  Building2,
  Globe,
  Briefcase,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Loader2,
} from 'lucide-react';
import { LineChart, BarChart } from './Charts';

const CompetitorAnalysis = ({ competitorData, loading }) => {
  const [expandedCompetitor, setExpandedCompetitor] = useState(null);
  const [selectedView, setSelectedView] = useState('overview');

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
        <span className="ml-3 text-xl">Loading competitor intelligence...</span>
      </div>
    );
  }

  const competitors = competitorData?.competitors || [];
  const marketShareTrend = competitorData?.marketShareTrend || [];

  const getThreatColor = (level) => {
    switch (level) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getThreatBorderColor = (level) => {
    switch (level) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  const getImpactBadge = (impact) => {
    switch (impact) {
      case 'high': return <Badge className="bg-red-100 text-red-700">High Impact</Badge>;
      case 'medium': return <Badge className="bg-yellow-100 text-yellow-700">Medium Impact</Badge>;
      case 'low': return <Badge className="bg-green-100 text-green-700">Low Impact</Badge>;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Competitor Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-medium">Competitors Tracked</p>
                <p className="text-3xl font-bold text-blue-700">{competitors.length}</p>
                <p className="text-xs text-blue-600 mt-1">Across {new Set(competitors.map(c => c.sector)).size} sectors</p>
              </div>
              <Users className="h-10 w-10 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-600 text-sm font-medium">High Threat</p>
                <p className="text-3xl font-bold text-red-700">
                  {competitors.filter(c => c.threatLevel === 'high').length}
                </p>
                <p className="text-xs text-red-600 mt-1">Competitors to watch</p>
              </div>
              <AlertTriangle className="h-10 w-10 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm font-medium">Combined Market Share</p>
                <p className="text-3xl font-bold text-green-700">
                  {competitors.reduce((sum, c) => sum + c.marketShare, 0).toFixed(1)}%
                </p>
                <p className="text-xs text-green-600 mt-1">Of addressable market</p>
              </div>
              <Target className="h-10 w-10 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Market Share Trend Chart */}
      {marketShareTrend.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              Market Share Trend
            </CardTitle>
            <CardDescription>Quarterly market share evolution of top competitors</CardDescription>
          </CardHeader>
          <CardContent>
            <LineChart
              data={marketShareTrend}
              dataKeys={['AlphaCorp', 'NexGen', 'PacificEdge', 'Meridian', 'Vertex']}
              colors={['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6']}
              height={300}
            />
          </CardContent>
        </Card>
      )}

      {/* Competitor Detail Cards */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Eye className="h-5 w-5 text-blue-600" />
          Competitor Profiles
        </h3>

        {competitors.map((competitor) => (
          <Card
            key={competitor.id}
            className={`border-l-4 ${getThreatBorderColor(competitor.threatLevel)} hover:shadow-lg transition-all`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg flex items-center gap-3">
                    <Building2 className="h-5 w-5 text-gray-600" />
                    {competitor.name}
                    <Badge className={getThreatColor(competitor.threatLevel)}>
                      {competitor.threatLevel.toUpperCase()} THREAT
                    </Badge>
                  </CardTitle>
                  <CardDescription className="flex items-center gap-4 mt-2">
                    <span className="flex items-center gap-1">
                      <Briefcase className="h-3 w-3" />
                      {competitor.sector}
                    </span>
                    <span className="flex items-center gap-1">
                      <Globe className="h-3 w-3" />
                      {competitor.hqCountry}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {(competitor.employeeCount / 1000).toFixed(0)}K employees
                    </span>
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    setExpandedCompetitor(
                      expandedCompetitor === competitor.id ? null : competitor.id
                    )
                  }
                >
                  {expandedCompetitor === competitor.id ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              {/* Key Metrics Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="p-3 rounded-lg bg-gray-50">
                  <p className="text-xs text-gray-500">Market Share</p>
                  <div className="flex items-center gap-1">
                    <span className="text-lg font-bold">{competitor.marketShare}%</span>
                    {competitor.marketShareChange > 0 ? (
                      <ArrowUpRight className="h-4 w-4 text-green-500" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-500" />
                    )}
                    <span className={`text-xs ${competitor.marketShareChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {competitor.marketShareChange > 0 ? '+' : ''}{competitor.marketShareChange}%
                    </span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-gray-50">
                  <p className="text-xs text-gray-500">Revenue</p>
                  <div className="flex items-center gap-1">
                    <span className="text-lg font-bold">${competitor.revenue}B</span>
                    <ArrowUpRight className="h-4 w-4 text-green-500" />
                    <span className="text-xs text-green-600">+{competitor.revenueGrowth}%</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-gray-50">
                  <p className="text-xs text-gray-500">Profit Margin</p>
                  <span className="text-lg font-bold">{competitor.financials.profitMargin}%</span>
                </div>
                <div className="p-3 rounded-lg bg-gray-50">
                  <p className="text-xs text-gray-500">R&D Spending</p>
                  <span className="text-lg font-bold">{competitor.financials.rdSpending}%</span>
                </div>
              </div>

              {/* Recent Moves */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
                  <Activity className="h-3 w-3" />
                  Recent Strategic Moves
                </p>
                <div className="space-y-2">
                  {competitor.recentMoves.slice(0, expandedCompetitor === competitor.id ? undefined : 2).map((move, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded bg-gray-50">
                      <span className="text-xs text-gray-400 w-20 shrink-0">{move.date}</span>
                      <span className="text-sm flex-1">{move.action}</span>
                      {getImpactBadge(move.impact)}
                    </div>
                  ))}
                </div>
              </div>

              {/* Expanded Details */}
              {expandedCompetitor === competitor.id && (
                <div className="space-y-4 pt-4 border-t">
                  {/* Strengths & Weaknesses */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-green-700 mb-2 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        Strengths
                      </p>
                      <div className="space-y-1">
                        {competitor.strengths.map((s, i) => (
                          <Badge key={i} variant="outline" className="text-xs mr-1 mb-1 border-green-300 text-green-700">
                            {s}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-red-700 mb-2 flex items-center gap-1">
                        <TrendingDown className="h-3 w-3" />
                        Weaknesses
                      </p>
                      <div className="space-y-1">
                        {competitor.weaknesses.map((w, i) => (
                          <Badge key={i} variant="outline" className="text-xs mr-1 mb-1 border-red-300 text-red-700">
                            {w}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Product Portfolio */}
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
                      <Briefcase className="h-3 w-3" />
                      Product Portfolio
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {competitor.productPortfolio.map((product, i) => (
                        <div key={i} className="p-3 rounded-lg border bg-white">
                          <p className="font-medium text-sm">{product.name}</p>
                          <p className="text-xs text-gray-500">{product.category}</p>
                          <div className="flex items-center justify-between mt-2">
                            <Badge variant="outline" className="text-xs">
                              #{product.marketPosition} Position
                            </Badge>
                            <span className="text-xs text-green-600 flex items-center gap-1">
                              <ArrowUpRight className="h-3 w-3" />
                              +{product.growth}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quarterly Revenue Chart */}
                  <Card className="bg-gray-50">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        Quarterly Revenue (2025)
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <BarChart
                        data={competitor.financials.quarterlyRevenue}
                        dataKey="revenue"
                        color="#3b82f6"
                        height={200}
                      />
                    </CardContent>
                  </Card>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CompetitorAnalysis;
