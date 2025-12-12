
export interface OverviewData {
  sectionTitle: string;
  score: number;
  status: 'Critical' | 'Strong' | 'Average';
  benchmark: string;
  history: number[];
}

export interface InsightBlock {
  title: string;
  value: string;
  type: 'positive' | 'negative' | 'neutral';
}

export interface ChartPoint {
  month: string;
  value: number;
}

export interface InsightsData {
  headline: string;
  insightBlocks: InsightBlock[];
  chartData: ChartPoint[];
}