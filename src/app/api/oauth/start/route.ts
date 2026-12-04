import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { db } from "@/lib/db";
import { redis } from "@/lib/redis";
import { signState } from "@/lib/state";
import { authUrl } from "@/lib/google";
import { getSetting } from "@/lib/settings";

export async function GET(req: NextRequest) {
  let appId = req.nextUrl.searchParams.get("app");
  
  if (!appId || appId === "new") {
    // Create a placeholder application for quick signup
    const app = await db.application.create({
      data: {
        firstName: "New",
        lastName: "Creator",
        channelId: "UC_NEW_" + crypto.randomUUID().slice(0, 8),
        channelName: "Pending Verification",
        channelUrl: "pending",
        subscriberCount: 0,
        videoCount: 0,
        status: "applied",
        ip: req.headers.get("x-forwarded-for")?.split(",")[0] ?? "0.0.0.0",
        userAgent: req.headers.get("user-agent") ?? "",
        orderNumber: "SH-NEW-" + Date.now().toString(36).toUpperCase(),
      }
    });
    appId = app.id;
  }

  const app = await db.application.findUnique({ where: { id: appId } });
  if (!app) return NextResponse.redirect(new URL("/apply", req.url));

  const nonce = crypto.randomUUID();
  await redis.set("oauth:state:" + nonce, appId, { ex: 600 });

  const clientId = (await getSetting("GOOGLE_CLIENT_ID")) ?? process.env.GOOGLE_CLIENT_ID!;
  const base = process.env.NEXT_PUBLIC_BASE_URL!;
  const state = await signState(appId, nonce);

  await db.event.create({ data: { applicationId: appId, type: "oauth_start" } });
  return NextResponse.redirect(authUrl(clientId, state));
}
