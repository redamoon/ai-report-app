import { Controller, Post, Body } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { PredictReportDto } from './dto/predict-report.dto';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Post('ai')
  async predict(@Body() dto: PredictReportDto) {
    return this.reportsService.predictAIReport(dto);
  }
}


