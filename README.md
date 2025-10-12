# AI Report App

AI-powered sales prediction and reporting application built with Next.js 15, NestJS 10, and OpenAI API or Gemini API.

## 📁 Project Structure

```
ai-report-app/
├── apps/                   # Next.js 15 + React + Tailwind CSS
├── services/               # NestJS 10 + Prisma + OpenAI + Gemini
├── docker-compose.yml
├── package.json            # pnpm workspace root
├── pnpm-workspace.yaml
└── scripts/
    ├── dev-up.sh          # Docker起動スクリプト
    └── make-zip.sh        # アーカイブ作成スクリプト
```

## 🚀 Quick Start

### 前提条件

- Node.js 20.x
- pnpm 9.x
- Docker & Docker Compose

### 1. 環境変数の設定

プロジェクトルートに `.env` ファイルを作成してください：

```bash
# .env ファイルを作成
cat > .env << EOF
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ai_report?schema=public"

# OpenAI API (実際のAPIキーに置き換えてください)
OPENAI_API_KEY="sk-your-actual-openai-api-key-here"

# Gemini API (Google AI Studio で取得)
GEMINI_API_KEY="your_gemini_api_key_here"

# AI Provider Settings (openai, gemini, mock)
AI_PROVIDER="mock"

# Backend API
BACKEND_URL="http://localhost:4000"

# Frontend Environment
NEXT_PUBLIC_API_URL="http://localhost:4000"
EOF
```

または手動で `.env` ファイルを作成し、上記の内容をコピー&ペーストしてください。

### AIプロバイダーの設定

`AI_PROVIDER`環境変数で使用するAIサービスを選択できます：

- **`mock`** (デフォルト): モックデータを返す（APIキー不要）
- **`openai`**: OpenAI GPT-4o-mini を使用
- **`gemini`**: Google Gemini 1.5 Flash を使用

#### OpenAI API設定
1. [OpenAI Platform](https://platform.openai.com/api-keys) でAPIキーを取得
2. `.env`ファイルの`OPENAI_API_KEY`に設定
3. `AI_PROVIDER="openai"`に設定

#### Gemini API設定
1. [Google AI Studio](https://makersuite.google.com/app/apikey) でAPIキーを取得
2. `.env`ファイルの`GEMINI_API_KEY`に設定
3. `AI_PROVIDER="gemini"`に設定

フロントエンドディレクトリにも `.env.local` を作成：

```bash
cd apps
echo "NEXT_PUBLIC_API_URL=http://localhost:4000" > .env.local
```

### 2. 依存パッケージのインストール

```bash
# ルートディレクトリで
pnpm install

# バックエンドの依存関係をインストール
cd services
pnpm install

# フロントエンドの依存関係をインストール
cd ../apps
pnpm install

# ルートディレクトリに戻る
cd ../..
```

### 3. PostgreSQLデータベース起動

```bash
# PostgreSQLデータベースを起動
sh scripts/dev-up.sh
```

これでPostgreSQLが起動します：
- PostgreSQL: `localhost:5432`

### 4. アプリケーション起動

```bash
# バックエンドとフロントエンドを同時起動
pnpm dev
```

これで以下が起動します：
- NestJS API: `http://localhost:4000`
- Next.js フロントエンド: `http://localhost:3000`

### 5. アクセス

ブラウザで `http://localhost:3000/reports` にアクセスすると、AI売上予測レポート画面が表示されます。

### Prismaマイグレーション

```bash
cd services
pnpm prisma:migrate
```

### Prisma Studio（DBビューア）

```bash
cd services
pnpm prisma:studio
```

## 🏗️ 開発

### バックエンド (NestJS)

- **エントリーポイント**: `services/src/main.ts`
- **API エンドポイント**: `http://localhost:4000/reports/ai`
- **Prisma スキーマ**: `services/prisma/schema.prisma`

### フロントエンド (Next.js)

- **レポート画面**: `apps/app/reports/page.tsx`
- **カスタムフック**: `apps/app/reports/useReport.ts`
- **チャートコンポーネント**: `apps/components/ReportChart.tsx`

## 🐳 Docker コマンド

```bash
# PostgreSQLコンテナを停止
docker compose down

# PostgreSQLコンテナを再起動
docker compose restart

# PostgreSQLログを確認
docker compose logs -f db

# データベースをリセット（ボリュームも削除）
docker compose down -v
```

## 📚 API ドキュメント

### POST /reports/ai

AIによる売上予測レポートを生成します。

**リクエストボディ:**

```json
{
  "salesData": [
    { "date": "2025-06-01", "value": 100000 },
    { "date": "2025-07-01", "value": 120000 },
    { "date": "2025-08-01", "value": 125000 }
  ],
  "forecastData": [
    { "date": "2025-09-01", "expected": 130000 }
  ],
  "monthsAhead": 3,
  "reportType": "sales"
}
```

**レスポンス:**

```json
{
  "summary": "売上は順調に成長しています...",
  "insights": [
    "前月比5%の成長を維持",
    "季節要因により9月は好調が見込まれる"
  ],
  "predictedValues": [
    { "month": "2025-09", "value": 135000 },
    { "month": "2025-10", "value": 140000 },
    { "month": "2025-11", "value": 145000 }
  ]
}
```

## 📝 技術スタック

### フロントエンド
- Next.js 15 (App Router)
- React 18
- TypeScript 5.1
- Tailwind CSS 3
- Chart.js & react-chartjs-2

### バックエンド
- NestJS 10
- Prisma 5
- PostgreSQL 16
- OpenAI API (gpt-4o-mini)
- TypeScript 5.1

### インフラ
- Docker & Docker Compose
- pnpm workspace (monorepo)

## 🔧 トラブルシューティング

### Dockerが起動しない

```bash
# Dockerデーモンが起動しているか確認
docker ps

# ポート競合がある場合
docker compose down
lsof -ti:5432 | xargs kill  # PostgreSQLのポートを解放
lsof -ti:4000 | xargs kill  # バックエンドのポートを解放
```

### Prismaエラー

```bash
cd services/backend
pnpm prisma generate
pnpm prisma:migrate
```

### フロントエンドがAPIに接続できない

1. `.env.local` が正しく設定されているか確認
2. バックエンドが起動しているか確認: `curl http://localhost:4000`
3. CORSエラーの場合は `services/src/main.ts` のCORS設定を確認

## 📄 ライセンス

MIT

## 🤝 コントリビューション

プルリクエストを歓迎します！

---

✨ Happy Coding!

