import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  MessageSquare,
  BarChart3,
  Loader2,
  ThumbsUp,
  ThumbsDown,
  Minus,
  Newspaper,
  Hash,
  FileText,
} from 'lucide-react';
import { LineChart, BarChart, PieChart } from './Charts';

const SentimentAnalysis = ({ sentimentData, loading }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
        <span className="ml-3 text-xl">Analyzing market sentiment...</span>
      </div>
    );
  }

  const overall = sentimentData?.overallSentiment || {};
  const sectorSentiment = sentimentData?.sectorSentiment || [];
  const timeline = sentimentData?.sentimentTimeline || [];
  const topTopics = sentimentData?.topTopics || [];
  const sourceBreakdown = sentimentData?.sourceBreakdown || [];

  const getSentimentColor = (score) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSentimentBg = (score) => {
    if (score >= 70) return 'bg-green-50 border-green-200';
    if (score >= 50) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  const getSignalIcon = (signal) => {
    switch (signal) {
      case 'bullish': return <ThumbsUp className="h-4 w-4 text-green-500" />;
      case 'bearish': return <ThumbsDown className="h-4 w-4 text-red-500" />;
      default: return <Minus className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getSignalBadge = (signal) => {
    switch (signal) {
      case 'bullish': return <Badge className="bg-green-100 text-green-700">Bullish</Badge>;
      case 'bearish': return <Badge className="bg-red-100 text-red-700">Bearish</Badge>;
      default: return <Badge className="bg-yellow-100 text-yellow-700">Neutral</Badge>;
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <ArrowUpRight className="h-3 w-3 text-green-500" />;
      case 'down': return <ArrowDownRight className="h-3 w-3 text-red-500" />;
      default: return <Activity className="h-3 w-3 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Overall Sentiment Card */}
      <Card className={`${getSentimentBg(overall.score)}`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overall Market Sentiment</p>
              <div className="flex items-center gap-4 mt-2">
                <span className={`text-5xl font-bold ${getSentimentColor(overall.score)}`}>
                  {overall.score}
                </span>
                <div>
                  <p className="text-lg font-semibold">{overall.label}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {overall.change > 0 ? (
                      <ArrowUpRight className="h-4 w-4 text-green-500" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-500" />
                    )}
                    <span className={`text-sm ${overall.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {overall.change > 0 ? '+' : ''}{overall.change} pts
                    </span>
                    <span className="text-sm text-gray-500">({overall.period})</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="w-32 h-32 relative">
                <svg viewBox="0 0 120 120" className="w-full h-full">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke={overall.score >= 70 ? '#22c55e' : overall.score >= 50 ? '#eab308' : '#ef4444'}
                    strokeWidth="10"
                    strokeDasharray={`${(overall.score / 100) * 314} 314`}
                    strokeLinecap="round"
                    transform="rotate(-90 60 60)"
                  />
                  <text x="60" y="60" textAnchor="middle" dominantBaseline="central" className="text-2xl font-bold" fill="currentColor">
                    {overall.score}
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sentiment Timeline */}
      {timeline.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              Sentiment Timeline (7-Day)
            </CardTitle>
            <CardDescription>Composite sentiment score from news, social media, and analyst reports</CardDescription>
          </CardHeader>
          <CardContent>
            <LineChart
              data={timeline}
              dataKeys={['news', 'social', 'analyst', 'composite']}
              colors={['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b']}
              height={280}
            />
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sector Sentiment */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-blue-600" />
              Sector Sentiment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sectorSentiment.map((sector, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                  <div className="w-28 shrink-0">
                    <p className="text-sm font-medium">{sector.sector}</p>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Progress
                        value={sector.score}
                        className="flex-1 h-2"
                      />
                      <span className={`text-sm font-bold w-8 ${getSentimentColor(sector.score)}`}>
                        {sector.score}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 w-24 shrink-0">
                    {sector.change > 0 ? (
                      <ArrowUpRight className="h-3 w-3 text-green-500" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3 text-red-500" />
                    )}
                    <span className={`text-xs ${sector.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {sector.change > 0 ? '+' : ''}{sector.change}
                    </span>
                    {getSignalBadge(sector.signal)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Source Breakdown */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                Source Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <PieChart
                data={sourceBreakdown.map(s => ({ name: s.source, value: s.weight }))}
                size={220}
              />
              <div className="mt-4 space-y-2">
                {sourceBreakdown.map((source, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span>{source.source}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">{source.weight}% weight</Badge>
                      <Badge variant="outline" className="text-xs">{source.reliability}% reliable</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Trending Topics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Hash className="h-5 w-5 text-blue-600" />
            Trending Topics
          </CardTitle>
          <CardDescription>Most discussed topics across all monitored sources</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {topTopics.map((topic, index) => (
              <Card key={index} className={`${getSentimentBg(topic.sentiment)} hover:shadow-md transition-shadow`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-sm">{topic.topic}</p>
                    {getTrendIcon(topic.trend)}
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">Mentions</p>
                      <p className="text-lg font-bold">{topic.mentions.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Sentiment</p>
                      <p className={`text-lg font-bold ${getSentimentColor(topic.sentiment)}`}>
                        {topic.sentiment}
                      </p>
                    </div>
                  </div>
                  <Progress value={topic.sentiment} className="h-1 mt-2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SentimentAnalysis;
