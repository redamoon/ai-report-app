export type SalesData = { date: string; value: number };
export type ForecastData = { date: string; expected: number };
export type AIReportResponse = {
  summary: string;
  insights: string[];
  predictedValues: { month: string; value: number }[];
};

