import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

// Simple Line Chart Component
export const LineChart = ({ data, dataKeys, colors, height = 200 }) => {
  if (!data || data.length === 0) return null;

  const maxValue = Math.max(...data.flatMap(item => dataKeys.map(key => item[key] || 0)));
  const minValue = Math.min(...data.flatMap(item => dataKeys.map(key => item[key] || 0)));
  const range = maxValue - minValue || 1;

  const getY = (value) => height - ((value - minValue) / range) * (height - 40);
  const getX = (index) => 50 + (index * (400 - 100)) / (data.length - 1);

  return (
    <div className="relative">
      <svg width="450" height={height + 40} className="overflow-visible">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
          <line
            key={i}
            x1="50"
            y1={20 + ratio * (height - 40)}
            x2="400"
            y2={20 + ratio * (height - 40)}
            stroke="#e5e7eb"
            strokeWidth="1"
          />
        ))}

        {/* Y-axis labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
          <text
            key={i}
            x="45"
            y={24 + ratio * (height - 40)}
            textAnchor="end"
            className="text-xs fill-gray-500"
          >
            {(minValue + (1 - ratio) * range).toFixed(1)}
          </text>
        ))}

        {/* Lines */}
        {dataKeys.map((key, keyIndex) => {
          const points = data.map((item, index) => `${getX(index)},${getY(item[key] || 0)}`).join(' ');
          return (
            <polyline
              key={key}
              fill="none"
              stroke={colors[keyIndex]}
              strokeWidth="2"
              points={points}
            />
          );
        })}

        {/* Data points */}
        {dataKeys.map((key, keyIndex) =>
          data.map((item, index) => (
            <circle
              key={`${key}-${index}`}
              cx={getX(index)}
              cy={getY(item[key] || 0)}
              r="3"
              fill={colors[keyIndex]}
            />
          ))
        )}

        {/* X-axis labels */}
        {data.map((item, index) => (
          <text
            key={index}
            x={getX(index)}
            y={height + 35}
            textAnchor="middle"
            className="text-xs fill-gray-500"
          >
            {item.year || item.quarter || item.month}
          </text>
        ))}
      </svg>

      {/* Legend */}
      <div className="flex gap-4 mt-2 justify-center">
        {dataKeys.map((key, index) => (
          <div key={key} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: colors[index] }}
            />
            <span className="text-sm text-gray-600 capitalize">{key}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Simple Bar Chart Component
export const BarChart = ({ data, dataKey, color = "#3b82f6", height = 200 }) => {
  if (!data || data.length === 0) return null;

  const maxValue = Math.max(...data.map(item => item[dataKey] || 0));
  const barWidth = 300 / data.length - 10;

  return (
    <div className="relative">
      <svg width="400" height={height + 40} className="overflow-visible">
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
          <line
            key={i}
            x1="50"
            y1={20 + ratio * (height - 40)}
            x2="350"
            y2={20 + ratio * (height - 40)}
            stroke="#e5e7eb"
            strokeWidth="1"
          />
        ))}

        {/* Y-axis labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
          <text
            key={i}
            x="45"
            y={24 + ratio * (height - 40)}
            textAnchor="end"
            className="text-xs fill-gray-500"
          >
            {(maxValue * (1 - ratio)).toFixed(1)}
          </text>
        ))}

        {/* Bars */}
        {data.map((item, index) => {
          const barHeight = ((item[dataKey] || 0) / maxValue) * (height - 40);
          const x = 60 + index * (280 / data.length);
          
          return (
            <rect
              key={index}
              x={x}
              y={20 + (height - 40) - barHeight}
              width={barWidth}
              height={barHeight}
              fill={color}
              rx="2"
            />
          );
        })}

        {/* X-axis labels */}
        {data.map((item, index) => (
          <text
            key={index}
            x={60 + index * (280 / data.length) + barWidth / 2}
            y={height + 35}
            textAnchor="middle"
            className="text-xs fill-gray-500"
          >
            {item.name || item.sector || item.company}
          </text>
        ))}
      </svg>
    </div>
  );
};

