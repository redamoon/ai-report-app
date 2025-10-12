'use client';
import { useReport } from './useReport';
import ReportChart from '@/components/ReportChart';

export default function ReportPage() {
  const { loading, data, error, generateReport } = useReport();

  const handleGenerate = () => {
    generateReport({
      salesData: [
        { date: '2024-06-01', value: 100000 },
        { date: '2024-07-01', value: 120000 },
        { date: '2024-08-01', value: 155000 },
        { date: '2024-09-01', value: 5125000 },
        { date: '2024-10-01', value: 5030000 },
        { date: '2024-11-01', value: 5030000 },
        { date: '2024-12-01', value: 5030000 },
        { date: '2025-01-01', value: 5030000 },
        { date: '2025-02-01', value: 5030000 },
        { date: '2025-03-01', value: 5030000 },
        { date: '2025-04-01', value: 5030000 },
        { date: '2025-05-01', value: 5030000 },
        { date: '2025-06-01', value: 5530000 },
        { date: '2025-07-01', value: 5080000 },
        { date: '2025-08-01', value: 5030000 },
        { date: '2025-09-01', value: 5530000 },
      ],
      forecastData: [{ date: '2025-10-01', expected: 7030000 }],
      monthsAhead: 3,
      reportType: 'sales',
    });
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">📊 AI 売上予測レポート</h1>
      <button
        onClick={handleGenerate}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 disabled:bg-gray-400"
      >
        {loading ? '生成中…' : 'レポートを生成'}
      </button>

      {error && <p className="text-red-500 mt-3">{error}</p>}

      {data && (
        <div className="mt-8 space-y-6">
          <section>
            <h2 className="text-lg font-semibold mb-2">📝 概要</h2>
            <p>{data.summary}</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">💡 インサイト</h2>
            <ul className="list-disc ml-6 space-y-1">
              {data.insights.map((i, idx) => (
                <li key={idx}>{i}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">📈 予測グラフ</h2>
            <ReportChart report={data} />
          </section>
        </div>
      )}
    </main>
  );
}

