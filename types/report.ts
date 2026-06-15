export interface Report {
  id: string;
  company_name: string;
  created_at: string;
  updated_at: string;
  status: "pending" | "completed" | "error";
  overview: string | null;
  business_description: string | null;
  founded_year: string | null;
  headquarters: string | null;
  employees: string | null;
  industry: string | null;
  website: string | null;
  stock_ticker: string | null;
  stock_exchange: string | null;
  financials: FinancialData[] | null;
  key_products: string[] | null;
  competitors: string[] | null;
  recent_news: NewsItem[] | null;
  raw_content: string | null;
  error_message: string | null;
}

export interface FinancialData {
  period: string;
  revenue: string | null;
  operating_income: string | null;
  net_income: string | null;
  total_assets: string | null;
  notes: string | null;
}

export interface NewsItem {
  title: string;
  summary: string;
  date: string | null;
}
