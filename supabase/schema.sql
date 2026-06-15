-- 企業調査レポートテーブル
create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending', 'completed', 'error')),

  -- 基本情報
  overview text,
  business_description text,
  founded_year text,
  headquarters text,
  employees text,
  industry text,
  website text,
  stock_ticker text,
  stock_exchange text,

  -- 構造化データ (JSONB)
  financials jsonb,          -- FinancialData[]
  key_products jsonb,        -- string[]
  competitors jsonb,         -- string[]
  recent_news jsonb,         -- NewsItem[]

  -- Raw data
  raw_content text,
  error_message text
);

-- updated_at を自動更新するトリガー
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger reports_updated_at
  before update on reports
  for each row execute function update_updated_at();

-- インデックス
create index if not exists reports_created_at_idx on reports (created_at desc);
create index if not exists reports_company_name_idx on reports (company_name);
create index if not exists reports_status_idx on reports (status);

-- RLS は無効化（サービスロールキーでサーバーサイドからのみアクセス）
alter table reports disable row level security;
