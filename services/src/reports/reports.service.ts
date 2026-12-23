import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';
import { GoogleGenAI } from '@google/genai';
import { PredictReportDto } from './dto/predict-report.dto';

type AIProvider = 'openai' | 'gemini' | 'mock';

@Injectable()
export class ReportsService {
  private openai: OpenAI | null = null;
  private gemini: GoogleGenAI | null = null;
  private aiProvider: AIProvider =
    (process.env.AI_PROVIDER as AIProvider) || 'mock';

  private getOpenAI(): OpenAI {
    if (!this.openai) {
      this.openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    }
    return this.openai;
  }

  private getGemini(): GoogleGenAI {
    if (!this.gemini) {
      this.gemini = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY || '',
      });
    }
    return this.gemini;
  }

  /** AIレポート生成のエントリポイント */
  async predictAIReport(dto: PredictReportDto) {
    console.log(`🤖 AI Report Generation using: ${this.aiProvider}`);

    switch (this.aiProvider) {
      case 'openai':
        return this.generateWithOpenAI(dto);
      case 'gemini':
        return this.generateWithGemini(dto);
      case 'mock':
      default:
        return this.generateMockData(dto);
    }
  }

  /** OpenAI GPT-4o-mini でのレポート生成 */
  private async generateWithOpenAI(dto: PredictReportDto) {
    try {
      const prompt = `
あなたは経営レポートを生成するAIです。
以下のデータをもとに今後${dto.monthsAhead}ヶ月の売上を予測し、重要なトレンドと要因を簡潔に説明してください。

### 売上データ
${JSON.stringify(dto.salesData, null, 2)}

### 受注見込みデータ
${JSON.stringify(dto.forecastData, null, 2)}

出力フォーマットは以下:
{
  "summary": string,
  "insights": string[],
  "predictedValues": [{ "month": string, "value": number }]
}
`;

      const completion = await this.getOpenAI().chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' },
      });

      return JSON.parse(completion.choices[0].message.content || '{}');
    } catch (error: unknown) {
      console.error(
        'OpenAI API Error:',
        error instanceof Error ? error.message : error,
      );
      console.log('🔄 Falling back to mock data');
      return this.generateMockData(dto);
    }
  }

  /** Gemini (GoogleGenAI) でのレポート生成 */
  private async generateWithGemini(dto: PredictReportDto) {
    try {
      const contents = [
        {
          role: 'user',
          parts: [
            {
              text: `
あなたは経営レポートを生成するAIです。
以下のデータをもとに今後${dto.monthsAhead}ヶ月の売上を予測し、重要なトレンドと要因を簡潔に説明してください。

### 売上データ
${JSON.stringify(dto.salesData, null, 2)}

### 受注見込みデータ
${JSON.stringify(dto.forecastData, null, 2)}

出力フォーマットは以下:
{
  "summary": string,
  "insights": string[],
  "predictedValues": [{ "month": string, "value": number }]
}
`,
            },
          ],
        },
      ];

      const response = await this.getGemini().models.generateContent({
        model: 'gemini-2.0-flash',
        contents,
      });

      const text = response.text ?? '';
      const jsonMatch = text.match(/\{[\s\S]*\}/);

      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Invalid JSON response from Gemini');
      }
    } catch (error: unknown) {
      console.error(
        'Gemini API Error:',
        error instanceof Error ? error.message : error,
      );
      console.log('🔄 Falling back to mock data');
      return this.generateMockData(dto);
    }
  }

  /** モックデータでのレポート生成 */
  private generateMockData(dto: PredictReportDto) {
    const avgSales =
      dto.salesData.reduce((sum, item) => sum + item.value, 0) /
      dto.salesData.length;
    const lastSales = dto.salesData[dto.salesData.length - 1].value;
    const growthRate = 0.05;

    const predictedValues = [];
    const currentDate = new Date();

    for (let i = 1; i <= dto.monthsAhead; i++) {
      const futureDate = new Date(currentDate);
      futureDate.setMonth(currentDate.getMonth() + i);

      const predictedValue = Math.round(
        lastSales * Math.pow(1 + growthRate, i),
      );
      predictedValues.push({
        month: futureDate.toISOString().slice(0, 7),
        value: predictedValue,
      });
    }

    return {
      summary: `売上は順調に成長しており、過去のデータから平均${Math.round(avgSales).toLocaleString()}円の売上を記録しています。今後${dto.monthsAhead}ヶ月間は約${Math.round(growthRate * 100)}%の成長率で売上が伸びると予測されます。`,
      insights: [
        `過去の売上平均: ${Math.round(avgSales).toLocaleString()}円`,
        `最新売上: ${Math.round(lastSales).toLocaleString()}円`,
        `予測成長率: ${Math.round(growthRate * 100)}%`,
        `季節要因により${dto.monthsAhead}月後には大幅な成長が見込まれる`,
        `顧客獲得戦略の継続により安定した成長を維持できる`,
      ],
      predictedValues,
    };
  }
}
