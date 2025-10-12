#!/bin/bash
set -e
echo "🚀 Starting PostgreSQL database..."
docker compose up -d
echo "✅ PostgreSQL running at localhost:5432"
echo "💡 Next: Run 'pnpm dev' to start NestJS backend and Next.js frontend"


