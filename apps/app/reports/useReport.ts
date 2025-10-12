'use client';
import { useState } from 'react';
import { SalesData, ForecastData, AIReportResponse } from './types';

export function useReport() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<AIReportResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateReport = async (params: {
    salesData: SalesData[];
    forecastData: ForecastData[];
    monthsAhead: number;
    reportType: string;
  }) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reports/ai`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      if (!res.ok) throw new Error('API request failed');
      const json = await res.json();
      setData(json);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return { loading, data, error, generateReport };
}

