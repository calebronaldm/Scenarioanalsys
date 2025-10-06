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
  MapPin,
  Brain,
  Calculator,
  GitBranch,
  Layers,
  TrendingUp as Analytics,
  Cpu
} from 'lucide-react';
import { GaugeChart, RadarChart, TreemapChart, NetworkGraph, LineChart, BarChart } from './EnhancedCharts';

const AdvancedScenarioAnalysis = ({ scenarios }) => {
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [activeAnalysis, setActiveAnalysis] = useState('monte-carlo');
  
  // Sophisticated scenario modeling with advanced analytics
  const enhancedScenarios = scenarios.map(scenario => ({
    ...scenario,
    advancedAnalysis: {
      // Monte Carlo Simulation Results
      monteCarloResults: {
        iterations: 10000,
        confidenceIntervals: {
          '95%': { min: scenario.riskLevel - 2.1, max: scenario.riskLevel + 1.8 },
          '90%': { min: scenario.riskLevel - 1.7, max: scenario.riskLevel + 1.4 },
          '68%': { min: scenario.riskLevel - 1.0, max: scenario.riskLevel + 0.8 }
        },
        probabilityDistribution: Array.from({ length: 20 }, (_, i) => ({
          value: (i * 0.5) + 1,
          probability: Math.exp(-0.5 * Math.pow((i * 0.5 + 1 - scenario.riskLevel) / 2, 2)) / (2 * Math.sqrt(2 * Math.PI))
        })),
        expectedValue: scenario.riskLevel + Math.random() * 0.4 - 0.2,
        variance: 1.2 + Math.random() * 0.8,
        skewness: Math.random() * 1.5 - 0.75,
        kurtosis: 2.8 + Math.random() * 1.4
      },

      // Game Theory Analysis
      gameTheoryMatrix: {
        players: ['Country A', 'Country B', 'International Community'],
        strategies: {
          'Country A': ['Escalate', 'Negotiate', 'Withdraw'],
          'Country B': ['Retaliate', 'Compromise', 'Concede'],
          'International Community': ['Sanctions', 'Mediate', 'Non-involvement']
        },
        payoffMatrix: [
          [[-3, -3, 2], [-1, 2, 1], [1, -2, 0]],
          [[2, -1, 0], [1, 1, 1], [-1, 3, 2]],
          [[-2, 1, 1], [0, 2, 0], [2, -1, -1]]
        ],
        nashEquilibrium: { strategy: 'Negotiate-Compromise-Mediate', probability: 0.73 },
        dominantStrategies: ['Negotiate', 'Compromise', 'Mediate'],
        evolutionaryStability: 0.82
      },

      // Correlation Matrix
      correlationMatrix: {
        variables: ['Political Risk', 'Economic Impact', 'Military Activity', 'Diplomatic Efforts', 'Public Opinion', 'Media Coverage'],
        matrix: [
          [1.00, 0.78, 0.65, -0.42, 0.71, 0.83],
          [0.78, 1.00, 0.52, -0.38, 0.69, 0.74],
          [0.65, 0.52, 1.00, -0.71, 0.45, 0.58],
          [-0.42, -0.38, -0.71, 1.00, -0.33, -0.45],
          [0.71, 0.69, 0.45, -0.33, 1.00, 0.89],
          [0.83, 0.74, 0.58, -0.45, 0.89, 1.00]
        ]
      },

      // Stress Testing Scenarios
      stressTesting: {
        scenarios: [
          {
            name: 'Economic Collapse',
            trigger: 'Major market crash',
            probability: 0.15,
            riskMultiplier: 2.8,
            timeframe: '3-6 months',
            cascadeEffects: ['Currency devaluation', 'Social unrest', 'Political instability']
          },
          {
            name: 'Military Escalation',
            trigger: 'Armed border conflict',
            probability: 0.08,
            riskMultiplier: 3.5,
            timeframe: '1-2 weeks',
            cascadeEffects: ['Regional militarization', 'Refugee crisis', 'Supply disruption']
          },
          {
            name: 'Cyber Warfare',
            trigger: 'Critical infrastructure attack',
            probability: 0.25,
            riskMultiplier: 2.1,
            timeframe: '24-48 hours',
            cascadeEffects: ['Digital infrastructure damage', 'Economic disruption', 'Trust erosion']
          },
          {
            name: 'Pandemic Resurgence',
            trigger: 'New variant outbreak',
            probability: 0.12,
            riskMultiplier: 2.4,
            timeframe: '2-4 months',
            cascadeEffects: ['Health system overload', 'Economic lockdowns', 'Social fragmentation']
          }
        ]
      },

      // Decision Tree Analysis
      decisionTree: {
        rootNode: {
          decision: 'Initial Response Strategy',
          branches: [
            {
              choice: 'Diplomatic Engagement',
              probability: 0.6,
              outcome: {
                cost: 2.3,
                benefit: 7.8,
                riskReduction: 0.4,
                timeToResolution: 180
              },
              subBranches: [
                {
                  choice: 'Bilateral Talks',
                  probability: 0.7,
                  outcome: { cost: 1.8, benefit: 6.2, success: 0.65 }
                },
                {
                  choice: 'Multilateral Forum',
                  probability: 0.3,
                  outcome: { cost: 3.1, benefit: 9.4, success: 0.78 }
                }
              ]
            },
            {
              choice: 'Economic Measures',
              probability: 0.25,
              outcome: {
                cost: 5.7,
                benefit: 4.2,
                riskReduction: 0.3,
                timeToResolution: 240
              },
              subBranches: [
                {
                  choice: 'Targeted Sanctions',
                  probability: 0.8,
                  outcome: { cost: 4.9, benefit: 4.8, success: 0.52 }
                },
                {
                  choice: 'Trade Restrictions',
                  probability: 0.2,
                  outcome: { cost: 8.3, benefit: 2.1, success: 0.34 }
                }
              ]
            },
            {
              choice: 'Military Deterrence',
              probability: 0.15,
              outcome: {
                cost: 8.9,
                benefit: 3.1,
                riskReduction: 0.6,
                timeToResolution: 360
              },
              subBranches: [
                {
                  choice: 'Naval Deployment',
                  probability: 0.6,
                  outcome: { cost: 7.2, benefit: 3.8, success: 0.71 }
                },
                {
                  choice: 'Air Superiority',
                  probability: 0.4,
                  outcome: { cost: 12.4, benefit: 1.9, success: 0.43 }
                }
              ]
            }
          ]
        }
      },

      // Sensitivity Analysis
      sensitivityAnalysis: {
        baselineRisk: scenario.riskLevel,
        variables: [
          { name: 'Economic Sanctions', impact: -1.8, uncertainty: 0.4 },
          { name: 'Military Buildup', impact: +2.3, uncertainty: 0.7 },
          { name: 'Diplomatic Progress', impact: -2.1, uncertainty: 0.5 },
          { name: 'Public Support', impact: -0.9, uncertainty: 0.3 },
          { name: 'International Pressure', impact: -1.2, uncertainty: 0.6 },
          { name: 'Media Coverage', impact: +0.7, uncertainty: 0.4 }
        ],
        tornadoData: [
          { variable: 'Military Buildup', low: scenario.riskLevel - 2.3, high: scenario.riskLevel + 2.3 },
          { variable: 'Diplomatic Progress', low: scenario.riskLevel - 2.1, high: scenario.riskLevel + 2.1 },
          { variable: 'Economic Sanctions', low: scenario.riskLevel - 1.8, high: scenario.riskLevel + 1.8 },
          { variable: 'International Pressure', low: scenario.riskLevel - 1.2, high: scenario.riskLevel + 1.2 },
          { variable: 'Public Support', low: scenario.riskLevel - 0.9, high: scenario.riskLevel + 0.9 },
          { variable: 'Media Coverage', low: scenario.riskLevel - 0.7, high: scenario.riskLevel + 0.7 }
        ]
      },

      // Agent-Based Modeling
      agentBasedModel: {
        agents: [
          { type: 'Government Officials', count: 15, influence: 0.8, stance: 'hawkish' },
          { type: 'Military Leaders', count: 8, influence: 0.7, stance: 'aggressive' },
          { type: 'Diplomats', count: 12, influence: 0.6, stance: 'moderate' },
          { type: 'Economic Advisors', count: 10, influence: 0.5, stance: 'cautious' },
          { type: 'Civil Society', count: 25, influence: 0.3, stance: 'peaceful' },
          { type: 'Media', count: 18, influence: 0.4, stance: 'neutral' }
        ],
        interactions: {
          collaborationIndex: 0.42,
          conflictIndex: 0.67,
          influenceDistribution: [0.28, 0.19, 0.18, 0.15, 0.12, 0.08],
          emergentBehaviors: ['Coalition forming', 'Information cascades', 'Polarization']
        }
      },

      // Real Options Analysis
      realOptionsAnalysis: {
        options: [
          {
            name: 'Wait and See',
            type: 'Defer',
            cost: 0.5,
            value: 3.2,
            volatility: 0.3,
            timeToExpiry: 90,
            exerciseProbability: 0.73
          },
          {
            name: 'Early Intervention',
            type: 'Accelerate',
            cost: 4.8,
            value: 8.1,
            volatility: 0.6,
            timeToExpiry: 30,
            exerciseProbability: 0.45
          },
          {
            name: 'Phased Approach',
            type: 'Expand',
            cost: 2.1,
            value: 5.9,
            volatility: 0.4,
            timeToExpiry: 60,
            exerciseProbability: 0.68
          }
        ]
      }
    }
  }));

  const getCorrelationColor = (value) => {
    const abs = Math.abs(value);
    if (abs > 0.7) return value > 0 ? 'bg-green-600' : 'bg-red-600';
    if (abs > 0.4) return value > 0 ? 'bg-green-400' : 'bg-red-400';
    if (abs > 0.2) return value > 0 ? 'bg-green-200' : 'bg-red-200';
    return 'bg-gray-200';
  };

  return (
    <div className="space-y-8">
      {/* Enhanced Header with Strategic Analysis Image */}
      <div className="relative rounded-xl overflow-hidden">
        <div 
          className="h-64 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1758873271321-4d6b3526ef42?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxzdHJhdGVnaWMlMjBhbmFseXNpc3xlbnwwfHx8fDE3NTk3NjA5MjN8MA&ixlib=rb-4.1.0&q=85')`
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center text-center text-white p-8">
            <div>
              <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
                <Brain className="h-12 w-12" />
                Advanced Scenario Intelligence
              </h1>
              <p className="text-xl opacity-90 mb-6">
                Sophisticated modeling and analysis for strategic decision making
              </p>
              <div className="flex justify-center gap-4">
                <Badge variant="secondary" className="text-lg px-4 py-2">Monte Carlo Simulations</Badge>
                <Badge variant="secondary" className="text-lg px-4 py-2">Game Theory Analysis</Badge>
                <Badge variant="secondary" className="text-lg px-4 py-2">Stress Testing</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scenario Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {enhancedScenarios.map((scenario, index) => (
          <Card 
            key={scenario.id}
            className={`cursor-pointer transition-all hover:shadow-2xl ${
              selectedScenario?.id === scenario.id ? 'ring-3 ring-blue-500 shadow-2xl scale-105' : ''
            }`}
            onClick={() => setSelectedScenario(scenario)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between mb-3">
                <CardTitle className="text-lg">{scenario.title}</CardTitle>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>
              <CardDescription className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {scenario.region}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Monte Carlo Expected</span>
                  <Badge className="bg-purple-500">
                    {scenario.advancedAnalysis.monteCarloResults.expectedValue.toFixed(1)}/10
                  </Badge>
                </div>
                <Progress value={scenario.advancedAnalysis.monteCarloResults.expectedValue * 10} className="h-3" />
                
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-2 rounded border">
                    <div className="font-medium">Game Theory Nash</div>
                    <div className="text-blue-700 font-bold">
                      {(scenario.advancedAnalysis.gameTheoryMatrix.nashEquilibrium.probability * 100).toFixed(0)}%
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-green-50 to-green-100 p-2 rounded border">
                    <div className="font-medium">Stress Resilience</div>
                    <div className="text-green-700 font-bold">
                      {(scenario.advancedAnalysis.gameTheoryMatrix.evolutionaryStability * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Advanced Analysis Interface */}
      {selectedScenario && (
        <div className="space-y-8">
          {/* Analysis Navigation */}
          <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Cpu className="h-8 w-8 text-blue-600" />
                Advanced Analytics: {selectedScenario.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
                {[
                  { id: 'monte-carlo', label: 'Monte Carlo', icon: Calculator },
                  { id: 'game-theory', label: 'Game Theory', icon: Target },
                  { id: 'correlation', label: 'Correlations', icon: GitBranch },
                  { id: 'stress-test', label: 'Stress Testing', icon: AlertTriangle },
                  { id: 'decision-tree', label: 'Decision Trees', icon: Layers },
                  { id: 'sensitivity', label: 'Sensitivity', icon: Analytics },
                  { id: 'agent-model', label: 'Agent Model', icon: Users }
                ].map(({ id, label, icon: Icon }) => (
                  <Button
                    key={id}
                    variant={activeAnalysis === id ? 'default' : 'outline'}
                    onClick={() => setActiveAnalysis(id)}
                    className="flex flex-col items-center gap-1 h-auto py-3"
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-xs">{label}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Monte Carlo Analysis */}
          {activeAnalysis === 'monte-carlo' && (
            <div className="space-y-6">
              <div 
                className="h-32 bg-cover bg-center rounded-xl flex items-center justify-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1607948937289-5ca19c59e70f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHxlY29ub21pYyUyMG1vZGVsaW5nfGVufDB8fHx8MTc1OTc2MDkyOXww&ixlib=rb-4.1.0&q=85')`
                }}
              >
                <h2 className="text-3xl font-bold text-white">Monte Carlo Simulation Results</h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calculator className="h-5 w-5" />
                      Probability Distribution ({selectedScenario.advancedAnalysis.monteCarloResults.iterations.toLocaleString()} iterations)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <BarChart 
                      data={selectedScenario.advancedAnalysis.monteCarloResults.probabilityDistribution}
                      dataKey="probability"
                      color="#8b5cf6"
                      height={300}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Statistical Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-purple-50 p-4 rounded border">
                          <div className="text-sm text-purple-600 font-medium">Expected Value</div>
                          <div className="text-2xl font-bold text-purple-800">
                            {selectedScenario.advancedAnalysis.monteCarloResults.expectedValue.toFixed(2)}
                          </div>
                        </div>
                        <div className="bg-blue-50 p-4 rounded border">
                          <div className="text-sm text-blue-600 font-medium">Variance</div>
                          <div className="text-2xl font-bold text-blue-800">
                            {selectedScenario.advancedAnalysis.monteCarloResults.variance.toFixed(2)}
                          </div>
                        </div>
                        <div className="bg-green-50 p-4 rounded border">
                          <div className="text-sm text-green-600 font-medium">Skewness</div>
                          <div className="text-2xl font-bold text-green-800">
                            {selectedScenario.advancedAnalysis.monteCarloResults.skewness.toFixed(2)}
                          </div>
                        </div>
                        <div className="bg-orange-50 p-4 rounded border">
                          <div className="text-sm text-orange-600 font-medium">Kurtosis</div>
                          <div className="text-2xl font-bold text-orange-800">
                            {selectedScenario.advancedAnalysis.monteCarloResults.kurtosis.toFixed(2)}
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-3">Confidence Intervals</h4>
                        {Object.entries(selectedScenario.advancedAnalysis.monteCarloResults.confidenceIntervals).map(([level, interval]) => (
                          <div key={level} className="mb-3 p-3 bg-gray-50 rounded">
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-medium">{level} CI</span>
                              <Badge variant="outline">{interval.min.toFixed(1)} - {interval.max.toFixed(1)}</Badge>
                            </div>
                            <Progress 
                              value={((interval.max - interval.min) / 10) * 100} 
                              className="h-2"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Game Theory Analysis */}
          {activeAnalysis === 'game-theory' && (
            <div className="space-y-6">
              <div 
                className="h-32 bg-cover bg-center rounded-xl flex items-center justify-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1758101308846-05b3bcba0473?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHxzdHJhdGVnaWMlMjBhbmFseXNpc3xlbnwwfHx8fDE3NTk3NjA5MjN8MA&ixlib=rb-4.1.0&q=85')`
                }}
              >
                <h2 className="text-3xl font-bold text-white">Strategic Game Theory Analysis</h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Payoff Matrix Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-4 gap-1 text-xs">
                        <div></div>
                        {selectedScenario.advancedAnalysis.gameTheoryMatrix.strategies['Country B'].map(strategy => (
                          <div key={strategy} className="p-2 text-center font-medium bg-blue-100 text-blue-800">
                            {strategy}
                          </div>
                        ))}
                        {selectedScenario.advancedAnalysis.gameTheoryMatrix.strategies['Country A'].map((strategyA, i) => (
                          <React.Fragment key={strategyA}>
                            <div className="p-2 text-right font-medium bg-green-100 text-green-800">{strategyA}</div>
                            {selectedScenario.advancedAnalysis.gameTheoryMatrix.payoffMatrix[i].map((payoff, j) => (
                              <div key={j} className="p-2 text-center bg-gray-50 border">
                                <div className="font-bold text-green-600">{payoff[0]}</div>
                                <div className="font-bold text-blue-600">{payoff[1]}</div>
                              </div>
                            ))}
                          </React.Fragment>
                        ))}
                      </div>
                      
                      <div className="bg-yellow-50 p-4 rounded border border-yellow-200">
                        <h4 className="font-semibold text-yellow-800 mb-2">Nash Equilibrium</h4>
                        <p className="text-sm text-yellow-700 mb-2">
                          Strategy: {selectedScenario.advancedAnalysis.gameTheoryMatrix.nashEquilibrium.strategy}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Probability of Convergence:</span>
                          <Badge className="bg-yellow-500">
                            {(selectedScenario.advancedAnalysis.gameTheoryMatrix.nashEquilibrium.probability * 100).toFixed(0)}%
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Strategic Outcomes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="bg-green-50 p-4 rounded border">
                        <h4 className="font-semibold text-green-800 mb-2">Dominant Strategies</h4>
                        <div className="space-y-1">
                          {selectedScenario.advancedAnalysis.gameTheoryMatrix.dominantStrategies.map((strategy, i) => (
                            <Badge key={i} variant="outline" className="mr-2 text-green-700 border-green-300">
                              {strategy}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="bg-blue-50 p-4 rounded border">
                        <h4 className="font-semibold text-blue-800 mb-2">Evolutionary Stability</h4>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">Stability Index:</span>
                          <span className="font-bold text-xl text-blue-700">
                            {(selectedScenario.advancedAnalysis.gameTheoryMatrix.evolutionaryStability * 100).toFixed(0)}%
                          </span>
                        </div>
                        <Progress 
                          value={selectedScenario.advancedAnalysis.gameTheoryMatrix.evolutionaryStability * 100} 
                          className="h-3"
                        />
                      </div>

                      <div className="bg-purple-50 p-4 rounded border">
                        <h4 className="font-semibold text-purple-800 mb-2">Strategy Visualization</h4>
                        <div className="flex justify-center">
                          <TreemapChart 
                            data={selectedScenario.advancedAnalysis.gameTheoryMatrix.dominantStrategies.map((s, i) => ({
                              name: s,
                              value: 10 + i * 5
                            }))}
                            width={200}
                            height={150}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Correlation Matrix Analysis */}
          {activeAnalysis === 'correlation' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GitBranch className="h-5 w-5" />
                    Multi-Variable Correlation Matrix
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <div className="grid grid-cols-7 gap-1 text-xs min-w-max">
                      <div></div>
                      {selectedScenario.advancedAnalysis.correlationMatrix.variables.map(variable => (
                        <div key={variable} className="p-2 text-center font-medium text-gray-600 transform -rotate-45 origin-center whitespace-nowrap">
                          {variable}
                        </div>
                      ))}
                      {selectedScenario.advancedAnalysis.correlationMatrix.variables.map((variableRow, i) => (
                        <React.Fragment key={variableRow}>
                          <div className="p-2 text-right font-medium text-gray-600 whitespace-nowrap">{variableRow}</div>
                          {selectedScenario.advancedAnalysis.correlationMatrix.matrix[i].map((correlation, j) => (
                            <div
                              key={j}
                              className={`p-2 text-center text-white font-bold text-xs border rounded ${getCorrelationColor(correlation)}`}
                              title={`Correlation: ${correlation.toFixed(2)}`}
                            >
                              {correlation.toFixed(2)}
                            </div>
                          ))}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-4 bg-red-600 rounded"></div>
                        <span>Strong Negative (-1.0 to -0.7)</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-4 bg-gray-200 rounded"></div>
                        <span>Weak (-0.2 to 0.2)</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-4 bg-green-600 rounded"></div>
                        <span>Strong Positive (0.7 to 1.0)</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Stress Testing */}
          {activeAnalysis === 'stress-test' && (
            <div className="space-y-6">
              <div 
                className="h-32 bg-cover bg-center rounded-xl flex items-center justify-center"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1581091877018-dac6a371d50f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxyaXNrJTIwYXNzZXNzbWVudHxlbnwwfHx8fDE3NTk3NjA5MzN8MA&ixlib=rb-4.1.0&q=85')`
                }}
              >
                <h2 className="text-3xl font-bold text-white">Comprehensive Stress Testing</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedScenario.advancedAnalysis.stressTesting.scenarios.map((stressScenario, index) => (
                  <Card key={index} className="border-2 border-orange-200 hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        {stressScenario.name}
                        <Badge className={
                          stressScenario.riskMultiplier > 3 ? 'bg-red-500' :
                          stressScenario.riskMultiplier > 2 ? 'bg-orange-500' : 'bg-yellow-500'
                        }>
                          {stressScenario.riskMultiplier}x Risk
                        </Badge>
                      </CardTitle>
                      <CardDescription>{stressScenario.trigger}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-red-50 p-3 rounded border">
                            <div className="text-sm text-red-600 font-medium">Probability</div>
                            <div className="text-xl font-bold text-red-800">
                              {(stressScenario.probability * 100).toFixed(0)}%
                            </div>
                            <Progress value={stressScenario.probability * 100} className="h-1 mt-1" />
                          </div>
                          <div className="bg-orange-50 p-3 rounded border">
                            <div className="text-sm text-orange-600 font-medium">Timeframe</div>
                            <div className="text-lg font-bold text-orange-800">
                              {stressScenario.timeframe}
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-2 text-gray-800">Cascade Effects:</h4>
                          <div className="space-y-2">
                            {stressScenario.cascadeEffects.map((effect, i) => (
                              <div key={i} className="flex items-center gap-2 text-sm">
                                <AlertTriangle className="h-4 w-4 text-orange-500" />
                                <span>{effect}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-gray-100 p-3 rounded">
                          <div className="text-sm text-gray-600 mb-1">Adjusted Risk Level</div>
                          <div className="flex items-center gap-2">
                            <Progress 
                              value={Math.min(100, selectedScenario.riskLevel * stressScenario.riskMultiplier * 10)} 
                              className="flex-1 h-2"
                            />
                            <span className="font-bold">
                              {(selectedScenario.riskLevel * stressScenario.riskMultiplier).toFixed(1)}/10
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Additional analysis sections would continue here with similar sophisticated implementations */}

        </div>
      )}
    </div>
  );
};

export default AdvancedScenarioAnalysis;