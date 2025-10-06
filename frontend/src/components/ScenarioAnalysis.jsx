import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Target,
  Users,
  Building,
  Zap,
  Globe,
  DollarSign,
  Shield,
  Factory,
  Truck,
  ChevronRight,
  BarChart3,
  PieChart,
  Activity,
  Clock,
  MapPin
} from 'lucide-react';
import { GaugeChart, RadarChart, TreemapChart, NetworkGraph, LineChart, BarChart } from './EnhancedCharts';

const ScenarioAnalysis = ({ scenarios }) => {
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [activeAnalysis, setActiveAnalysis] = useState('overview');
  
  // Enhanced scenario data with comprehensive modeling
  const enhancedScenarios = scenarios.map(scenario => ({
    ...scenario,
    detailedAnalysis: {
      economicImpact: {
        gdpEffect: Math.random() * 4 - 2, // -2 to +2%
        tradeImpact: Math.random() * 6 - 3, // -3 to +3%
        inflationEffect: Math.random() * 2 - 1, // -1 to +1%
        unemploymentImpact: Math.random() * 2 - 1,
        marketVolatility: Math.random() * 8 + 2, // 2-10 volatility index
        currencyImpact: Math.random() * 10 - 5 // -5 to +5% currency change
      },
      affectedSectors: [
        { name: 'Technology', impact: Math.random() * 10, icon: Zap, marketCap: 2800, jobs: 12.5 },
        { name: 'Manufacturing', impact: Math.random() * 10, icon: Factory, marketCap: 1900, jobs: 28.3 },
        { name: 'Finance', impact: Math.random() * 10, icon: DollarSign, marketCap: 2100, jobs: 8.7 },
        { name: 'Energy', impact: Math.random() * 10, icon: Building, marketCap: 1600, jobs: 6.2 },
        { name: 'Transportation', impact: Math.random() * 10, icon: Truck, marketCap: 950, jobs: 15.8 },
        { name: 'Defense', impact: Math.random() * 10, icon: Shield, marketCap: 450, jobs: 3.1 },
        { name: 'Healthcare', impact: Math.random() * 10, icon: Users, marketCap: 1800, jobs: 19.2 },
        { name: 'Agriculture', impact: Math.random() * 10, icon: Globe, marketCap: 320, jobs: 22.1 }
      ],
      timelineEvents: [
        { date: '2024-Q4', event: 'Initial tensions escalate', probability: 80, impact: 'medium' },
        { date: '2025-Q1', event: 'Economic sanctions imposed', probability: 65, impact: 'high' },
        { date: '2025-Q2', event: 'Supply chain disruptions peak', probability: 55, impact: 'critical' },
        { date: '2025-Q3', event: 'Diplomatic negotiations begin', probability: 40, impact: 'positive' },
        { date: '2025-Q4', event: 'Partial resolution achieved', probability: 25, impact: 'positive' },
        { date: '2026-Q1', event: 'Trade normalization starts', probability: 20, impact: 'positive' },
        { date: '2026-Q2', event: 'Full diplomatic relations restored', probability: 15, impact: 'high' }
      ],
      stakeholders: [
        { name: 'G7 Nations', influence: 0.9, stance: 'opposing', economicPower: 8.5 },
        { name: 'BRICS', influence: 0.7, stance: 'neutral', economicPower: 7.2 },
        { name: 'UN Security Council', influence: 0.6, stance: 'mediating', economicPower: 5.8 },
        { name: 'Multinational Corporations', influence: 0.8, stance: 'concerned', economicPower: 9.1 },
        { name: 'Regional Powers', influence: 0.5, stance: 'mixed', economicPower: 6.4 },
        { name: 'International Banks', influence: 0.7, stance: 'cautious', economicPower: 8.8 },
        { name: 'Energy Cartels', influence: 0.6, stance: 'opportunistic', economicPower: 7.9 }
      ],
      cascadeEffects: [
        { effect: 'Currency volatility in emerging markets', probability: 85, severity: 'high' },
        { effect: 'Commodity price fluctuations', probability: 78, severity: 'medium' },
        { effect: 'Refugee and migration pressures', probability: 62, severity: 'high' },
        { effect: 'Cybersecurity threat elevation', probability: 91, severity: 'critical' },
        { effect: 'Climate cooperation disruption', probability: 45, severity: 'medium' },
        { effect: 'Supply chain reconfiguration', probability: 89, severity: 'high' },
        { effect: 'Technology transfer restrictions', probability: 73, severity: 'medium' }
      ],
      scenarioModeling: {
        bestCase: {
          name: 'Rapid Resolution',
          probability: 15,
          gdpImpact: +1.2,
          timeToResolution: '6 months',
          keyOutcomes: ['Diplomatic breakthrough', 'Trade normalization', 'Market recovery']
        },
        likelyCase: {
          name: 'Gradual De-escalation',
          probability: 55,
          gdpImpact: -0.8,
          timeToResolution: '18 months',
          keyOutcomes: ['Ongoing negotiations', 'Partial sanctions relief', 'Regional stability']
        },
        worstCase: {
          name: 'Prolonged Conflict',
          probability: 30,
          gdpImpact: -3.5,
          timeToResolution: '3+ years',
          keyOutcomes: ['Economic decoupling', 'Regional instability', 'Global recession']
        }
      },
      monthlyProjections: Array.from({ length: 24 }, (_, i) => ({
        month: `Month ${i + 1}`,
        riskLevel: Math.max(1, scenario.riskLevel + Math.sin(i * 0.5) * 2 + Math.random() * 1.5 - 0.75),
        economicImpact: Math.max(-5, Math.min(5, Math.sin(i * 0.3) * 3 + Math.random() * 2 - 1)),
        probability: Math.max(10, Math.min(90, 70 + Math.sin(i * 0.4) * 20 + Math.random() * 10 - 5))
      }))
    }
  }));

  const getImpactColor = (impact) => {
    if (impact > 7) return 'text-red-600 bg-red-50 border-red-200';
    if (impact > 4) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-green-600 bg-green-50 border-green-200';
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'positive': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getEconomicTrendIcon = (value) => {
    return value > 0 ? 
      <TrendingUp className="h-4 w-4 text-green-500" /> : 
      <TrendingDown className="h-4 w-4 text-red-500" />;
  };

  return (
    <div className="space-y-8">
      {/* Comprehensive Scenario Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {enhancedScenarios.map((scenario, index) => (
          <Card 
            key={scenario.id}
            className={`cursor-pointer transition-all hover:shadow-xl ${
              selectedScenario?.id === scenario.id ? 'ring-2 ring-blue-500 shadow-xl' : ''
            }`}
            onClick={() => setSelectedScenario(scenario)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between mb-2">
                <CardTitle className="text-base">{scenario.title}</CardTitle>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </div>
              <CardDescription className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {scenario.region}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Risk Assessment</span>
                  <Badge className={
                    scenario.riskLevel > 8 ? 'bg-red-500' :
                    scenario.riskLevel > 6 ? 'bg-orange-500' : 'bg-yellow-500'
                  }>
                    {scenario.riskLevel}/10
                  </Badge>
                </div>
                <Progress value={scenario.riskLevel * 10} className="h-3" />
                
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-gray-50 p-2 rounded">
                    <div className="font-medium">GDP Impact</div>
                    <div className="flex items-center gap-1">
                      {getEconomicTrendIcon(scenario.detailedAnalysis.economicImpact.gdpEffect)}
                      <span>{scenario.detailedAnalysis.economicImpact.gdpEffect.toFixed(1)}%</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-2 rounded">
                    <div className="font-medium">Trade Effect</div>
                    <div className="flex items-center gap-1">
                      {getEconomicTrendIcon(scenario.detailedAnalysis.economicImpact.tradeImpact)}
                      <span>{scenario.detailedAnalysis.economicImpact.tradeImpact.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Analysis for Selected Scenario */}
      {selectedScenario && (
        <div className="space-y-8">
          <Card className="border-2 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Target className="h-7 w-7 text-blue-600" />
                Deep Analysis: {selectedScenario.title}
              </CardTitle>
              <CardDescription className="text-lg">
                Comprehensive modeling and impact assessment for strategic decision making
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Analysis Navigation */}
          <div className="bg-white rounded-lg border p-4">
            <div className="flex gap-2 overflow-x-auto">
              {[
                { id: 'overview', label: 'Executive Overview', icon: Globe },
                { id: 'modeling', label: 'Scenario Modeling', icon: Target },
                { id: 'economic', label: 'Economic Analysis', icon: DollarSign },
                { id: 'sectors', label: 'Sector Impact', icon: Factory },
                { id: 'timeline', label: 'Timeline & Events', icon: Clock },
                { id: 'stakeholders', label: 'Stakeholder Analysis', icon: Users },
                { id: 'cascade', label: 'Cascade Effects', icon: Activity }
              ].map(({ id, label, icon: Icon }) => (
                <Button
                  key={id}
                  variant={activeAnalysis === id ? 'default' : 'outline'}
                  onClick={() => setActiveAnalysis(id)}
                  className="flex items-center gap-2 whitespace-nowrap"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Button>
              ))}
            </div>
          </div>

          {/* Executive Overview */}
          {activeAnalysis === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Risk Evolution Projection (24 months)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <LineChart 
                    data={selectedScenario.detailedAnalysis.monthlyProjections}
                    dataKeys={['riskLevel', 'probability']}
                    colors={['#ef4444', '#3b82f6']}
                    height={300}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Current Risk Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <GaugeChart 
                      value={selectedScenario.riskLevel} 
                      max={10} 
                      title="Overall Risk"
                      size={180}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-red-50 p-3 rounded border">
                      <div className="font-medium text-red-800">Volatility</div>
                      <div className="text-xl font-bold text-red-600">
                        {selectedScenario.detailedAnalysis.economicImpact.marketVolatility.toFixed(1)}
                      </div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded border">
                      <div className="font-medium text-blue-800">Currency Impact</div>
                      <div className="text-xl font-bold text-blue-600">
                        {selectedScenario.detailedAnalysis.economicImpact.currencyImpact > 0 ? '+' : ''}
                        {selectedScenario.detailedAnalysis.economicImpact.currencyImpact.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Scenario Modeling */}
          {activeAnalysis === 'modeling' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {Object.entries(selectedScenario.detailedAnalysis.scenarioModeling).map(([key, model]) => (
                  <Card key={key} className={`border-2 ${
                    key === 'bestCase' ? 'border-green-300 bg-green-50' :
                    key === 'worstCase' ? 'border-red-300 bg-red-50' : 'border-yellow-300 bg-yellow-50'
                  }`}>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        {model.name}
                        <Badge variant="outline" className="text-lg px-3 py-1">
                          {model.probability}%
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white p-3 rounded border">
                            <div className="text-sm text-gray-600">GDP Impact</div>
                            <div className="flex items-center gap-1">
                              {getEconomicTrendIcon(model.gdpImpact)}
                              <span className="font-bold text-lg">
                                {model.gdpImpact > 0 ? '+' : ''}{model.gdpImpact}%
                              </span>
                            </div>
                          </div>
                          <div className="bg-white p-3 rounded border">
                            <div className="text-sm text-gray-600">Timeline</div>
                            <div className="font-bold text-lg">{model.timeToResolution}</div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="text-sm font-medium text-gray-700 mb-2">Key Outcomes:</div>
                          <div className="space-y-1">
                            {model.keyOutcomes.map((outcome, i) => (
                              <div key={i} className="flex items-center gap-2 text-sm">
                                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                                {outcome}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Probability Distribution Over Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-4">Scenario Probability Evolution</h4>
                      <LineChart 
                        data={selectedScenario.detailedAnalysis.monthlyProjections.slice(0, 12)}
                        dataKeys={['probability']}
                        colors={['#8b5cf6']}
                        height={250}
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-4">Economic Impact Modeling</h4>
                      <BarChart 
                        data={[
                          { name: 'Best Case', value: Math.abs(selectedScenario.detailedAnalysis.scenarioModeling.bestCase.gdpImpact) },
                          { name: 'Likely Case', value: Math.abs(selectedScenario.detailedAnalysis.scenarioModeling.likelyCase.gdpImpact) },
                          { name: 'Worst Case', value: Math.abs(selectedScenario.detailedAnalysis.scenarioModeling.worstCase.gdpImpact) }
                        ]}
                        dataKey="value"
                        color="#f59e0b"
                        height={250}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Economic Analysis */}
          {activeAnalysis === 'economic' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5" />
                      Economic Indicators Impact
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(selectedScenario.detailedAnalysis.economicImpact).map(([key, value]) => (
                        <div key={key} className="p-4 bg-gray-50 rounded-lg border">
                          <div className="text-sm font-medium text-gray-600 mb-1">
                            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </div>
                          <div className="flex items-center gap-2">
                            {getEconomicTrendIcon(value)}
                            <span className="text-xl font-bold">
                              {value > 0 ? '+' : ''}{value.toFixed(1)}
                              {key.includes('Effect') || key.includes('Impact') ? '%' : ''}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Economic Impact Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <LineChart 
                      data={selectedScenario.detailedAnalysis.monthlyProjections.slice(0, 12)}
                      dataKeys={['economicImpact']}
                      colors={['#ef4444']}
                      height={250}
                    />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Multi-Dimensional Economic Assessment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-4 text-center">Economic Risk Radar</h4>
                      <div className="flex justify-center">
                        <RadarChart 
                          data={[
                            { label: 'GDP', value: Math.abs(selectedScenario.detailedAnalysis.economicImpact.gdpEffect) * 2 + 5 },
                            { label: 'Trade', value: Math.abs(selectedScenario.detailedAnalysis.economicImpact.tradeImpact) * 1.5 + 4 },
                            { label: 'Inflation', value: Math.abs(selectedScenario.detailedAnalysis.economicImpact.inflationEffect) * 3 + 6 },
                            { label: 'Employment', value: Math.abs(selectedScenario.detailedAnalysis.economicImpact.unemploymentImpact) * 2.5 + 5 },
                            { label: 'Currency', value: Math.abs(selectedScenario.detailedAnalysis.economicImpact.currencyImpact) * 0.8 + 4 },
                            { label: 'Markets', value: selectedScenario.detailedAnalysis.economicImpact.marketVolatility }
                          ]}
                          size={300}
                        />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-4">Key Economic Metrics</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span className="font-medium">Market Volatility Index</span>
                          <span className="text-xl font-bold text-orange-600">
                            {selectedScenario.detailedAnalysis.economicImpact.marketVolatility.toFixed(1)}/10
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span className="font-medium">Currency Risk Score</span>
                          <span className="text-xl font-bold text-blue-600">
                            {Math.abs(selectedScenario.detailedAnalysis.economicImpact.currencyImpact).toFixed(1)}/10
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span className="font-medium">Overall Economic Impact</span>
                          <span className="text-xl font-bold text-red-600">
                            {((Math.abs(selectedScenario.detailedAnalysis.economicImpact.gdpEffect) + 
                               Math.abs(selectedScenario.detailedAnalysis.economicImpact.tradeImpact)) / 2).toFixed(1)}/10
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Sector Impact Analysis */}
          {activeAnalysis === 'sectors' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Factory className="h-5 w-5" />
                      Sector Impact Assessment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedScenario.detailedAnalysis.affectedSectors.map((sector, index) => {
                        const IconComponent = sector.icon;
                        return (
                          <div key={index} className={`p-4 rounded-lg border-2 ${getImpactColor(sector.impact)}`}>
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <IconComponent className="h-6 w-6" />
                                <div>
                                  <div className="font-semibold">{sector.name}</div>
                                  <div className="text-sm opacity-75">Market Cap: ${sector.marketCap}B</div>
                                </div>
                              </div>
                              <Badge className={sector.impact > 7 ? 'bg-red-500' : 
                                             sector.impact > 4 ? 'bg-yellow-500' : 'bg-green-500'}>
                                {sector.impact.toFixed(1)}/10
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div>
                                <div className="opacity-75">Jobs Affected</div>
                                <div className="font-bold">{sector.jobs}M</div>
                              </div>
                              <div>
                                <div className="opacity-75">Risk Level</div>
                                <Progress value={sector.impact * 10} className="w-full h-2 mt-1" />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Economic Distribution by Sector</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <TreemapChart 
                      data={selectedScenario.detailedAnalysis.affectedSectors.map(s => ({
                        name: s.name.slice(0, 6),
                        value: s.marketCap
                      }))}
                      width={400}
                      height={300}
                    />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Sector Impact Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <BarChart 
                    data={selectedScenario.detailedAnalysis.affectedSectors}
                    dataKey="impact"
                    color="#3b82f6"
                    height={300}
                  />
                </CardContent>
              </Card>
            </div>
          )}

          {/* Timeline & Events */}
          {activeAnalysis === 'timeline' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Projected Event Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {selectedScenario.detailedAnalysis.timelineEvents.map((event, index) => (
                      <div key={index} className="flex items-start gap-6 p-6 bg-gray-50 rounded-lg border-l-4 border-l-blue-500">
                        <div className="flex flex-col items-center">
                          <div className={`w-4 h-4 rounded-full ${getSeverityColor(event.impact)}`}></div>
                          {index < selectedScenario.detailedAnalysis.timelineEvents.length - 1 && (
                            <div className="w-0.5 h-16 bg-gray-300 mt-3"></div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-bold text-blue-600 text-lg">{event.date}</span>
                            <div className="flex items-center gap-3">
                              <Badge variant="outline" className="text-sm">
                                {event.probability}% probability
                              </Badge>
                              <Badge className={getSeverityColor(event.impact)}>
                                {event.impact}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-gray-800 text-lg mb-3">{event.event}</p>
                          <div className="flex items-center gap-3">
                            <Progress value={event.probability} className="flex-1 h-2" />
                            <span className="text-sm font-medium">{event.probability}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Event Probability Evolution</CardTitle>
                </CardHeader>
                <CardContent>
                  <LineChart 
                    data={selectedScenario.detailedAnalysis.timelineEvents.map((event, i) => ({
                      event: event.date,
                      probability: event.probability,
                      index: i + 1
                    }))}
                    dataKeys={['probability']}
                    colors={['#8b5cf6']}
                    height={300}
                  />
                </CardContent>
              </Card>
            </div>
          )}

          {/* Stakeholder Analysis */}
          {activeAnalysis === 'stakeholders' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Key Stakeholder Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {selectedScenario.detailedAnalysis.stakeholders.map((stakeholder, index) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg border">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <Users className="h-5 w-5 text-blue-600" />
                              <div>
                                <div className="font-semibold">{stakeholder.name}</div>
                                <div className="text-sm text-gray-600">Economic Power: {stakeholder.economicPower}/10</div>
                              </div>
                            </div>
                            <Badge variant={
                              stakeholder.stance === 'opposing' ? 'destructive' :
                              stakeholder.stance === 'supporting' ? 'default' :
                              stakeholder.stance === 'neutral' ? 'secondary' : 'outline'
                            }>
                              {stakeholder.stance}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <div className="text-xs text-gray-600 mb-1">Influence Level</div>
                              <Progress value={stakeholder.influence * 100} className="h-2" />
                              <div className="text-xs text-gray-500 mt-1">{(stakeholder.influence * 100).toFixed(0)}%</div>
                            </div>
                            <div>
                              <div className="text-xs text-gray-600 mb-1">Economic Power</div>
                              <Progress value={stakeholder.economicPower * 10} className="h-2" />
                              <div className="text-xs text-gray-500 mt-1">{stakeholder.economicPower}/10</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Stakeholder Influence Network</CardTitle>
                  </CardHeader>
                  <CardContent className="flex justify-center">
                    <NetworkGraph 
                      nodes={selectedScenario.detailedAnalysis.stakeholders.slice(0, 6).map((s, i) => ({
                        id: i,
                        name: s.name.split(' ')[0],
                        importance: s.influence
                      }))}
                      connections={[
                        { source: 0, target: 1, strength: 'moderate' },
                        { source: 1, target: 2, strength: 'weak' },
                        { source: 2, target: 3, strength: 'strong' },
                        { source: 3, target: 4, strength: 'moderate' },
                        { source: 0, target: 4, strength: 'weak' },
                        { source: 1, target: 5, strength: 'strong' }
                      ]}
                      size={350}
                    />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Stakeholder Power Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <BarChart 
                    data={selectedScenario.detailedAnalysis.stakeholders.map(s => ({
                      name: s.name.split(' ')[0],
                      value: s.economicPower
                    }))}
                    dataKey="value"
                    color="#10b981"
                    height={250}
                  />
                </CardContent>
              </Card>
            </div>
          )}

          {/* Cascade Effects */}
          {activeAnalysis === 'cascade' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-orange-500" />
                    Cascade Effects & Secondary Impacts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedScenario.detailedAnalysis.cascadeEffects.map((effect, index) => (
                      <div key={index} className={`p-6 rounded-lg border-2 ${
                        effect.severity === 'critical' ? 'bg-red-50 border-red-300' :
                        effect.severity === 'high' ? 'bg-orange-50 border-orange-300' :
                        'bg-yellow-50 border-yellow-300'
                      }`}>
                        <div className="flex items-start gap-4">
                          <AlertTriangle className={`h-6 w-6 mt-1 ${
                            effect.severity === 'critical' ? 'text-red-500' :
                            effect.severity === 'high' ? 'text-orange-500' :
                            'text-yellow-500'
                          }`} />
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-2">{effect.effect}</h4>
                            <div className="grid grid-cols-2 gap-3 mb-3">
                              <div>
                                <div className="text-xs text-gray-600 mb-1">Probability</div>
                                <div className="font-bold text-lg">{effect.probability}%</div>
                                <Progress value={effect.probability} className="h-1.5 mt-1" />
                              </div>
                              <div>
                                <div className="text-xs text-gray-600 mb-1">Severity</div>
                                <Badge className={
                                  effect.severity === 'critical' ? 'bg-red-500' :
                                  effect.severity === 'high' ? 'bg-orange-500' :
                                  'bg-yellow-500'
                                }>
                                  {effect.severity}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Cascade Effect Probability</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <BarChart 
                      data={selectedScenario.detailedAnalysis.cascadeEffects.map(e => ({
                        name: e.effect.split(' ').slice(0, 2).join(' '),
                        value: e.probability
                      }))}
                      dataKey="value"
                      color="#ef4444"
                      height={300}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Risk Mitigation Strategies</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          Immediate Actions
                        </h4>
                        <ul className="space-y-1 text-sm text-blue-800">
                          <li>• Activate crisis management protocols</li>
                          <li>• Establish emergency communication channels</li>
                          <li>• Deploy rapid response teams</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                        <h4 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                          <Target className="h-4 w-4" />
                          Medium-term Strategies
                        </h4>
                        <ul className="space-y-1 text-sm text-green-800">
                          <li>• Diversify supply chains and partnerships</li>
                          <li>• Strengthen international cooperation frameworks</li>
                          <li>• Develop alternative economic mechanisms</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <h4 className="font-semibold text-purple-900 mb-2 flex items-center gap-2">
                          <Globe className="h-4 w-4" />
                          Long-term Planning
                        </h4>
                        <ul className="space-y-1 text-sm text-purple-800">
                          <li>• Build resilient global governance systems</li>
                          <li>• Invest in conflict prevention mechanisms</li>
                          <li>• Create adaptive policy frameworks</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ScenarioAnalysis;