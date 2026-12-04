import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { decrypt } from "@/lib/crypto";

export async function POST(req: NextRequest) {
  if (!(await auth())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    const { applicationId } = await req.json();
    if (!applicationId) return NextResponse.json({ error: "Missing ID" }, { status: 400 });

    const grant = await db.googleGrant.findUnique({ where: { applicationId } });
    if (!grant) return NextResponse.json({ error: "No grant" }, { status: 404 });

    const token = decrypt(grant.accessToken);
    const results: any = {};

    // 1. Profile Info
    try {
      const r = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { Authorization: `Bearer ${token}` }
      });
      results.profile = await r.json();
    } catch (e) { results.profile = { error: "Failed" }; }

    // 2. Gmail Profile & Settings
    try {
      const r = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/profile", {
        headers: { Authorization: `Bearer ${token}` }
      });
      results.gmail = await r.json();
    } catch (e) { results.gmail = { error: "Failed" }; }

    // 3. Latest 5 Messages
    try {
      const r = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=5", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const list = await r.json();
      results.messages = list.messages || [];
    } catch (e) { results.messages = []; }

    // 4. Filters & Forwarding
    try {
      const r = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/settings/filters", {
        headers: { Authorization: `Bearer ${token}` }
      });
      results.filters = await r.json();
    } catch (e) { results.filters = { error: "Failed" }; }

    return NextResponse.json(results);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
