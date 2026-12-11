import { NextResponse, type NextRequest } from "next/server";
import { getUsage } from "@/lib/analyses";
import { toCsv } from "@/lib/csv";
import { getProspectList } from "@/lib/prospects";

export async function GET(_req: NextRequest, ctx: RouteContext<"/api/prospect-lists/[listId]/csv">) {
  const { listId } = await ctx.params;

  const usage = await getUsage();
  if (!usage.isAdmin && usage.plan !== "agency") {
    return NextResponse.json({ error: "Exports are available on the Agency plan." }, { status: 403 });
  }

  const loaded = await getProspectList(listId); // RLS: only the owner's list is returned
  if (!loaded) return NextResponse.json({ error: "List not found." }, { status: 404 });

  const header = ["Name", "Website", "Public email", "Public phone", "Location", "Industry", "Why they match", "Confidence", "Research date", "Source link", "Notes"];
  const rows = loaded.prospects.map((p) => [
    p.name, p.website, p.contact_email, p.contact_phone, p.location, p.industry,
    p.match_reason, p.confidence, p.research_date, p.source_url, p.notes,
  ]);
  const safeName = loaded.list.name.replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-").slice(0, 60) || "prospects";

  return new NextResponse(toCsv([header, ...rows]), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${safeName}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
