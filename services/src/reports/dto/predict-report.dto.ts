import { IsArray, IsNumber, IsString } from 'class-validator';

export class PredictReportDto {
  @IsArray()
  salesData!: { date: string; value: number }[];

  @IsArray()
  forecastData!: { date: string; expected: number }[];

  @IsString()
  reportType!: string; // 'sales' | 'forecast'

  @IsNumber()
  monthsAhead!: number;
}


