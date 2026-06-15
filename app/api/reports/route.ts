import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";

export async function GET() {
  try {
    const supabase = createServiceClient();

    const { data: reports, error } = await supabase
      .from("reports")
      .select("id, company_name, status, overview, industry, created_at, updated_at")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      console.error("Fetch error:", error);
      return NextResponse.json({ error: "レポートの取得に失敗しました。" }, { status: 500 });
    }

    return NextResponse.json({ reports }, { status: 200 });
  } catch (error) {
    console.error("Unexpected error:", error);
    return NextResponse.json({ error: "予期しないエラーが発生しました。" }, { status: 500 });
  }
}
