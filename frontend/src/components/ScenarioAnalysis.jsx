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
  Truck
} from 'lucide-react';
import { GaugeChart, RadarChart, TreemapChart, NetworkGraph } from './EnhancedCharts';

const ScenarioAnalysis = ({ scenarios }) => {
  const [selectedScenario, setSelectedScenario] = useState(null);
  
  // Enhanced scenario data with detailed analysis
  const enhancedScenarios = scenarios.map(scenario => ({
    ...scenario,
    detailedAnalysis: {
      economicImpact: {
        gdpEffect: Math.random() * 4 - 2, // -2 to +2%
        tradeImpact: Math.random() * 6 - 3, // -3 to +3%
        inflationEffect: Math.random() * 2 - 1, // -1 to +1%
        unemploymentImpact: Math.random() * 2 - 1
      },
      affectedSectors: [
        { name: 'Technology', impact: Math.random() * 10, icon: Zap },
        { name: 'Manufacturing', impact: Math.random() * 10, icon: Factory },
        { name: 'Finance', impact: Math.random() * 10, icon: DollarSign },
        { name: 'Energy', impact: Math.random() * 10, icon: Building },
        { name: 'Transportation', impact: Math.random() * 10, icon: Truck },
        { name: 'Defense', impact: Math.random() * 10, icon: Shield }
      ],
      timelineEvents: [
        { date: '2024-Q4', event: 'Initial tensions escalate', probability: 80 },
        { date: '2025-Q1', event: 'Economic sanctions imposed', probability: 65 },
        { date: '2025-Q2', event: 'Supply chain disruptions peak', probability: 55 },
        { date: '2025-Q3', event: 'Diplomatic negotiations begin', probability: 40 },
        { date: '2025-Q4', event: 'Partial resolution achieved', probability: 25 }
      ],
      stakeholders: [
        { name: 'G7 Nations', influence: 0.9, stance: 'opposing' },
        { name: 'BRICS', influence: 0.7, stance: 'neutral' },
        { name: 'UN Security Council', influence: 0.6, stance: 'mediating' },
        { name: 'Multinational Corporations', influence: 0.8, stance: 'concerned' },
        { name: 'Regional Powers', influence: 0.5, stance: 'mixed' }
      ],
      cascadeEffects: [
        'Currency volatility in emerging markets',
        'Commodity price fluctuations',
        'Refugee and migration pressures', 
        'Cybersecurity threat elevation',
        'Climate cooperation disruption'
      ]
    }
  }));

  const getImpactColor = (impact) => {
    if (impact > 7) return 'text-red-600 bg-red-50';
    if (impact > 4) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  const getEconomicTrendIcon = (value) => {
    return value > 0 ? 
      <TrendingUp className="h-4 w-4 text-green-500" /> : 
      <TrendingDown className="h-4 w-4 text-red-500" />;
  };

  return (
    <div className="space-y-6">
      {/* Scenario Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {enhancedScenarios.map((scenario, index) => (
          <Card 
            key={scenario.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedScenario?.id === scenario.id ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => setSelectedScenario(scenario)}
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-base">{scenario.title}</CardTitle>
              <CardDescription>{scenario.region}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Risk Level</span>
                  <Badge className={
                    scenario.riskLevel > 8 ? 'bg-red-500' :
                    scenario.riskLevel > 6 ? 'bg-orange-500' : 'bg-yellow-500'
                  }>
                    {scenario.riskLevel}/10
                  </Badge>
                </div>
                <Progress value={scenario.riskLevel * 10} className="h-2" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Analysis for Selected Scenario */}
      {selectedScenario && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-6 w-6" />
                Detailed Analysis: {selectedScenario.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="economic" className="w-full">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="economic">Economic Impact</TabsTrigger>
                  <TabsTrigger value="sectors">Affected Sectors</TabsTrigger>
                  <TabsTrigger value="timeline">Timeline</TabsTrigger>
                  <TabsTrigger value="stakeholders">Stakeholders</TabsTrigger>
                  <TabsTrigger value="cascade">Cascade Effects</TabsTrigger>
                </TabsList>

                <TabsContent value="economic" className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Economic Indicators Impact</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <span className="text-sm font-medium">GDP Effect</span>
                            <div className="flex items-center gap-1">
                              {getEconomicTrendIcon(selectedScenario.detailedAnalysis.economicImpact.gdpEffect)}
                              <span className="font-bold">
                                {selectedScenario.detailedAnalysis.economicImpact.gdpEffect > 0 ? '+' : ''}
                                {selectedScenario.detailedAnalysis.economicImpact.gdpEffect.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <span className="text-sm font-medium">Trade Impact</span>
                            <div className="flex items-center gap-1">
                              {getEconomicTrendIcon(selectedScenario.detailedAnalysis.economicImpact.tradeImpact)}
                              <span className="font-bold">
                                {selectedScenario.detailedAnalysis.economicImpact.tradeImpact > 0 ? '+' : ''}
                                {selectedScenario.detailedAnalysis.economicImpact.tradeImpact.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <span className="text-sm font-medium">Inflation</span>
                            <div className="flex items-center gap-1">
                              {getEconomicTrendIcon(selectedScenario.detailedAnalysis.economicImpact.inflationEffect)}
                              <span className="font-bold">
                                {selectedScenario.detailedAnalysis.economicImpact.inflationEffect > 0 ? '+' : ''}
                                {selectedScenario.detailedAnalysis.economicImpact.inflationEffect.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                            <span className="text-sm font-medium">Unemployment</span>
                            <div className="flex items-center gap-1">
                              {getEconomicTrendIcon(selectedScenario.detailedAnalysis.economicImpact.unemploymentImpact)}
                              <span className="font-bold">
                                {selectedScenario.detailedAnalysis.economicImpact.unemploymentImpact > 0 ? '+' : ''}
                                {selectedScenario.detailedAnalysis.economicImpact.unemploymentImpact.toFixed(1)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Risk Assessment Radar</CardTitle>
                      </CardHeader>
                      <CardContent className="flex justify-center">
                        <RadarChart 
                          data={[
                            { label: 'Political', value: selectedScenario.riskLevel },
                            { label: 'Economic', value: Math.max(1, selectedScenario.riskLevel - 1) },
                            { label: 'Military', value: Math.max(1, selectedScenario.riskLevel + 0.5) },
                            { label: 'Social', value: Math.max(1, selectedScenario.riskLevel - 0.5) },
                            { label: 'Tech', value: Math.max(1, selectedScenario.riskLevel - 1.5) },
                            { label: 'Environmental', value: Math.max(1, selectedScenario.riskLevel - 2) }
                          ]}
                          size={280}
                        />
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="sectors">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Sector Impact Analysis</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {selectedScenario.detailedAnalysis.affectedSectors.map((sector, index) => {
                            const IconComponent = sector.icon;
                            return (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                <div className="flex items-center gap-3">
                                  <IconComponent className="h-5 w-5 text-blue-600" />
                                  <span className="font-medium">{sector.name}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <Progress value={sector.impact * 10} className="w-20 h-2" />
                                  <Badge className={getImpactColor(sector.impact)}>
                                    {sector.impact.toFixed(1)}
                                  </Badge>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Economic Distribution</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <TreemapChart 
                          data={selectedScenario.detailedAnalysis.affectedSectors.map(s => ({
                            name: s.name.slice(0, 4),
                            value: s.impact * 10
                          }))}
                          width={350}
                          height={250}
                        />
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="timeline">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Projected Timeline</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {selectedScenario.detailedAnalysis.timelineEvents.map((event, index) => (
                          <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                            <div className="flex flex-col items-center">
                              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                              {index < selectedScenario.detailedAnalysis.timelineEvents.length - 1 && (
                                <div className="w-0.5 h-12 bg-gray-300 mt-2"></div>
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-semibold text-blue-600">{event.date}</span>
                                <Badge variant="outline">{event.probability}% probability</Badge>
                              </div>
                              <p className="text-gray-700">{event.event}</p>
                              <Progress value={event.probability} className="w-full h-1 mt-2" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="stakeholders">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Key Stakeholders</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {selectedScenario.detailedAnalysis.stakeholders.map((stakeholder, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                              <div className="flex items-center gap-3">
                                <Users className="h-4 w-4 text-gray-600" />
                                <span className="font-medium">{stakeholder.name}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1">
                                  <span className="text-sm text-gray-500">Influence:</span>
                                  <GaugeChart 
                                    value={stakeholder.influence * 10} 
                                    max={10} 
                                    title="" 
                                    size={60}
                                  />
                                </div>
                                <Badge variant={
                                  stakeholder.stance === 'opposing' ? 'destructive' :
                                  stakeholder.stance === 'supporting' ? 'default' :
                                  stakeholder.stance === 'neutral' ? 'secondary' : 'outline'
                                }>
                                  {stakeholder.stance}
                                </Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Stakeholder Network</CardTitle>
                      </CardHeader>
                      <CardContent className="flex justify-center">
                        <NetworkGraph 
                          nodes={selectedScenario.detailedAnalysis.stakeholders.map((s, i) => ({
                            id: i,
                            name: s.name.split(' ')[0],
                            importance: s.influence
                          }))}
                          connections={[
                            { source: 0, target: 1, strength: 'moderate' },
                            { source: 1, target: 2, strength: 'weak' },
                            { source: 2, target: 3, strength: 'strong' },
                            { source: 3, target: 4, strength: 'moderate' },
                            { source: 0, target: 4, strength: 'weak' }
                          ]}
                          size={300}
                        />
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="cascade">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-orange-500" />
                        Cascade Effects & Secondary Impacts
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {selectedScenario.detailedAnalysis.cascadeEffects.map((effect, index) => (
                          <div key={index} className="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border-l-4 border-orange-500">
                            <div className="flex items-start gap-3">
                              <AlertTriangle className="h-5 w-5 text-orange-500 mt-0.5" />
                              <div>
                                <p className="font-medium text-gray-900">{effect}</p>
                                <p className="text-sm text-gray-600 mt-1">
                                  Likelihood: {60 + Math.random() * 40}%
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-semibold text-blue-900 mb-2">Mitigation Strategies</h4>
                        <ul className="space-y-1 text-sm text-blue-800">
                          <li>• Early warning systems and diplomatic engagement</li>
                          <li>• Economic diversification and supply chain resilience</li>
                          <li>• International cooperation and multilateral frameworks</li>
                          <li>• Strategic reserves and contingency planning</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ScenarioAnalysis;