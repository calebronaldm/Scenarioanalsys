// Mock data for Geopolitical Dashboard

export const currentScenarios = [
  {
    id: 1,
    title: "US-China Trade Relations",
    region: "Global",
    severity: "high",
    description: "Ongoing trade tensions and technology competition affecting global supply chains",
    riskLevel: 8,
    lastUpdated: "2024-12-20",
    keyIndicators: ["Trade Volume", "Tech Sanctions", "Diplomatic Relations"]
  },
  {
    id: 2,
    title: "Russia-Ukraine Conflict",
    region: "Europe",
    severity: "critical",
    description: "Continued conflict impacting energy security and grain supplies globally",
    riskLevel: 9,
    lastUpdated: "2024-12-20",
    keyIndicators: ["Energy Prices", "Food Security", "Military Aid"]
  },
  {
    id: 3,
    title: "Middle East Tensions",
    region: "Middle East",
    severity: "medium",
    description: "Regional conflicts affecting oil markets and trade routes",
    riskLevel: 6,
    lastUpdated: "2024-12-19",
    keyIndicators: ["Oil Prices", "Shipping Routes", "Regional Alliances"]
  },
  {
    id: 4,
    title: "Indo-Pacific Security",
    region: "Asia-Pacific",
    severity: "high",
    description: "Maritime disputes and defense partnerships reshaping regional dynamics",
    riskLevel: 7,
    lastUpdated: "2024-12-20",
    keyIndicators: ["Naval Activity", "Trade Routes", "Alliance Formations"]
  }
];

export const projections = {
  shortTerm: {
    title: "Short-term (2025-2026)",
    scenarios: [
      {
        scenario: "Trade Normalization",
        probability: 30,
        impact: "Moderate positive impact on global trade flows",
        keyFactors: ["Election outcomes", "Economic pressures", "Diplomatic efforts"]
      },
      {
        scenario: "Continued Tensions",
        probability: 60,
        impact: "Persistent supply chain disruptions",
        keyFactors: ["Technology competition", "Security concerns", "Economic nationalism"]
      },
      {
        scenario: "Escalation",
        probability: 10,
        impact: "Significant global economic disruption",
        keyFactors: ["Military conflicts", "Cyber warfare", "Alliance fractures"]
      }
    ]
  },
  midTerm: {
    title: "Mid-term (2027-2028)",
    scenarios: [
      {
        scenario: "Regional Blocs Formation",
        probability: 50,
        impact: "Fragmented global trade system",
        keyFactors: ["Economic partnerships", "Technology standards", "Currency systems"]
      },
      {
        scenario: "Multilateral Cooperation",
        probability: 35,
        impact: "Renewed international collaboration",
        keyFactors: ["Climate action", "Global challenges", "Economic recovery"]
      },
      {
        scenario: "Great Power Competition",
        probability: 15,
        impact: "Intense geopolitical rivalry",
        keyFactors: ["Military buildup", "Space competition", "AI dominance"]
      }
    ]
  },
  longTerm: {
    title: "Long-term (2029-2030)",
    scenarios: [
      {
        scenario: "New World Order",
        probability: 40,
        impact: "Restructured global governance systems",
        keyFactors: ["Emerging powers", "Technology leadership", "Climate adaptation"]
      },
      {
        scenario: "Multipolar Stability",
        probability: 45,
        impact: "Balanced power distribution globally",
        keyFactors: ["Economic interdependence", "Shared challenges", "Institutional reform"]
      },
      {
        scenario: "Fragmented World",
        probability: 15,
        impact: "Divided global systems and standards",
        keyFactors: ["Ideological conflicts", "Resource competition", "Climate migration"]
      }
    ]
  }
};

export const globalEconomicImpact = {
  currentMetrics: {
    globalGDP: { value: 2.8, trend: "down", unit: "% growth" },
    tradeVolume: { value: -3.2, trend: "down", unit: "% change" },
    inflation: { value: 6.1, trend: "stable", unit: "%" },
    commodityPrices: { value: 12.5, trend: "up", unit: "% change" }
  },
  projectedImpact: {
    2025: { gdp: 3.1, trade: 2.8, inflation: 4.5 },
    2026: { gdp: 3.5, trade: 4.2, inflation: 3.8 },
    2027: { gdp: 3.2, trade: 3.9, inflation: 3.2 },
    2028: { gdp: 3.8, trade: 5.1, inflation: 2.9 },
    2029: { gdp: 4.0, trade: 5.8, inflation: 2.7 },
    2030: { gdp: 4.2, trade: 6.2, inflation: 2.5 }
  },
  chartData: [
    { year: '2024', gdp: 2.8, trade: -3.2, inflation: 6.1 },
    { year: '2025', gdp: 3.1, trade: 2.8, inflation: 4.5 },
    { year: '2026', gdp: 3.5, trade: 4.2, inflation: 3.8 },
    { year: '2027', gdp: 3.2, trade: 3.9, inflation: 3.2 },
    { year: '2028', gdp: 3.8, trade: 5.1, inflation: 2.9 },
    { year: '2029', gdp: 4.0, trade: 5.8, inflation: 2.7 },
    { year: '2030', gdp: 4.2, trade: 6.2, inflation: 2.5 }
  ]
};

