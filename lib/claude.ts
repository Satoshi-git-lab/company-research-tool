import Anthropic from "@anthropic-ai/sdk";
import type { WebSearchTool20260209 } from "@anthropic-ai/sdk/resources/messages/messages";
import type { FinancialData, NewsItem } from "@/types/report";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

export interface ResearchResult {
  overview: string;
  business_description: string;
  founded_year: string | null;
  headquarters: string | null;
  employees: string | null;
  industry: string | null;
  website: string | null;
  stock_ticker: string | null;
  stock_exchange: string | null;
  financials: FinancialData[];
  key_products: string[];
  competitors: string[];
  recent_news: NewsItem[];
  raw_content: string;
}

const SYSTEM_PROMPT = `あなたは企業調査の専門家です。与えられた企業名についてweb_searchツールを使って徹底的に調査し、以下の情報を収集してください：

1. 企業概要（事業内容、設立年、本社所在地、従業員数、業界）
2. 公式ウェブサイト、株式ティッカーシンボル、上場取引所
3. 主要製品・サービス
4. 競合他社
5. 直近の決算データ（売上高、営業利益、純利益、総資産など）- 複数期分あれば収集
6. 最近のニュース・トピック

調査が完了したら、収集した情報を必ず以下のJSONフォーマットで出力してください：

\`\`\`json
{
  "overview": "企業の一言概要",
  "business_description": "事業内容の詳細説明（3〜5文）",
  "founded_year": "設立年（例: 1946）またはnull",
  "headquarters": "本社所在地またはnull",
  "employees": "従業員数（例: 約10万人）またはnull",
  "industry": "業界（例: 自動車製造）またはnull",
  "website": "公式URLまたはnull",
  "stock_ticker": "ティッカーシンボル（例: 7203）またはnull",
  "stock_exchange": "取引所（例: 東証プライム）またはnull",
  "financials": [
    {
      "period": "期間（例: 2024年3月期）",
      "revenue": "売上高（例: 45.1兆円）またはnull",
      "operating_income": "営業利益またはnull",
      "net_income": "純利益またはnull",
      "total_assets": "総資産またはnull",
      "notes": "補足事項またはnull"
    }
  ],
  "key_products": ["製品・サービス1", "製品・サービス2"],
  "competitors": ["競合他社1", "競合他社2"],
  "recent_news": [
    {
      "title": "ニュースタイトル",
      "summary": "概要",
      "date": "日付またはnull"
    }
  ]
}
\`\`\`

できる限り正確で最新の情報を収集してください。`;

const WEB_SEARCH_TOOL: WebSearchTool20260209 = {
  type: "web_search_20260209",
  name: "web_search",
};

export async function researchCompany(companyName: string): Promise<ResearchResult> {
  const response = await client.messages.create({
    model: "claude-opus-4-8",
    max_tokens: 8192,
    thinking: { type: "adaptive" },
    system: SYSTEM_PROMPT,
    tools: [WEB_SEARCH_TOOL],
    messages: [
      {
        role: "user",
        content: `「${companyName}」について詳しく調査してください。web_searchを複数回使って最新情報を収集し、企業調査レポートを作成してください。`,
      },
    ],
  });

  // Collect all text blocks from the response
  const textBlocks = response.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text);

  const rawContent = textBlocks.join("\n");

  // Extract JSON from the response
  const jsonMatch = rawContent.match(/```json\s*([\s\S]*?)\s*```/);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[1]) as ResearchResult;
      return { ...parsed, raw_content: rawContent };
    } catch {
      // fall through to fallback
    }
  }

  // Fallback if JSON parsing fails
  return {
    overview: `${companyName}の調査結果`,
    business_description: rawContent.slice(0, 1000) || "情報を取得できませんでした。",
    founded_year: null,
    headquarters: null,
    employees: null,
    industry: null,
    website: null,
    stock_ticker: null,
    stock_exchange: null,
    financials: [],
    key_products: [],
    competitors: [],
    recent_news: [],
    raw_content: rawContent,
  };
}
