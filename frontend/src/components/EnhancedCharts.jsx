import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

// Enhanced Heatmap Component
export const HeatmapChart = ({ data, title }) => {
  const maxValue = Math.max(...data.flat());
  const minValue = Math.min(...data.flat());
  const range = maxValue - minValue;
  
  const getIntensity = (value) => {
    const intensity = ((value - minValue) / range);
    return `rgba(59, 130, 246, ${0.2 + intensity * 0.8})`;
  };

  const regions = ['North America', 'Europe', 'Asia-Pacific', 'Middle East', 'Africa', 'Latin America'];
  const categories = ['Political', 'Economic', 'Military', 'Social', 'Environmental'];

  return (
    <div className="relative">
      <h4 className="font-semibold mb-4 text-center">{title}</h4>
      <div className="grid grid-cols-6 gap-1 text-xs">
        <div></div>
        {regions.map(region => (
          <div key={region} className="p-2 text-center font-medium text-gray-600 transform -rotate-45 origin-center">
            {region.split(' ')[0]}
          </div>
        ))}
        {categories.map((category, rowIndex) => (
          <React.Fragment key={category}>
            <div className="p-2 text-right font-medium text-gray-600">{category}</div>
            {regions.map((region, colIndex) => {
              const value = data[rowIndex] ? data[rowIndex][colIndex] : 5;
              return (
                <div
                  key={`${category}-${region}`}
                  className="aspect-square flex items-center justify-center rounded text-white font-bold text-xs border"
                  style={{ backgroundColor: getIntensity(value) }}
                  title={`${category} risk in ${region}: ${value}/10`}
                >
                  {value.toFixed(1)}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
        <span>Low Risk</span>
        <div className="flex items-center gap-1">
          {[0.2, 0.4, 0.6, 0.8, 1.0].map((intensity, i) => (
            <div
              key={i}
              className="w-4 h-4 rounded"
              style={{ backgroundColor: `rgba(59, 130, 246, ${0.2 + intensity * 0.8})` }}
            />
          ))}
        </div>
        <span>High Risk</span>
      </div>
    </div>
  );
};

// Enhanced Gauge Chart
export const GaugeChart = ({ value, max, title, color = "#3b82f6", size = 200 }) => {
  const percentage = (value / max) * 100;
  const angle = (percentage / 100) * 180;
  const radius = size / 2 - 20;
  const center = size / 2;
  
  const getColor = (val) => {
    if (val < 30) return "#10b981"; // Green
    if (val < 60) return "#f59e0b"; // Yellow
    if (val < 80) return "#f97316"; // Orange
    return "#ef4444"; // Red
  };

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size * 0.7}>
        {/* Background arc */}
        <path
          d={`M 20 ${center} A ${radius} ${radius} 0 0 1 ${size - 20} ${center}`}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="8"
        />
        
        {/* Value arc */}
        <path
          d={`M 20 ${center} A ${radius} ${radius} 0 ${angle > 90 ? 1 : 0} 1 ${
            center + radius * Math.cos((180 - angle) * Math.PI / 180)
          } ${center - radius * Math.sin((180 - angle) * Math.PI / 180)}`}
          fill="none"
          stroke={getColor(percentage)}
          strokeWidth="8"
          strokeLinecap="round"
        />
        
        {/* Needle */}
        <line
          x1={center}
          y1={center}
          x2={center + (radius - 10) * Math.cos((180 - angle) * Math.PI / 180)}
          y2={center - (radius - 10) * Math.sin((180 - angle) * Math.PI / 180)}
          stroke="#374151"
          strokeWidth="3"
          strokeLinecap="round"
        />
        
        {/* Center dot */}
        <circle cx={center} cy={center} r="6" fill="#374151" />
        
        {/* Value text */}
        <text
          x={center}
          y={center + 30}
          textAnchor="middle"
          className="text-2xl font-bold fill-gray-700"
        >
          {value.toFixed(1)}
        </text>
        <text
          x={center}
          y={center + 50}
          textAnchor="middle"
          className="text-sm fill-gray-500"
        >
          {title}
        </text>
      </svg>
    </div>
  );
};

// Sankey Diagram for Trade Flows
export const SankeyChart = ({ data, width = 400, height = 300 }) => {
  const { nodes, links } = data;
  
  return (
    <div className="relative">
      <svg width={width} height={height}>
        {/* Draw links */}
        {links.map((link, index) => {
          const sourceY = 50 + (index * 40);
          const targetY = 50 + (index * 40);
          const strokeWidth = Math.max(2, link.value / 10);
          
          return (
            <g key={index}>
              <path
                d={`M 50 ${sourceY} C ${width/2} ${sourceY} ${width/2} ${targetY} ${width-50} ${targetY}`}
                fill="none"
                stroke="#3b82f6"
                strokeWidth={strokeWidth}
                opacity="0.6"
              />
              <text x="60" y={sourceY + 5} className="text-xs fill-gray-600">
                {link.source}: ${link.value}B
              </text>
            </g>
          );
        })}
        
        {/* Draw nodes */}
        {nodes.map((node, index) => (
          <g key={index}>
            <rect
              x={node.x}
              y={node.y}
              width="40"
              height="20"
              fill="#1f2937"
              rx="4"
            />
            <text
              x={node.x + 20}
              y={node.y + 14}
              textAnchor="middle"
              className="text-xs fill-white"
            >
              {node.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

// Network Graph for Geopolitical Relations
export const NetworkGraph = ({ nodes, connections, size = 300 }) => {
  const center = size / 2;
  const radius = size / 3;
  
  // Position nodes in circle
  const positionedNodes = nodes.map((node, index) => {
    const angle = (index / nodes.length) * 2 * Math.PI;
    return {
      ...node,
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle),
    };
  });

  const getConnectionStrength = (strength) => {
    if (strength === 'strong') return { color: '#10b981', width: 3 };
    if (strength === 'moderate') return { color: '#f59e0b', width: 2 };
    return { color: '#ef4444', width: 1 };
  };

  return (
    <div className="relative">
      <svg width={size} height={size}>
        {/* Draw connections */}
        {connections.map((conn, index) => {
          const source = positionedNodes.find(n => n.id === conn.source);
          const target = positionedNodes.find(n => n.id === conn.target);
          const style = getConnectionStrength(conn.strength);
          
          return (
            <line
              key={index}
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
              stroke={style.color}
              strokeWidth={style.width}
              opacity="0.7"
            />
          );
        })}
        
        {/* Draw nodes */}
        {positionedNodes.map((node, index) => (
          <g key={index}>
            <circle
              cx={node.x}
              cy={node.y}
              r={node.importance * 15 + 10}
              fill="#3b82f6"
              stroke="#1e40af"
              strokeWidth="2"
            />
            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              className="text-xs fill-white font-medium"
            >
              {node.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

// Advanced Treemap for Economic Sectors
export const TreemapChart = ({ data, width = 400, height = 300 }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  // Simple treemap layout calculation
  let currentX = 0;
  let currentY = 0;
  let rowHeight = 0;
  
  const rects = data.map((item, index) => {
    const area = (item.value / total) * width * height;
    const rectWidth = Math.sqrt(area * (width / height));
    const rectHeight = area / rectWidth;
    
    if (currentX + rectWidth > width) {
      currentX = 0;
      currentY += rowHeight;
      rowHeight = 0;
    }
    
    const rect = {
      x: currentX,
      y: currentY,
      width: rectWidth,
      height: rectHeight,
      ...item
    };
    
    currentX += rectWidth;
    rowHeight = Math.max(rowHeight, rectHeight);
    
    return rect;
  });

  const getColor = (index) => {
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
    return colors[index % colors.length];
  };

  return (
    <svg width={width} height={height}>
      {rects.map((rect, index) => (
        <g key={index}>
          <rect
            x={rect.x}
            y={rect.y}
            width={rect.width}
            height={rect.height}
            fill={getColor(index)}
            stroke="white"
            strokeWidth="2"
            opacity="0.8"
          />
          <text
            x={rect.x + rect.width / 2}
            y={rect.y + rect.height / 2}
            textAnchor="middle"
            className="text-xs fill-white font-medium"
          >
            {rect.name}
          </text>
          <text
            x={rect.x + rect.width / 2}
            y={rect.y + rect.height / 2 + 12}
            textAnchor="middle"
            className="text-xs fill-white"
          >
            {typeof rect.value === 'number' ? `$${rect.value}B` : rect.value}
          </text>
        </g>
      ))}
    </svg>
  );
};

// Radar Chart for Multi-dimensional Analysis
export const RadarChart = ({ data, size = 250 }) => {
  const center = size / 2;
  const radius = size / 2 - 40;
  const angles = data.map((_, i) => (i * 2 * Math.PI) / data.length);
  
  const getPoint = (value, angleIndex) => {
    const angle = angles[angleIndex] - Math.PI / 2; // Start from top
    const r = (value / 10) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle)
    };
  };

  const pathData = data.map((item, i) => {
    const point = getPoint(item.value, i);
    return `${i === 0 ? 'M' : 'L'} ${point.x} ${point.y}`;
  }).join(' ') + ' Z';

  return (
    <svg width={size} height={size}>
      {/* Grid circles */}
      {[0.2, 0.4, 0.6, 0.8, 1.0].map((scale, i) => (
        <circle
          key={i}
          cx={center}
          cy={center}
          r={radius * scale}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="1"
        />
      ))}
      
      {/* Grid lines */}
      {angles.map((angle, i) => (
        <line
          key={i}
          x1={center}
          y1={center}
          x2={center + radius * Math.cos(angle - Math.PI / 2)}
          y2={center + radius * Math.sin(angle - Math.PI / 2)}
          stroke="#e5e7eb"
          strokeWidth="1"
        />
      ))}
      
      {/* Data area */}
      <path
        d={pathData}
        fill="rgba(59, 130, 246, 0.3)"
        stroke="#3b82f6"
        strokeWidth="2"
      />
      
      {/* Data points */}
      {data.map((item, i) => {
        const point = getPoint(item.value, i);
        return (
          <circle
            key={i}
            cx={point.x}
            cy={point.y}
            r="4"
            fill="#3b82f6"
          />
        );
      })}
      
      {/* Labels */}
      {data.map((item, i) => {
        const angle = angles[i] - Math.PI / 2;
        const labelRadius = radius + 20;
        const x = center + labelRadius * Math.cos(angle);
        const y = center + labelRadius * Math.sin(angle);
        
        return (
          <text
            key={i}
            x={x}
            y={y}
            textAnchor="middle"
            className="text-xs fill-gray-700"
          >
            {item.label}
          </text>
        );
      })}
    </svg>
  );
};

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
            {item.year || item.quarter || item.month || item.event || item.name || index + 1}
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
  const barWidth = 280 / data.length - 10;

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