export const indiaImpact = {
  economicMetrics: {
    gdpGrowth: { value: 6.8, trend: "stable", unit: "%" },
    exports: { value: 447.9, trend: "up", unit: "$ billion" },
    imports: { value: 714.2, trend: "up", unit: "$ billion" },
    fdi: { value: 71.4, trend: "down", unit: "$ billion" }
  },
  sectorImpact: [
    { sector: "Technology", impact: "positive", score: 7.5 },
    { sector: "Manufacturing", impact: "mixed", score: 5.2 },
    { sector: "Agriculture", impact: "negative", score: 3.8 },
    { sector: "Energy", impact: "mixed", score: 4.9 },
    { sector: "Services", impact: "positive", score: 8.1 }
  ],
  strategicPartners: [
    { country: "United States", tradeValue: 128.5, relationship: "strong" },
    { country: "China", tradeValue: 125.9, relationship: "complex" },
    { country: "UAE", tradeValue: 76.2, relationship: "strong" },
    { country: "Saudi Arabia", tradeValue: 52.8, relationship: "growing" }
  ],
  tradeGrowthData: [
    { quarter: 'Q1 2023', exports: 108.2, imports: 158.9 },
    { quarter: 'Q2 2023', exports: 115.8, imports: 167.4 },
    { quarter: 'Q3 2023', exports: 109.5, imports: 172.1 },
    { quarter: 'Q4 2023', exports: 114.4, imports: 175.8 },
    { quarter: 'Q1 2024', exports: 118.7, imports: 168.3 },
    { quarter: 'Q2 2024', exports: 122.1, imports: 180.2 }
  ]
};

export const automotiveImpact = {
  currentMetrics: {
    production: { value: 25.9, trend: "up", unit: "million units" },
    exports: { value: 6.8, trend: "up", unit: "million units" },
    domesticSales: { value: 19.1, trend: "stable", unit: "million units" },
    evAdoption: { value: 4.2, trend: "up", unit: "% of sales" }
  },
  keyFactors: [
    {
      factor: "Supply Chain Disruptions",
      impact: "negative",
      description: "Semiconductor shortage and raw material price volatility",
      mitigation: "Domestic sourcing initiatives and strategic partnerships",
      severity: 7.5
    },
    {
      factor: "Technology Transfer",
      impact: "mixed",
      description: "Restrictions on advanced automotive technologies",
      mitigation: "Indigenous R&D investments and collaboration with friendly nations",
      severity: 5.8
    },
    {
      factor: "Electric Vehicle Push",
      impact: "positive",
      description: "Global shift towards sustainable mobility",
      mitigation: "Government incentives and infrastructure development",
      severity: 3.2
    },
    {
      factor: "Trade Agreements",
      impact: "positive",
      description: "FTAs improving market access",
      mitigation: "Leveraging comparative advantages in manufacturing",
      severity: 2.8
    }
  ],
  majorPlayers: [
    { company: "Maruti Suzuki", marketShare: 43.2, impact: "moderate", revenue: 12.8 },
    { company: "Hyundai", marketShare: 15.8, impact: "high", revenue: 6.2 },
    { company: "Tata Motors", marketShare: 13.1, impact: "low", revenue: 5.1 },
    { company: "Mahindra", marketShare: 7.9, impact: "moderate", revenue: 3.8 },
    { company: "Kia", marketShare: 5.4, impact: "high", revenue: 2.9 }
  ],
  productionData: [
    { month: 'Jan', production: 2.1, exports: 0.55, domestic: 1.55 },
    { month: 'Feb', production: 2.3, exports: 0.58, domestic: 1.72 },
    { month: 'Mar', production: 2.2, exports: 0.52, domestic: 1.68 },
    { month: 'Apr', production: 2.0, exports: 0.48, domestic: 1.52 },
    { month: 'May', production: 2.4, exports: 0.62, domestic: 1.78 },
    { month: 'Jun', production: 2.2, exports: 0.57, domestic: 1.63 }
  ],
  evGrowthData: [
    { year: '2020', percentage: 0.8 },
    { year: '2021', percentage: 1.2 },
    { year: '2022', percentage: 2.1 },
    { year: '2023', percentage: 3.4 },
    { year: '2024', percentage: 4.2 }
  ]
};

export const riskIndicators = [
  { name: "Political Stability", score: 6.2, category: "political" },
  { name: "Economic Policy", score: 7.1, category: "economic" },
  { name: "Military Tensions", score: 4.8, category: "security" },
  { name: "Trade Relations", score: 5.9, category: "economic" },
  { name: "Technology Access", score: 6.8, category: "strategic" },
  { name: "Energy Security", score: 5.4, category: "security" },
  { name: "Climate Impact", score: 4.2, category: "environmental" },
  { name: "Social Cohesion", score: 6.9, category: "social" }
];

export const geopoliticalHotspots = [
  { region: "South China Sea", tension: 8.5, impact: "Trade Routes" },
  { region: "Ukraine-Russia Border", tension: 9.2, impact: "Energy Security" },
  { region: "Taiwan Strait", tension: 7.8, impact: "Semiconductor Supply" },
  { region: "Gaza Strip", tension: 8.0, impact: "Oil Prices" },
  { region: "Kashmir Region", tension: 6.5, impact: "Regional Stability" },
  { region: "Arctic Region", tension: 5.2, impact: "Resource Access" }
];