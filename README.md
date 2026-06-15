# 企業調査レポートツール

企業名を入力するとAIが自動でWeb調査し、基本情報・決算データなどをまとめたレポートを作成・保存するWebアプリです。

## 技術スタック

- **フレームワーク**: Next.js 15 (App Router, TypeScript)
- **AI / Web検索**: Claude `claude-opus-4-8` + `web_search_20260209` ツール
- **データベース**: Supabase (PostgreSQL)
- **デプロイ**: Vercel
- **スタイル**: Tailwind CSS

## セットアップ

### 1. パッケージのインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env.local` を編集して各APIキーを設定してください：

```
ANTHROPIC_API_KEY=your_anthropic_api_key_here
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here
```

### 3. Supabaseのセットアップ

Supabase の SQL エディタで `supabase/schema.sql` を実行してテーブルを作成してください。

### 4. 開発サーバーの起動

```bash
npm run dev
```

## Vercelへのデプロイ

### 1. GitHubにプッシュ

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/company-research-tool.git
git push -u origin main
```

### 2. Vercelでインポート

[vercel.com](https://vercel.com) でGitHubリポジトリをインポートし、以下の環境変数を設定：

| 変数名 | 値 |
|--------|-----|
| `ANTHROPIC_API_KEY` | AnthropicのAPIキー |
| `NEXT_PUBLIC_SUPABASE_URL` | SupabaseプロジェクトURL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase匿名キー |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabaseサービスロールキー |
| `NEXT_PUBLIC_SITE_URL` | デプロイ後のURL（例: https://your-app.vercel.app） |

## 機能

- 企業名を入力するだけでAIがWeb検索して自動調査
- 基本情報（業界・設立年・本社・従業員数）を自動収集
- 直近の決算データ（売上高・営業利益・純利益・総資産）を表形式で表示
- 主要製品・競合他社・最新ニュースも収集
- 過去のレポートを一覧・検索

## API

| エンドポイント | メソッド | 説明 |
|---------------|---------|------|
| `/api/research` | POST | 企業調査を実行してレポートを作成 |
| `/api/reports` | GET | レポート一覧を取得 |
| `/api/reports/[id]` | GET | レポート詳細を取得 |
| `/api/reports/[id]` | DELETE | レポートを削除 |
