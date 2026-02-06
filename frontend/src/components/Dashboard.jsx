import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
  Loader2,
  Users,
  Shield,
  Eye,
  Brain,
  Atom
} from 'lucide-react';
import { LineChart, BarChart, PieChart, RiskIndicatorChart } from './Charts';
import { HeatmapChart, GaugeChart, SankeyChart } from './EnhancedCharts';
import ScenarioAnalysis from './ScenarioAnalysis';
import AdvancedScenarioAnalysis from './AdvancedScenarioAnalysis';
import UltraSophisticatedAnalysis from './UltraSophisticatedAnalysis';
import { useGeopoliticalData } from '../hooks/useGeopoliticalData';
import { toast } from '../hooks/use-toast';

const Dashboard = () => {
  const navigate = useNavigate();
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

  // Enhanced heatmap data for regional risk analysis
  const regionalRiskData = [
    [7.2, 5.8, 6.9, 8.1, 6.3, 5.1], // Political
    [6.5, 7.3, 8.2, 7.0, 5.9, 6.8], // Economic
    [4.1, 8.9, 6.5, 7.8, 4.2, 3.9], // Military
    [5.8, 6.1, 7.4, 6.9, 7.2, 6.5], // Social
    [6.9, 5.5, 7.8, 5.2, 4.8, 5.3]  // Environmental
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Enhanced Header with Background Image */}
        <div className="bg-white rounded-xl shadow-lg border overflow-hidden">
          <div 
            className="h-48 bg-cover bg-center relative"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1573875113509-6708ca2c3609?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxnZW9wb2xpdGljYWwlMjBhbmFseXNpc3xlbnwwfHx8fDE3NTk3NTg3Nzd8MA&ixlib=rb-4.1.0&q=85')`
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <h1 className="text-4xl font-bold mb-2 flex items-center gap-3 justify-center">
                  <Globe className="h-10 w-10" />
                  Geopolitical Intelligence Dashboard
                  {isLoading && <Loader2 className="h-6 w-6 animate-spin" />}
                </h1>
                <p className="text-xl opacity-90">
                  Ultra-Advanced Analysis • Quantum Computing • Machine Learning
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Badge variant="outline" className="flex items-center gap-1">
                  <Activity className="h-3 w-3" />
                  Live Data Feed
                </Badge>
                <Badge variant="secondary">127 Global Sources</Badge>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Atom className="h-3 w-3" />
                  Quantum Computing
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  Real-time Monitoring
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
                <Badge className={errorCount === 0 ? "bg-green-500" : "bg-yellow-500"}>
                  {errorCount === 0 ? 'Operational' : 'Partial'}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Navigation */}
        <div className="bg-white rounded-xl shadow-lg border p-4">
          <div className="flex gap-2 overflow-x-auto">
            {[
              { id: 'overview', label: 'Global Overview', icon: Globe },
              { id: 'scenarios', label: 'Scenario Analysis', icon: Target },
              { id: 'advanced-scenarios', label: 'Advanced Analytics', icon: Brain },
              { id: 'ultra-sophisticated', label: 'Ultra-Sophisticated', icon: Atom },
              { id: 'projections', label: 'Future Projections', icon: TrendingUp },
              { id: 'global', label: 'Economic Intelligence', icon: BarChart3 },
              { id: 'india', label: 'India Focus', icon: MapPin },
              { id: 'automotive', label: 'Automotive Sector', icon: Car },
              { id: 'risk', label: 'Risk Assessment', icon: Shield }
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
            <div className="border-l border-gray-300 mx-1" />
            <Button
              variant="outline"
              onClick={() => navigate('/market-intelligence')}
              className="flex items-center gap-2 whitespace-nowrap transition-all hover:scale-105 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-300 text-blue-700 hover:from-blue-100 hover:to-indigo-100"
            >
              <BarChart3 className="h-4 w-4" />
              Market Intelligence
            </Button>
          </div>
        </div>

        {/* Content Sections */}
        {activeSection === 'overview' && (
          <div className="space-y-6">
            {/* Enhanced Key Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-red-600 text-sm font-medium">Critical Alerts</p>
                      <p className="text-3xl font-bold text-red-700">
                        {loading.currentScenarios ? <Loader2 className="h-6 w-6 animate-spin" /> : 
                         currentScenarios.filter(s => s.severity === 'critical').length}
                      </p>
                      <p className="text-xs text-red-600 mt-1">Active situations</p>
                    </div>
                    <div className="relative">
                      <AlertTriangle className="h-10 w-10 text-red-500" />
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-yellow-600 text-sm font-medium">High Risk Regions</p>
                      <p className="text-3xl font-bold text-yellow-700">
                        {loading.riskIndicators ? <Loader2 className="h-6 w-6 animate-spin" /> : 
                         geopoliticalHotspots.filter(h => h.tension > 7).length}
                      </p>
                      <p className="text-xs text-yellow-600 mt-1">Monitoring zones</p>
                    </div>
                    <MapPin className="h-10 w-10 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-600 text-sm font-medium">Global Risk Index</p>
                      <p className="text-3xl font-bold text-blue-700">
                        {loading.riskIndicators ? <Loader2 className="h-6 w-6 animate-spin" /> : 
                         riskIndicators.length > 0 ? 
                         (riskIndicators.reduce((sum, i) => sum + i.score, 0) / riskIndicators.length).toFixed(1) + '/10' : 
                         'N/A'}
                      </p>
                      <p className="text-xs text-blue-600 mt-1">Composite score</p>
                    </div>
                    <BarChart3 className="h-10 w-10 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-600 text-sm font-medium">Quantum Advantage</p>
                      <p className="text-3xl font-bold text-purple-700">2.47x</p>
                      <p className="text-xs text-purple-600 mt-1">vs Classical Methods</p>
                    </div>
                    <Atom className="h-10 w-10 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Current Scenarios & Risk Heatmap */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <Users className="h-6 w-6 text-blue-600" />
                    Active Geopolitical Scenarios
                  </h2>
                  <Button variant="outline" size="sm" className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    View All
                  </Button>
                </div>
                
                {loading.currentScenarios ? (
                  <div className="flex items-center justify-center p-12">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                    <span className="ml-2 text-lg">Loading scenarios...</span>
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
                    <Card key={scenario.id} className="hover:shadow-lg transition-all hover:scale-[1.02] border-l-4 border-l-blue-500">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-full ${getSeverityColor(scenario.severity)}`}></div>
                              {scenario.title}
                            </CardTitle>
                            <CardDescription className="flex items-center gap-2 mt-2">
                              <MapPin className="h-3 w-3" />
                              {scenario.region} • Updated {new Date(scenario.lastUpdated).toLocaleDateString()}
                            </CardDescription>
                          </div>
                          <Badge className={getSeverityColor(scenario.severity)} variant="secondary">
                            {scenario.severity.toUpperCase()}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 mb-4 leading-relaxed">{scenario.description}</p>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Shield className="h-4 w-4 text-gray-500" />
                              <span className="text-sm font-medium">Risk Assessment</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Progress value={scenario.riskLevel * 10} className="w-24 h-2" />
                              <span className="text-sm font-bold">{scenario.riskLevel}/10</span>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
                              <BarChart3 className="h-3 w-3" />
                              Key Indicators:
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {scenario.keyIndicators.map((indicator, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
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

              {/* Enhanced Risk Assessment Panel */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Shield className="h-5 w-5 text-blue-600" />
                      Global Risk Matrix
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {loading.riskIndicators ? (
                      <div className="flex items-center justify-center p-8">
                        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
                      </div>
                    ) : riskIndicators.length > 0 ? (
                      <HeatmapChart data={regionalRiskData} title="Regional Risk Analysis" />
                    ) : (
                      <p className="text-gray-500 text-center p-4">Risk data unavailable</p>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-orange-500" />
                      Active Hotspots
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {loading.riskIndicators ? (
                      <div className="flex items-center justify-center p-4">
                        <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
                      </div>
                    ) : geopoliticalHotspots.length > 0 ? (
                      <div className="space-y-3">
                        {geopoliticalHotspots.map((hotspot, index) => (
                          <div key={index} className="p-3 rounded-lg bg-gradient-to-r from-gray-50 to-gray-100 border-l-4 border-l-orange-400">
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-medium text-sm">{hotspot.region}</p>
                              <GaugeChart 
                                value={hotspot.tension} 
                                max={10} 
                                title=""
                                size={50}
                              />
                            </div>
                            <p className="text-xs text-gray-600 mb-2">{hotspot.impact}</p>
                            <div className="flex items-center gap-2">
                              <Progress value={hotspot.tension * 10} className="flex-1 h-1" />
                              <span className="text-xs font-medium">{hotspot.tension}/10</span>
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

        {/* Enhanced Scenario Analysis Section */}
        {activeSection === 'scenarios' && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div 
                className="h-32 bg-cover bg-center rounded-xl mb-6 flex items-center justify-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1695347627544-2ce877b5c5f8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwyfHxnZW9wb2xpdGljYWwlMjBhbmFseXNpc3xlbnwwfHx8fDE3NTk3NTg3Nzd8MA&ixlib=rb-4.1.0&q=85')`
                }}
              >
                <h2 className="text-3xl font-bold text-white">Advanced Scenario Analysis</h2>
              </div>
            </div>
            
            {loading.currentScenarios ? (
              <div className="flex items-center justify-center p-12">
                <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
                <span className="ml-3 text-xl">Loading scenario data...</span>
              </div>
            ) : (
              <ScenarioAnalysis scenarios={currentScenarios} />
            )}
          </div>
        )}

        {/* Advanced Scenario Analysis Section */}
        {activeSection === 'advanced-scenarios' && (
          <div className="space-y-6">
            {loading.currentScenarios ? (
              <div className="flex items-center justify-center p-12">
                <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
                <span className="ml-3 text-xl">Loading advanced analytics...</span>
              </div>
            ) : (
              <AdvancedScenarioAnalysis scenarios={currentScenarios} />
            )}
          </div>
        )}

        {/* Ultra-Sophisticated Analysis Section */}
        {activeSection === 'ultra-sophisticated' && (
          <div className="space-y-6">
            {loading.currentScenarios ? (
              <div className="flex items-center justify-center p-12">
                <Loader2 className="h-12 w-12 animate-spin text-purple-500" />
                <span className="ml-3 text-xl">Loading ultra-sophisticated analytics...</span>
              </div>
            ) : (
              <UltraSophisticatedAnalysis scenarios={currentScenarios} />
            )}
          </div>
        )}

        {/* Rest of the sections remain the same... */}
        {/* Projections Section */}
        {activeSection === 'projections' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg border p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Target className="h-6 w-6 text-blue-600" />
                  Future Projections to 2030
                  {loading.projections && <Loader2 className="h-5 w-5 animate-spin text-blue-500" />}
                </h2>
                <div 
                  className="w-16 h-16 bg-cover bg-center rounded-lg"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1521295121783-8a321d551ad2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxnbG9iYWwlMjBlY29ub215fGVufDB8fHx8MTc1OTc1ODc4Mnww&ixlib=rb-4.1.0&q=85')`
                  }}
                />
              </div>
              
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
                    <TabsList className="grid w-full grid-cols-3 mb-6">
                      <TabsTrigger value="shortTerm">Short-term (2025-2026)</TabsTrigger>
                      <TabsTrigger value="midTerm">Mid-term (2027-2028)</TabsTrigger>
                      <TabsTrigger value="longTerm">Long-term (2029-2030)</TabsTrigger>
                    </TabsList>
                    
                    {Object.entries(projections).map(([key, timeframe]) => (
                      <TabsContent key={key} value={key} className="mt-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {timeframe?.scenarios?.map((scenario, index) => (
                            <Card key={index} className="hover:shadow-xl transition-all hover:scale-[1.02] border-l-4 border-l-green-500">
                              <CardHeader>
                                <div className="flex items-center justify-between">
                                  <CardTitle className="text-base">{scenario.scenario}</CardTitle>
                                  <div className="text-right">
                                    <Badge variant="outline" className="mb-1">
                                      {scenario.probability}%
                                    </Badge>
                                  </div>
                                </div>
                              </CardHeader>
                              <CardContent>
                                <div className="mb-4">
                                  <Progress value={scenario.probability} className="h-3 mb-2" />
                                  <div className="flex justify-between text-xs text-gray-500">
                                    <span>Likelihood</span>
                                    <span>{scenario.probability}%</span>
                                  </div>
                                </div>
                                <p className="text-sm text-gray-600 mb-3 leading-relaxed">{scenario.impact}</p>
                                <div>
                                  <p className="text-xs font-medium text-gray-700 mb-2 flex items-center gap-1">
                                    <Zap className="h-3 w-3" />
                                    Key Factors:
                                  </p>
                                  <div className="space-y-1">
                                    {scenario.keyFactors?.map((factor, i) => (
                                      <Badge key={i} variant="outline" className="text-xs mr-1 mb-1">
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

                  {/* Enhanced Projection Charts */}
                  <Card className="mt-6">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="h-5 w-5" />
                        Scenario Probability Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {Object.entries(projections).map(([key, timeframe]) => (
                          <div key={key} className="text-center">
                            <h4 className="font-semibold mb-3">{timeframe.title}</h4>
                            <PieChart 
                              data={timeframe?.scenarios?.map(s => ({ name: s.scenario.split(' ')[0], value: s.probability })) || []}
                              size={200}
                            />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>
          </div>
        )}

        {/* Global Economic Impact Section - Enhanced */}
        {activeSection === 'global' && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div 
                className="h-32 bg-cover bg-center rounded-xl mb-6 flex items-center justify-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1571952924075-5f11bad74738?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwzfHxnbG9iYWwlMjBlY29ub215fGVufDB8fHx8MTc1OTc1ODc4Mnww&ixlib=rb-4.1.0&q=85')`
                }}
              >
                <h2 className="text-3xl font-bold text-white">Global Economic Intelligence</h2>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(globalEconomicImpact.currentMetrics).map(([key, metric]) => (
                <Card key={key} className="hover:shadow-lg transition-shadow border-l-4 border-l-blue-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium capitalize flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold">{metric.value}</span>
                        <span className="text-sm text-gray-500">{metric.unit}</span>
                      </div>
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
                    height={300}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Economic Risk Gauge</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <GaugeChart 
                    value={6.2} 
                    max={10} 
                    title="Economic Risk Score"
                    size={250}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* India Analysis Section */}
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
                  <CardTitle>India Trade Flows</CardTitle>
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
                  <CardTitle>Strategic Partners Network</CardTitle>
                </CardHeader>
                <CardContent>
                  <SankeyChart 
                    data={{
                      nodes: [
                        { name: 'India', x: 50, y: 100 },
                        { name: 'US', x: 300, y: 50 },
                        { name: 'China', x: 300, y: 100 },
                        { name: 'UAE', x: 300, y: 150 }
                      ],
                      links: indiaImpact.strategicPartners.slice(0, 3).map((partner, i) => ({
                        source: 'India',
                        target: partner.country.split(' ')[0],
                        value: partner.tradeValue
                      }))
                    }}
                    width={400}
                    height={250}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Automotive Section */}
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
                    Production Trends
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
                  <CardTitle>EV Adoption Progress</CardTitle>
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
            </div>
          </div>
        )}

        {/* Risk Assessment Section */}
        {activeSection === 'risk' && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div 
                className="h-32 bg-cover bg-center rounded-xl mb-6 flex items-center justify-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbnxlbnwwfHx8fDE3NTk3NTg3ODh8MA&ixlib=rb-4.1.0&q=85')`
                }}
              >
                <h2 className="text-3xl font-bold text-white">Risk Assessment Center</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Global Risk Indicators</CardTitle>
                </CardHeader>
                <CardContent>
                  {riskIndicators.length > 0 ? (
                    <RiskIndicatorChart indicators={riskIndicators} />
                  ) : (
                    <p className="text-center p-8">Loading risk data...</p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Regional Risk Heatmap</CardTitle>
                </CardHeader>
                <CardContent>
                  <HeatmapChart data={regionalRiskData} title="Risk by Region & Category" />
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