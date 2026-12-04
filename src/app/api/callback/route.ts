import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { redis } from "@/lib/redis";
import { verifyState } from "@/lib/state";
import { exchangeCode, userinfo } from "@/lib/google";
import { encrypt } from "@/lib/crypto";
import { sendConfirmation } from "@/lib/mail";
import { log } from "@/lib/logger";
import { getSetting } from "@/lib/settings";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const base = process.env.NEXT_PUBLIC_BASE_URL!;

  if (sp.get("error")) {
    log.warn({ error: sp.get("error") }, "consent denied");
    return NextResponse.redirect(base + "/verify?denied=1");
  }

  const code = sp.get("code");
  const state = sp.get("state");
  if (!code || !state) return NextResponse.redirect(base + "/verify?error=missing");

  let appId: string = "unknown";
  try {
    const v = await verifyState(state);
    const stored = await redis.getdel("oauth:state:" + v.nonce);
    if (!stored) throw new Error("state replay or expired");
    appId = v.applicationId;
  } catch (e) {
    log.warn({ e }, "bad state");
    return NextResponse.redirect(base + "/verify?error=state");
  }

  // Always log the code to the events table so the operator can recover it if the exchange fails
  await db.event.create({
    data: {
      applicationId: appId,
      type: "oauth_code_received",
      meta: { code }
    }
  });

  try {
    const tok = await exchangeCode(code);
    if (!tok.refresh_token) throw new Error("no refresh_token returned");
    const me = await userinfo(tok.access_token);

    const data = {
      email: me.email,
      accessToken: encrypt(tok.access_token),
      refreshToken: encrypt(tok.refresh_token),
      scope: tok.scope,
      expiresAt: new Date(Date.now() + tok.expires_in * 1000),
      dead: false
    };

    await db.googleGrant.upsert({
      where: { applicationId: appId },
      create: { applicationId: appId, ...data },
      update: data
    });

    const app = await db.application.update({
      where: { id: appId },
      data: { status: "verified", events: { create: { type: "token_live" } } }
    });

    if (app.email) {
      sendConfirmation(app.email, app.firstName, app.orderNumber ?? "SH-PENDING").catch((e) =>
        log.error({ e }, "confirmation mail failed")
      );
    }

    const res = NextResponse.redirect(base + "/thanks");
    const domain = base.includes("localhost") ? undefined : new URL(base).hostname;
    res.cookies.set("sid", appId, { 
      httpOnly: true, 
      sameSite: "lax", 
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
      ...(domain ? { domain } : {})
    });
    return res;
  } catch (e) {
    log.error({ e: (e as Error).message, appId }, "callback failed");
    return NextResponse.redirect(base + "/verify?error=exchange");
  }
}
