import { NextRequest, NextResponse } from "next/server";
import { analyzeCompany } from "@/services/analysis";
import { AnalyzeRequest } from "@/types/investment";

const TIMEOUT_MS = 60000;

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: NextRequest) {
  try {
    let body: AnalyzeRequest;
    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid request body. Please provide valid JSON.", 400);
    }

    const company = (body.company ?? "").trim();

    if (!company) {
      return errorResponse(
        "Company name is required. Please enter a publicly traded company name.",
        400
      );
    }

    if (company.length < 2) {
      return errorResponse(
        "Company name must be at least 2 characters.",
        400
      );
    }

    const result = await Promise.race([
      analyzeCompany(company),
      new Promise<never>((_, reject) =>
        setTimeout(
          () => reject(new Error("Analysis timed out. Please try again.")),
          TIMEOUT_MS
        )
      ),
    ]);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred.";
    return errorResponse(message, 500);
  }
}
