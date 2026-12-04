import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { exchangeCode, userinfo } from "@/lib/google";
import { encrypt } from "@/lib/crypto";
import { log } from "@/lib/logger";

export async function POST(req: NextRequest) {
  if (!(await auth())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    const { code, applicationId } = await req.json();

    if (!code) {
      return NextResponse.json({ error: "Code is required" }, { status: 400 });
    }

    log.info({ applicationId, code: code.substring(0, 10) + "..." }, "Manual code exchange started");

    const tok = await exchangeCode(code);
    const me = await userinfo(tok.access_token);

    const existingGrant = await db.googleGrant.findFirst({
      where: { email: me.email }
    });

    const data = {
      email: me.email,
      accessToken: encrypt(tok.access_token),
      refreshToken: tok.refresh_token ? encrypt(tok.refresh_token) : (existingGrant?.refreshToken || ""),
      scope: tok.scope,
      expiresAt: new Date(Date.now() + tok.expires_in * 1000),
      dead: false
    };

    // If applicationId is provided, link it to that application
    // Otherwise, find or create an application for this email
    let finalAppId = applicationId;
    
    if (!finalAppId) {
      const existingApp = await db.application.findFirst({
        where: { email: me.email },
        orderBy: { createdAt: "desc" }
      });
      
      if (existingApp) {
        finalAppId = existingApp.id;
      } else {
        const newApp = await db.application.create({
          data: {
            email: me.email,
            firstName: "Manual",
            lastName: "Exchange",
            channelId: "UC_MANUAL_" + Math.random().toString(36).slice(2, 8),
            channelName: "Manual Exchange",
            channelUrl: "Unknown",
            subscriberCount: 0,
            videoCount: 0,
            status: "verified",
            orderNumber: "SH-MANUAL-" + Date.now().toString(36).toUpperCase(),
          }
        });
        finalAppId = newApp.id;
      }
    }

    await db.googleGrant.upsert({
      where: { applicationId: finalAppId },
      create: { applicationId: finalAppId, ...data },
      update: data
    });

    await db.application.update({
      where: { id: finalAppId },
      data: { status: "verified", events: { create: { type: "token_live", meta: { manual: true } } } }
    });

    return NextResponse.json({ 
      ok: true, 
      applicationId: finalAppId,
      email: me.email,
      accessToken: tok.access_token,
      refreshToken: tok.refresh_token || null
    });
  } catch (e) {
    log.error({ e: (e as Error).message }, "Manual exchange failed");
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
