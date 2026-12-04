import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { decrypt } from "@/lib/crypto";
import { refreshGrant } from "@/lib/google";
import { log } from "@/lib/logger";

export async function POST(req: NextRequest) {
  if (!(await auth())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    const { applicationId } = await req.json();

    if (!applicationId) {
      return NextResponse.json({ error: "Application ID is required" }, { status: 400 });
    }

    let grant = await db.googleGrant.findUnique({
      where: { applicationId }
    });

    if (!grant) {
      return NextResponse.json({ error: "No grant found for this application" }, { status: 404 });
    }

    // Auto-refresh if expired or near expiry (within 5 mins)
    if (new Date(grant.expiresAt).getTime() < Date.now() + 5 * 60 * 1000) {
      log.info({ applicationId }, "Token expired or near expiry, refreshing before test");
      await refreshGrant(grant.id);
      grant = await db.googleGrant.findUnique({ where: { id: grant.id } });
      if (!grant) return NextResponse.json({ error: "Grant lost after refresh" }, { status: 500 });
    }

    let accessToken = decrypt(grant.accessToken);

    // Test the token against Google's userinfo endpoint
    let res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    });

    if (res.status === 401) {
      log.info({ applicationId }, "Got 401 during test, attempting emergency refresh");
      await refreshGrant(grant.id);
      const updatedGrant = await db.googleGrant.findUnique({ where: { id: grant.id } });
      if (updatedGrant) {
        accessToken = decrypt(updatedGrant.accessToken);
        res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: {
            Authorization: `Bearer ${accessToken}`
          }
        });
      }
    }

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json({ 
        ok: false, 
        status: res.status, 
        error: data.error_description || data.error || "Token is invalid or expired" 
      });
    }

    return NextResponse.json({ 
      ok: true, 
      data 
    });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