// Simple Pie Chart Component
export const PieChart = ({ data, size = 200 }) => {
  if (!data || data.length === 0) return null;

  const total = data.reduce((sum, item) => sum + item.value, 0);
  const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4'];
  
  let currentAngle = -90;
  const center = size / 2;
  const radius = size / 2 - 20;

  return (
    <div className="relative">
      <svg width={size} height={size}>
        {data.map((item, index) => {
          const percentage = (item.value / total) * 100;
          const angle = (item.value / total) * 360;
          const startAngle = (currentAngle * Math.PI) / 180;
          const endAngle = ((currentAngle + angle) * Math.PI) / 180;
          
          const x1 = center + radius * Math.cos(startAngle);
          const y1 = center + radius * Math.sin(startAngle);
          const x2 = center + radius * Math.cos(endAngle);
          const y2 = center + radius * Math.sin(endAngle);
          
          const largeArcFlag = angle > 180 ? 1 : 0;
          
          const pathData = [
            `M ${center} ${center}`,
            `L ${x1} ${y1}`,
            `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
            'Z'
          ].join(' ');
          
          currentAngle += angle;
          
          return (
            <path
              key={index}
              d={pathData}
              fill={colors[index % colors.length]}
              stroke="white"
              strokeWidth="2"
            />
          );
        })}
      </svg>
      
      {/* Legend */}
      <div className="mt-4 space-y-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: colors[index % colors.length] }}
            />
            <span className="text-sm text-gray-600">
              {item.name}: {((item.value / total) * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Donut Chart for Risk Indicators
export const RiskIndicatorChart = ({ indicators }) => {
  const size = 300;
  const center = size / 2;
  const outerRadius = size / 2 - 30;
  const innerRadius = outerRadius - 40;

  return (
    <div className="relative">
      <svg width={size} height={size}>
        {indicators.map((indicator, index) => {
          const angle = (index / indicators.length) * 360;
          const score = indicator.score / 10; // Normalize to 0-1
          
          const startAngle = ((angle - 180 / indicators.length) * Math.PI) / 180;
          const endAngle = ((angle + 180 / indicators.length) * Math.PI) / 180;
          
          // Outer arc (background)
          const x1 = center + outerRadius * Math.cos(startAngle);
          const y1 = center + outerRadius * Math.sin(startAngle);
          const x2 = center + outerRadius * Math.cos(endAngle);
          const y2 = center + outerRadius * Math.sin(endAngle);
          const x3 = center + innerRadius * Math.cos(endAngle);
          const y3 = center + innerRadius * Math.sin(endAngle);
          const x4 = center + innerRadius * Math.cos(startAngle);
          const y4 = center + innerRadius * Math.sin(startAngle);
          
          const pathData = [
            `M ${x1} ${y1}`,
            `A ${outerRadius} ${outerRadius} 0 0 1 ${x2} ${y2}`,
            `L ${x3} ${y3}`,
            `A ${innerRadius} ${innerRadius} 0 0 0 ${x4} ${y4}`,
            'Z'
          ].join(' ');
          
          // Score arc
          const scoreRadius = innerRadius + (outerRadius - innerRadius) * score;
          const sx1 = center + scoreRadius * Math.cos(startAngle);
          const sy1 = center + scoreRadius * Math.sin(startAngle);
          const sx2 = center + scoreRadius * Math.cos(endAngle);
          const sy2 = center + scoreRadius * Math.sin(endAngle);
          
          const scorePathData = [
            `M ${x1} ${y1}`,
            `A ${outerRadius} ${outerRadius} 0 0 1 ${x2} ${y2}`,
            `L ${sx2} ${sy2}`,
            `A ${scoreRadius} ${scoreRadius} 0 0 0 ${sx1} ${sy1}`,
            'Z'
          ].join(' ');
          
          const color = score > 0.7 ? '#10b981' : score > 0.4 ? '#f59e0b' : '#ef4444';
          
          return (
            <g key={index}>
              <path d={pathData} fill="#f3f4f6" />
              <path d={scorePathData} fill={color} />
              <text
                x={center + (outerRadius + 15) * Math.cos(angle * Math.PI / 180)}
                y={center + (outerRadius + 15) * Math.sin(angle * Math.PI / 180)}
                textAnchor="middle"
                className="text-xs fill-gray-700"
              >
                {indicator.name.split(' ')[0]}
              </text>
            </g>
          );
        })}
        
        {/* Center text */}
        <text
          x={center}
          y={center - 10}
          textAnchor="middle"
          className="text-lg font-bold fill-gray-700"
        >
          Risk Score
        </text>
        <text
          x={center}
          y={center + 10}
          textAnchor="middle"
          className="text-2xl font-bold fill-blue-600"
        >
          {(indicators.reduce((sum, i) => sum + i.score, 0) / indicators.length).toFixed(1)}
        </text>
      </svg>
    </div>
  );
};