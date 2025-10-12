'use client';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend } from 'chart.js';
import { AIReportResponse } from '@/app/reports/types';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function ReportChart({ report }: { report: AIReportResponse }) {
  const data = {
    labels: report.predictedValues.map((d) => d.month),
    datasets: [
      {
        label: 'AI予測売上',
        data: report.predictedValues.map((d) => d.value),
        borderColor: '#3b82f6',
        tension: 0.3,
        fill: false,
      },
    ],
  };
  return (
    <div className="w-full max-w-2xl mx-auto mt-6">
      <Line data={data} />
    </div>
  );
}

