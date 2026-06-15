import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { researchCompany } from "@/lib/claude";

export const maxDuration = 300; // 5 minutes for long research tasks

export async function POST(req: NextRequest) {
  try {
    const { companyName } = await req.json();

    if (!companyName || typeof companyName !== "string" || !companyName.trim()) {
      return NextResponse.json({ error: "企業名を入力してください。" }, { status: 400 });
    }

    const name = companyName.trim();
    const supabase = createServiceClient();

    // Create a pending report entry
    const { data: report, error: insertError } = await supabase
      .from("reports")
      .insert({
        company_name: name,
        status: "pending",
      })
      .select()
      .single();

    if (insertError || !report) {
      console.error("Insert error:", insertError);
      return NextResponse.json({ error: "レポートの作成に失敗しました。" }, { status: 500 });
    }

    try {
      // Research the company using Claude with web_search
      const result = await researchCompany(name);

      // Update the report with the research results
      const { data: updatedReport, error: updateError } = await supabase
        .from("reports")
        .update({
          status: "completed",
          overview: result.overview,
          business_description: result.business_description,
          founded_year: result.founded_year,
          headquarters: result.headquarters,
          employees: result.employees,
          industry: result.industry,
          website: result.website,
          stock_ticker: result.stock_ticker,
          stock_exchange: result.stock_exchange,
          financials: result.financials,
          key_products: result.key_products,
          competitors: result.competitors,
          recent_news: result.recent_news,
          raw_content: result.raw_content,
        })
        .eq("id", report.id)
        .select()
        .single();

      if (updateError) {
        console.error("Update error:", updateError);
        return NextResponse.json({ error: "レポートの保存に失敗しました。" }, { status: 500 });
      }

      return NextResponse.json({ report: updatedReport }, { status: 200 });
    } catch (researchError) {
      console.error("Research error:", researchError);

      // Mark report as error
      await supabase
        .from("reports")
        .update({
          status: "error",
          error_message: researchError instanceof Error ? researchError.message : "調査中にエラーが発生しました。",
        })
        .eq("id", report.id);

      return NextResponse.json({ error: "企業調査中にエラーが発生しました。" }, { status: 500 });
    }
  } catch (error) {
    console.error("Unexpected error:", error);
    return NextResponse.json({ error: "予期しないエラーが発生しました。" }, { status: 500 });
  }
}
