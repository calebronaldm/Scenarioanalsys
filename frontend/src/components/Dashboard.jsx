import React, { useState, useEffect } from 'react';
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
  Zap,
  Activity,
  DollarSign,
  Car,
  Factory,
  RefreshCw,
  Loader2
} from 'lucide-react';
import { LineChart, BarChart, PieChart, RiskIndicatorChart } from './Charts';
import { useGeopoliticalData } from '../hooks/useGeopoliticalData';
import { toast } from '../hooks/use-toast';

const Dashboard = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('shortTerm');
  const [activeSection, setActiveSection] = useState('overview');
  
  // Use the custom hook for data management
  const {
    data,
    loading,
    isLoading,
    errors,
    errorCount,
    lastUpdated,
    fetchAllData,
    refreshData
  } = useGeopoliticalData();
  
  // Fetch all data on component mount
  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);
  
  // Show toast notifications for errors
  useEffect(() => {
    if (errorCount > 0) {
      toast({
        title: "Data Loading Issues",
        description: `${errorCount} data sources are currently unavailable. Showing cached data.`,
        variant: "destructive"
      });
    }
  }, [errorCount]);

  // Destructure data with fallbacks
  const {
    currentScenarios: scenariosData,
    projections: projectionsData, 
    globalEconomic: globalData,
    indiaData: indiaEconomicData,
    automotiveData: automotiveEconomicData,
    riskIndicators: riskData
  } = data;

  // Extract data from API responses
  const currentScenarios = scenariosData?.scenarios || [];
  const projections = projectionsData || {};
  const globalEconomicImpact = globalData || { currentMetrics: {}, chartData: [], projectedImpact: {} };
  const indiaImpact = indiaEconomicData || { economicMetrics: {}, sectorImpact: [], strategicPartners: [], tradeGrowthData: [] };
  const automotiveImpact = automotiveEconomicData || { currentMetrics: {}, keyFactors: [], majorPlayers: [], productionData: [], evGrowthData: [] };
  const riskIndicators = riskData?.indicators || [];
  const geopoliticalHotspots = riskData?.hotspots || [];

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
    return <Activity className="h-4 w-4 text-gray-500" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg border p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Globe className="h-8 w-8 text-blue-600" />
                Geopolitical Intelligence Dashboard
                {isLoading && <Loader2 className="h-5 w-5 animate-spin text-blue-500" />}
              </h1>
              <p className="text-gray-600 mt-2">
                Real-time analysis of global scenarios and their impact on India's economy and automotive sector
              </p>
              <div className="flex items-center gap-4 mt-3">
                <Badge variant="outline" className="flex items-center gap-1">
                  <Activity className="h-3 w-3" />
                  Live Data
                </Badge>
                <Badge variant="secondary">Updated Every 30 minutes</Badge>
                {errorCount > 0 && (
                  <Badge variant="destructive" className="flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3" />
                    {errorCount} Source{errorCount > 1 ? 's' : ''} Offline
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Calendar className="h-4 w-4" />
                Last updated: {lastUpdated ? new Date(lastUpdated).toLocaleString() : 'Loading...'}
              </div>
              <div className="flex gap-2">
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
                <Badge className={errorCount === 0 ? "bg-green-500" : "bg-yellow-500"}>
                  {errorCount === 0 ? 'System Operational' : 'Partial Service'}
                </Badge>
                <Badge variant="outline">127 Data Sources</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-white rounded-xl shadow-lg border p-4">
          <div className="flex gap-2 overflow-x-auto">
            {[
              { id: 'overview', label: 'Current Scenarios', icon: Globe },
              { id: 'projections', label: 'Projections 2030', icon: Target },
              { id: 'global', label: 'Global Impact', icon: BarChart3 },
              { id: 'india', label: 'India Analysis', icon: MapPin },
              { id: 'automotive', label: 'Automotive Sector', icon: Car }
            ].map(({ id, label, icon: Icon }) => (
              <Button
                key={id}
                variant={activeSection === id ? 'default' : 'outline'}
                onClick={() => setActiveSection(id)}
                className="flex items-center gap-2 whitespace-nowrap transition-all hover:scale-105"
              >
                <Icon className="h-4 w-4" />
                {label}
              </Button>
            ))}
          </div>
        </div>

        {/* Content Sections */}
        {activeSection === 'overview' && (
          <div className="space-y-6">
            {/* Key Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-r from-red-50 to-red-100 border-red-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-red-600 text-sm font-medium">Critical Alerts</p>
                      <p className="text-2xl font-bold text-red-700">
                        {loading.currentScenarios ? <Loader2 className="h-6 w-6 animate-spin" /> : 
                         currentScenarios.filter(s => s.severity === 'critical').length}
                      </p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-yellow-600 text-sm font-medium">High Risk Areas</p>
                      <p className="text-2xl font-bold text-yellow-700">
                        {loading.currentScenarios ? <Loader2 className="h-6 w-6 animate-spin" /> : 
                         currentScenarios.filter(s => s.severity === 'high').length}
                      </p>
                    </div>
                    <MapPin className="h-8 w-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-600 text-sm font-medium">Global Risk Index</p>
                      <p className="text-2xl font-bold text-blue-700">
                        {loading.riskIndicators ? <Loader2 className="h-6 w-6 animate-spin" /> : 
                         riskIndicators.length > 0 ? 
                         (riskIndicators.reduce((sum, i) => sum + i.score, 0) / riskIndicators.length).toFixed(1) + '/10' : 
                         'N/A'}
                      </p>
                    </div>
                    <BarChart3 className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-600 text-sm font-medium">Stable Regions</p>
                      <p className="text-2xl font-bold text-green-700">
                        {loading.riskIndicators ? <Loader2 className="h-6 w-6 animate-spin" /> : 
                         geopoliticalHotspots.filter(h => h.tension < 6).length}
                      </p>
                    </div>
                    <Globe className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Current Scenarios & Hotspots */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <h2 className="text-xl font-bold text-gray-900">Active Geopolitical Scenarios</h2>
                {loading.currentScenarios ? (
                  <div className="flex items-center justify-center p-8">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                    <span className="ml-2">Loading scenarios...</span>
                  </div>
                ) : currentScenarios.length === 0 ? (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <AlertTriangle className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-500">No current scenarios available</p>
                    </CardContent>
                  </Card>
                ) : (
                  currentScenarios.map((scenario) => (
                  <Card key={scenario.id} className="hover:shadow-lg transition-all hover:scale-[1.02]">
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
                  ))
                )}
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Risk Assessment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {loading.riskIndicators ? (
                      <div className="flex items-center justify-center p-8">
                        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                      </div>
                    ) : riskIndicators.length > 0 ? (
                      <RiskIndicatorChart indicators={riskIndicators} />
                    ) : (
                      <p className="text-gray-500 text-center p-4">Risk data unavailable</p>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Global Hotspots</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {loading.riskIndicators ? (
                      <div className="flex items-center justify-center p-4">
                        <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
                      </div>
                    ) : geopoliticalHotspots.length > 0 ? (
                      <div className="space-y-3">
                        {geopoliticalHotspots.map((hotspot, index) => (
                          <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                            <div>
                              <p className="font-medium text-sm">{hotspot.region}</p>
                              <p className="text-xs text-gray-500">{hotspot.impact}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Progress value={hotspot.tension * 10} className="w-16 h-2" />
                              <span className="text-xs font-medium">{hotspot.tension}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-center p-4">Hotspot data unavailable</p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'projections' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg border p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Target className="h-6 w-6 text-blue-600" />
                Scenario Projections to 2030
                {loading.projections && <Loader2 className="h-5 w-5 animate-spin text-blue-500" />}
              </h2>
              
              {loading.projections ? (
                <div className="flex items-center justify-center p-12">
                  <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
                  <span className="ml-3 text-lg">Loading projections...</span>
                </div>
              ) : Object.keys(projections).length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <AlertTriangle className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-500">Projection data unavailable</p>
                  </CardContent>
                </Card>
              ) : (
                <>
                  <Tabs value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="shortTerm">Short-term (2025-2026)</TabsTrigger>
                      <TabsTrigger value="midTerm">Mid-term (2027-2028)</TabsTrigger>
                      <TabsTrigger value="longTerm">Long-term (2029-2030)</TabsTrigger>
                    </TabsList>
                    
                    {Object.entries(projections).map(([key, timeframe]) => (
                      <TabsContent key={key} value={key} className="mt-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {timeframe?.scenarios?.map((scenario, index) => (
                            <Card key={index} className="hover:shadow-lg transition-all hover:scale-[1.02]">
                              <CardHeader>
                                <CardTitle className="text-base">{scenario.scenario}</CardTitle>
                                <CardDescription>
                                  Probability: {scenario.probability}%
                                </CardDescription>
                              </CardHeader>
                              <CardContent>
                                <Progress value={scenario.probability} className="h-3 mb-4" />
                                <p className="text-sm text-gray-600 mb-3">{scenario.impact}</p>
                                <div>
                                  <p className="text-xs font-medium text-gray-700 mb-2">Key Factors:</p>
                                  <div className="space-y-1">
                                    {scenario.keyFactors?.map((factor, i) => (
                                      <Badge key={i} variant="outline" className="text-xs mr-1">
                                        {factor}
                                      </Badge>
                                    )) || []}
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          )) || []}
                        </div>
                      </TabsContent>
                    ))}
                  </Tabs>
                </>
              )}
            </div>

            {/* Projection Charts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Scenario Probability Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {Object.entries(projections).map(([key, timeframe]) => (
                    <div key={key}>
                      <h4 className="font-semibold mb-3 text-center">{timeframe.title}</h4>
                      <PieChart 
                        data={timeframe.scenarios.map(s => ({ name: s.scenario, value: s.probability }))}
                        size={180}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeSection === 'global' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(globalEconomicImpact.currentMetrics).map(([key, metric]) => (
                <Card key={key} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium capitalize flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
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
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Global Economic Trends (2024-2030)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <LineChart 
                    data={globalEconomicImpact.chartData}
                    dataKeys={['gdp', 'trade', 'inflation']}
                    colors={['#3b82f6', '#10b981', '#f59e0b']}
                    height={250}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Projected Economic Indicators</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6">
                    {Object.entries(globalEconomicImpact.projectedImpact).slice(0, 6).map(([year, data]) => (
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
          </div>
        )}

        {activeSection === 'india' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(indiaImpact.economicMetrics).map(([key, metric]) => (
                <Card key={key} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium capitalize flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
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
                  <CardTitle>Trade Growth Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <LineChart 
                    data={indiaImpact.tradeGrowthData}
                    dataKeys={['exports', 'imports']}
                    colors={['#10b981', '#ef4444']}
                    height={250}
                  />
                </CardContent>
              </Card>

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

              <Card>
                <CardHeader>
                  <CardTitle>Trade Partners Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <PieChart 
                    data={indiaImpact.strategicPartners.map(p => ({ name: p.country, value: p.tradeValue }))}
                    size={200}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeSection === 'automotive' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(automotiveImpact.currentMetrics).map(([key, metric]) => (
                <Card key={key} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium capitalize flex items-center gap-2">
                      <Car className="h-4 w-4" />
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
                    <Factory className="h-5 w-5" />
                    Production & Sales Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <LineChart 
                    data={automotiveImpact.productionData}
                    dataKeys={['production', 'exports', 'domestic']}
                    colors={['#3b82f6', '#10b981', '#f59e0b']}
                    height={250}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>EV Adoption Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <BarChart 
                    data={automotiveImpact.evGrowthData}
                    dataKey="percentage"
                    color="#10b981"
                    height={250}
                  />
                </CardContent>
              </Card>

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
                      <div key={index} className="border-l-4 border-blue-500 pl-4 hover:bg-gray-50 p-2 rounded-r">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{factor.factor}</h4>
                          <div className="flex items-center gap-2">
                            <Badge 
                              variant={factor.impact === 'positive' ? 'default' : 
                                     factor.impact === 'negative' ? 'destructive' : 'secondary'}
                            >
                              {factor.impact}
                            </Badge>
                            <span className="text-sm text-gray-500">Risk: {factor.severity}/10</span>
                          </div>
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
                  <CardTitle>Market Share Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {automotiveImpact.majorPlayers.map((player, index) => (
                      <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                        <div>
                          <p className="font-medium">{player.company}</p>
                          <p className="text-sm text-gray-500">
                            {player.marketShare}% share • ${player.revenue}B revenue
                          </p>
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
      </div>
    </div>
  );
};

export default Dashboard;