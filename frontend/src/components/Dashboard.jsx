import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  Globe, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  BarChart3, 
  ArrowUpRight, 
  ArrowDownRight,
  MapPin,
  Calendar,
  Target,
  Zap
} from 'lucide-react';
import { 
  currentScenarios, 
  projections, 
  globalEconomicImpact, 
  indiaImpact, 
  automotiveImpact,
  riskIndicators 
} from '../data/mockData';

const Dashboard = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('shortTerm');
  const [activeSection, setActiveSection] = useState('overview');

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return <ArrowUpRight className="h-4 w-4 text-green-500" />;
    if (trend === 'down') return <ArrowDownRight className="h-4 w-4 text-red-500" />;
    return <div className="h-4 w-4" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Globe className="h-8 w-8 text-blue-600" />
                Geopolitical Intelligence Dashboard
              </h1>
              <p className="text-gray-600 mt-2">
                Real-time analysis of global scenarios and their impact on India's economy and automotive sector
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Calendar className="h-4 w-4" />
              Last updated: December 20, 2024
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex gap-2 overflow-x-auto">
            {[
              { id: 'overview', label: 'Current Scenarios', icon: Globe },
              { id: 'projections', label: 'Projections 2030', icon: Target },
              { id: 'global', label: 'Global Impact', icon: BarChart3 },
              { id: 'india', label: 'India Analysis', icon: MapPin },
              { id: 'automotive', label: 'Automotive Sector', icon: Zap }
            ].map(({ id, label, icon: Icon }) => (
              <Button
                key={id}
                variant={activeSection === id ? 'default' : 'outline'}
                onClick={() => setActiveSection(id)}
                className="flex items-center gap-2 whitespace-nowrap"
              >
                <Icon className="h-4 w-4" />
                {label}
              </Button>
            ))}
          </div>
        </div>

        {/* Content Sections */}
        {activeSection === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {currentScenarios.map((scenario) => (
              <Card key={scenario.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{scenario.title}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <MapPin className="h-3 w-3" />
                        {scenario.region}
                      </CardDescription>
                    </div>
                    <Badge className={getSeverityColor(scenario.severity)}>
                      {scenario.severity.toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{scenario.description}</p>
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Risk Level</span>
                        <span className="font-medium">{scenario.riskLevel}/10</span>
                      </div>
                      <Progress value={scenario.riskLevel * 10} className="h-2 mt-1" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Key Indicators:</p>
                      <div className="flex flex-wrap gap-1">
                        {scenario.keyIndicators.map((indicator, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {indicator}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeSection === 'projections' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Target className="h-6 w-6 text-blue-600" />
                Scenario Projections to 2030
              </h2>
              <Tabs value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="shortTerm">Short-term (2025-2026)</TabsTrigger>
                  <TabsTrigger value="midTerm">Mid-term (2027-2028)</TabsTrigger>
                  <TabsTrigger value="longTerm">Long-term (2029-2030)</TabsTrigger>
                </TabsList>
                
                {Object.entries(projections).map(([key, timeframe]) => (
                  <TabsContent key={key} value={key} className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {timeframe.scenarios.map((scenario, index) => (
                        <Card key={index} className="hover:shadow-md transition-shadow">
                          <CardHeader>
                            <CardTitle className="text-base">{scenario.scenario}</CardTitle>
                            <CardDescription>
                              Probability: {scenario.probability}%
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <Progress value={scenario.probability} className="h-2 mb-4" />
                            <p className="text-sm text-gray-600 mb-3">{scenario.impact}</p>
                            <div>
                              <p className="text-xs font-medium text-gray-700 mb-2">Key Factors:</p>
                              <div className="space-y-1">
                                {scenario.keyFactors.map((factor, i) => (
                                  <Badge key={i} variant="outline" className="text-xs mr-1">
                                    {factor}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </div>
        )}

        {activeSection === 'global' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(globalEconomicImpact.currentMetrics).map(([key, metric]) => (
                <Card key={key}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold">{metric.value}{metric.unit}</span>
                      {getTrendIcon(metric.trend)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Projected Economic Indicators (2025-2030)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {Object.entries(globalEconomicImpact.projectedImpact).map(([year, data]) => (
                    <div key={year} className="space-y-3">
                      <h4 className="font-semibold text-center">{year}</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">GDP Growth:</span>
                          <span className="font-medium">{data.gdp}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Trade Volume:</span>
                          <span className="font-medium">{data.trade}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Inflation:</span>
                          <span className="font-medium">{data.inflation}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeSection === 'india' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(indiaImpact.economicMetrics).map(([key, metric]) => (
                <Card key={key}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold">{metric.value} {metric.unit}</span>
                      {getTrendIcon(metric.trend)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Sector Impact Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {indiaImpact.sectorImpact.map((sector, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="font-medium">{sector.sector}</span>
                          <Badge 
                            variant={sector.impact === 'positive' ? 'default' : 
                                   sector.impact === 'negative' ? 'destructive' : 'secondary'}
                          >
                            {sector.impact}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={sector.score * 10} className="w-20 h-2" />
                          <span className="text-sm font-medium">{sector.score}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Strategic Trade Partners</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {indiaImpact.strategicPartners.map((partner, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{partner.country}</p>
                          <p className="text-sm text-gray-500">${partner.tradeValue}B trade volume</p>
                        </div>
                        <Badge 
                          variant={partner.relationship === 'strong' ? 'default' : 
                                 partner.relationship === 'complex' ? 'secondary' : 'outline'}
                        >
                          {partner.relationship}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeSection === 'automotive' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(automotiveImpact.currentMetrics).map(([key, metric]) => (
                <Card key={key}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold">{metric.value} {metric.unit}</span>
                      {getTrendIcon(metric.trend)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Key Impact Factors
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {automotiveImpact.keyFactors.map((factor, index) => (
                      <div key={index} className="border-l-4 border-blue-500 pl-4">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-medium">{factor.factor}</h4>
                          <Badge 
                            variant={factor.impact === 'positive' ? 'default' : 
                                   factor.impact === 'negative' ? 'destructive' : 'secondary'}
                          >
                            {factor.impact}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{factor.description}</p>
                        <p className="text-xs text-blue-600">
                          <strong>Mitigation:</strong> {factor.mitigation}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Major Industry Players</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {automotiveImpact.majorPlayers.map((player, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{player.company}</p>
                          <p className="text-sm text-gray-500">{player.marketShare}% market share</p>
                        </div>
                        <Badge 
                          variant={player.impact === 'high' ? 'destructive' : 
                                 player.impact === 'moderate' ? 'secondary' : 'outline'}
                        >
                          {player.impact} impact
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Risk Indicators Footer */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Global Risk Indicators
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {riskIndicators.map((indicator, index) => (
                <div key={index} className="text-center">
                  <p className="text-sm font-medium mb-1">{indicator.name}</p>
                  <div className="mx-auto w-16 h-16 rounded-full border-4 border-gray-200 flex items-center justify-center">
                    <span className="text-lg font-bold">{indicator.score}</span>
                  </div>
                  <Badge variant="outline" className="mt-1 text-xs">
                    {indicator.category}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;