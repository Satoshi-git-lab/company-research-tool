import Link from "next/link";
import { notFound } from "next/navigation";
import type { Report, FinancialData, NewsItem } from "@/types/report";

async function getReport(id: string): Promise<Report | null> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/reports/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  const data = await res.json();
  return data.report || null;
}

function InfoRow({ label, value }: { label: string; value: string | null | undefined }) {
  if (!value) return null;
  return (
    <div className="flex gap-2">
      <dt className="text-sm text-gray-500 w-32 flex-shrink-0">{label}</dt>
      <dd className="text-sm text-gray-900 font-medium">{value}</dd>
    </div>
  );
}

export default async function ReportDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const report = await getReport(id);

  if (!report) notFound();

  const financials = (report.financials as FinancialData[]) || [];
  const keyProducts = (report.key_products as string[]) || [];
  const competitors = (report.competitors as string[]) || [];
  const recentNews = (report.recent_news as NewsItem[]) || [];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <Link href="/reports" className="text-sm text-blue-600 hover:text-blue-800">
          ← レポート一覧
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Title section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-blue-200 text-sm mb-1">企業調査レポート</p>
              <h1 className="text-3xl font-bold">{report.company_name}</h1>
              {report.overview && (
                <p className="text-blue-100 mt-2 text-base">{report.overview}</p>
              )}
            </div>
            <div className="text-right text-sm text-blue-200 flex-shrink-0">
              <p>{new Date(report.created_at).toLocaleDateString("ja-JP")}</p>
              {report.stock_ticker && (
                <p className="text-white font-semibold text-lg mt-1">
                  {report.stock_ticker}
                  {report.stock_exchange && (
                    <span className="text-blue-200 text-sm font-normal ml-1">
                      ({report.stock_exchange})
                    </span>
                  )}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Status warning */}
          {report.status === "error" && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              <strong>調査エラー：</strong> {report.error_message || "調査中にエラーが発生しました。"}
            </div>
          )}

          {/* Basic Info */}
          <section>
            <h2 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-100">
              基本情報
            </h2>
            <dl className="space-y-2">
              <InfoRow label="業界" value={report.industry} />
              <InfoRow label="設立年" value={report.founded_year} />
              <InfoRow label="本社" value={report.headquarters} />
              <InfoRow label="従業員数" value={report.employees} />
              <InfoRow label="ウェブサイト" value={report.website} />
            </dl>
          </section>

          {/* Business Description */}
          {report.business_description && (
            <section>
              <h2 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-100">
                事業概要
              </h2>
              <p className="text-gray-700 leading-relaxed">{report.business_description}</p>
            </section>
          )}

          {/* Financial Data */}
          {financials.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-100">
                決算データ
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left px-3 py-2 text-gray-600 font-medium rounded-l-lg">期間</th>
                      <th className="text-right px-3 py-2 text-gray-600 font-medium">売上高</th>
                      <th className="text-right px-3 py-2 text-gray-600 font-medium">営業利益</th>
                      <th className="text-right px-3 py-2 text-gray-600 font-medium">純利益</th>
                      <th className="text-right px-3 py-2 text-gray-600 font-medium rounded-r-lg">総資産</th>
                    </tr>
                  </thead>
                  <tbody>
                    {financials.map((f, i) => (
                      <tr key={i} className="border-t border-gray-100">
                        <td className="px-3 py-2 font-medium text-gray-800">{f.period}</td>
                        <td className="px-3 py-2 text-right text-gray-700">{f.revenue || "—"}</td>
                        <td className="px-3 py-2 text-right text-gray-700">{f.operating_income || "—"}</td>
                        <td className="px-3 py-2 text-right text-gray-700">{f.net_income || "—"}</td>
                        <td className="px-3 py-2 text-right text-gray-700">{f.total_assets || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Key Products & Competitors */}
          <div className="grid md:grid-cols-2 gap-6">
            {keyProducts.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-100">
                  主要製品・サービス
                </h2>
                <ul className="space-y-1">
                  {keyProducts.map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-blue-500 mt-0.5">•</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {competitors.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-100">
                  競合他社
                </h2>
                <ul className="space-y-1">
                  {competitors.map((c, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-orange-400 mt-0.5">•</span>
                      {c}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Recent News */}
          {recentNews.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-100">
                最近のニュース
              </h2>
              <div className="space-y-3">
                {recentNews.map((news, i) => (
                  <div key={i} className="p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-gray-800">{news.title}</h3>
                      {news.date && (
                        <span className="text-xs text-gray-400 flex-shrink-0">{news.date}</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{news.summary}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Footer */}
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
            <span>調査日: {new Date(report.created_at).toLocaleString("ja-JP")}</span>
            <span>Powered by Claude AI + Web Search</span>
          </div>
        </div>
      </div>
    </div>
  );
}
