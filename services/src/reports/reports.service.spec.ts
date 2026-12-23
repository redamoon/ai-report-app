import { Test } from '@nestjs/testing';
import { ReportsService } from './reports.service';

describe('ReportsService', () => {
  let service: ReportsService;

  beforeEach(async () => {
    process.env.AI_PROVIDER = 'mock';
    const module = await Test.createTestingModule({
      providers: [ReportsService],
    }).compile();
    service = module.get(ReportsService);
  });

  it('generates mock prediction data', async () => {
    const result = await service.predictAIReport({
      salesData: [
        { date: '2024-06-01', value: 100000 },
        { date: '2024-07-01', value: 120000 },
      ],
      forecastData: [{ date: '2024-08-01', expected: 130000 }],
      reportType: 'sales',
      monthsAhead: 3,
    });

    expect(result.summary).toEqual(expect.any(String));
    expect(result.insights).toHaveLength(5);
    expect(result.predictedValues).toHaveLength(3);
    expect(result.predictedValues[0].value).toBeGreaterThan(0);
    expect(result.predictedValues[0].month).toMatch(/^\d{4}-\d{2}$/);
  });
});
