import { NextResponse } from "next/server";
import { workflowTemplate, downloadFileName } from "@/lib/template";

export function GET(): NextResponse {
  return new NextResponse(JSON.stringify(workflowTemplate, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${downloadFileName}"`
    }
  });
}
