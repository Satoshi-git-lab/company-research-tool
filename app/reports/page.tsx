import Link from "next/link";
import type { Report } from "@/types/report";

async function getReports() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/reports`, {
    cache: "no-store",
  });
  if (!res.ok) return [];
  const data = await res.json();
  return (data.reports as Report[]) || [];
}

function statusBadge(status: Report["status"]) {
  if (status === "completed") {
    return (
      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full">
        完了
      </span>
    );
  }
  if (status === "pending") {
    return (
      <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
        調査中
      </span>
    );
  }
  return (
    <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded-full">
      エラー
    </span>
  );
}

export default async function ReportsPage() {
  const reports = await getReports();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">レポート一覧</h2>
        <Link
          href="/"
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          + 新規調査
        </Link>
      </div>

      {reports.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-4">📋</p>
          <p className="text-lg font-medium">レポートがありません</p>
          <p className="text-sm mt-2">
            <Link href="/" className="text-blue-600 hover:underline">
              企業を調査する
            </Link>
            と、ここにレポートが表示されます。
          </p>
        </div>
      ) : (
        <div className="grid gap-3">
          {reports.map((report) => (
            <Link
              key={report.id}
              href={`/reports/${report.id}`}
              className="block bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md hover:border-blue-300 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold text-gray-900 truncate">
                      {report.company_name}
                    </h3>
                    {statusBadge(report.status)}
                  </div>
                  {report.industry && (
                    <span className="inline-block text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full mr-2">
                      {report.industry}
                    </span>
                  )}
                  {report.overview && (
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{report.overview}</p>
                  )}
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-gray-400">
                    {new Date(report.created_at).toLocaleDateString("ja-JP")}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
