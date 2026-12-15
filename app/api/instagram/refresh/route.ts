import { NextResponse } from "next/server";

export async function GET(req: Request) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return NextResponse.json({ error: "INSTAGRAM_ACCESS_TOKEN is not set" }, { status: 500 });

  const res = await fetch(
    `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${token}`,
    { cache: "no-store" },
  );
  const data = (await res.json()) as { access_token?: string; expires_in?: number; error?: { message: string } };
  if (!res.ok || !data.expires_in) {
    console.error("Instagram token refresh failed", data.error?.message);
    return NextResponse.json({ error: data.error?.message ?? "Refresh failed" }, { status: 502 });
  }

  const expires = new Date(Date.now() + data.expires_in * 1000).toISOString();
  const changed = data.access_token !== token;
  console.log(`Instagram token refreshed; expires ${expires}${changed ? "; NEW TOKEN RETURNED, update INSTAGRAM_ACCESS_TOKEN" : ""}`);
  return NextResponse.json({ ok: true, expires, tokenChanged: changed });
}
