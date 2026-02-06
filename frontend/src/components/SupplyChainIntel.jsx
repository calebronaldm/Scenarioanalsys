import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import {
  Truck,
  AlertTriangle,
  Globe,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Package,
  MapPin,
  Clock,
  Shield,
  BarChart3,
  Loader2,
  Anchor,
  Fuel,
} from 'lucide-react';
import { LineChart, BarChart } from './Charts';

const SupplyChainIntel = ({ supplyChainData, loading }) => {
  const [selectedDisruption, setSelectedDisruption] = useState(null);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
        <span className="ml-3 text-xl">Loading supply chain intelligence...</span>
      </div>
    );
  }

  const health = supplyChainData?.supplyChainHealth || {};
  const disruptions = supplyChainData?.disruptions || [];
  const commodities = supplyChainData?.commodityPrices || [];
  const logistics = supplyChainData?.logisticsIndex || [];
  const supplierRisk = supplyChainData?.supplierRiskMap || [];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getSeverityBorder = (severity) => {
    switch (severity) {
      case 'critical': return 'border-l-red-500';
      case 'high': return 'border-l-orange-500';
      case 'medium': return 'border-l-yellow-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-500';
    }
  };

  const getHealthColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthBg = (score) => {
    if (score >= 80) return 'from-green-50 to-green-100 border-green-200';
    if (score >= 60) return 'from-yellow-50 to-yellow-100 border-yellow-200';
    return 'from-red-50 to-red-100 border-red-200';
  };

  return (
    <div className="space-y-6">
      {/* Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className={`bg-gradient-to-br ${getHealthBg(health.overallScore)} md:col-span-2`}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Supply Chain Health</p>
                <p className={`text-4xl font-bold ${getHealthColor(health.overallScore)}`}>
                  {health.overallScore}/100
                </p>
                <p className="text-sm mt-1">{health.label}</p>
              </div>
              <div className="w-20 h-20 relative">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                  <circle
                    cx="50" cy="50" r="40" fill="none"
                    stroke={health.overallScore >= 80 ? '#22c55e' : health.overallScore >= 60 ? '#eab308' : '#ef4444'}
                    strokeWidth="8"
                    strokeDasharray={`${(health.overallScore / 100) * 251} 251`}
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                  />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-600 text-sm font-medium">Active Disruptions</p>
                <p className="text-3xl font-bold text-red-700">{health.activeDisruptions}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-600 text-sm font-medium">Critical Alerts</p>
                <p className="text-3xl font-bold text-orange-700">{health.criticalAlerts}</p>
              </div>
              <Shield className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-medium">Regions Affected</p>
                <p className="text-3xl font-bold text-blue-700">{health.regionsAffected}</p>
              </div>
              <Globe className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Disruptions */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-red-600" />
          Active Disruptions
        </h3>

        {disruptions.map((disruption) => (
          <Card
            key={disruption.id}
            className={`border-l-4 ${getSeverityBorder(disruption.severity)} hover:shadow-lg transition-all cursor-pointer`}
            onClick={() => setSelectedDisruption(selectedDisruption === disruption.id ? null : disruption.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getSeverityColor(disruption.severity)} ${disruption.severity === 'critical' ? 'animate-pulse' : ''}`} />
                    {disruption.title}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-4 mt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {disruption.region}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Since {disruption.startDate}
                    </span>
                  </CardDescription>
                </div>
                <div className="text-right">
                  <Badge className={getSeverityColor(disruption.severity)}>
                    {disruption.severity.toUpperCase()}
                  </Badge>
                  <p className="text-sm font-bold mt-1">Impact: {disruption.impactScore}/10</p>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-3">
                <div>
                  <p className="text-xs text-gray-500">Cost Impact</p>
                  <p className="text-sm font-bold text-red-600">
                    {disruption.costImpact.value} {disruption.costImpact.unit}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Est. Resolution</p>
                  <p className="text-sm font-medium">{disruption.estimatedResolution}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Impact Score</p>
                  <div className="flex items-center gap-2">
                    <Progress value={disruption.impactScore * 10} className="flex-1 h-2" />
                    <span className="text-sm font-bold">{disruption.impactScore}</span>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <p className="text-xs text-gray-500 mb-1">Affected Commodities</p>
                <div className="flex flex-wrap gap-1">
                  {disruption.affectedCommodities.map((commodity, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      <Package className="h-3 w-3 mr-1" />
                      {commodity}
                    </Badge>
                  ))}
                </div>
              </div>

              {selectedDisruption === disruption.id && (
                <div className="pt-3 border-t">
                  <p className="text-xs text-gray-500 mb-1">Mitigation Alternatives</p>
                  <div className="space-y-1">
                    {disruption.alternatives.map((alt, i) => (
                      <div key={i} className="flex items-center gap-2 p-2 rounded bg-blue-50">
                        <ArrowUpRight className="h-3 w-3 text-blue-500 shrink-0" />
                        <span className="text-sm">{alt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Commodity Prices */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Fuel className="h-5 w-5 text-blue-600" />
              Commodity Prices
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {commodities.map((commodity, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                  <div className="flex-1">
                    <p className="text-sm font-medium">{commodity.commodity}</p>
                    <p className="text-xs text-gray-500">{commodity.unit}</p>
                  </div>
                  <div className="text-right flex items-center gap-3">
                    <span className="text-sm font-bold">{commodity.price.toLocaleString()}</span>
                    <div className="flex items-center gap-1 w-20">
                      {commodity.change > 0 ? (
                        <ArrowUpRight className="h-3 w-3 text-green-500" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3 text-red-500" />
                      )}
                      <span className={`text-xs ${commodity.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {commodity.change > 0 ? '+' : ''}{commodity.change}%
                      </span>
                    </div>
                    <Badge variant="outline" className="text-xs capitalize w-14 justify-center">
                      {commodity.forecast}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Supplier Risk Map */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-blue-600" />
              Supplier Risk by Region
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {supplierRisk.sort((a, b) => b.riskScore - a.riskScore).map((region, index) => (
                <div key={index} className="p-3 rounded-lg bg-gray-50">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm font-medium">{region.region}</p>
                      <p className="text-xs text-gray-500">{region.suppliers} suppliers | {region.criticalDependencies} critical</p>
                    </div>
                    <span className={`text-sm font-bold ${
                      region.riskScore >= 7 ? 'text-red-600' : region.riskScore >= 5 ? 'text-yellow-600' : 'text-green-600'
                    }`}>
                      {region.riskScore}/10
                    </span>
                  </div>
                  <Progress
                    value={region.riskScore * 10}
                    className="h-2"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Logistics Index */}
      {logistics.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Anchor className="h-5 w-5 text-blue-600" />
              Global Logistics Index
            </CardTitle>
            <CardDescription>Shipping costs, delivery times, and reliability trends</CardDescription>
          </CardHeader>
          <CardContent>
            <LineChart
              data={logistics}
              dataKeys={['shippingCost', 'deliveryTime', 'reliability']}
              colors={['#ef4444', '#f59e0b', '#10b981']}
              height={280}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SupplyChainIntel;
