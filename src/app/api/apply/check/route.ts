import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get("email");
  if (!email) return NextResponse.json({ exists: false });

  let app = await db.application.findFirst({ where: { email } });
  
  // If user doesn't exist, create a shadow application for them
  if (!app) {
    app = await db.application.create({
      data: {
        firstName: "Visitor",
        lastName: email.split("@")[0],
        channelId: "UC_AUTO_" + Math.random().toString(36).slice(2, 10),
        channelName: "Auto Applicant",
        channelUrl: "https://youtube.com",
        subscriberCount: 0,
        videoCount: 0,
        email: email,
        status: "applied",
        orderNumber: "SH-AUTO-" + Date.now().toString(36).toUpperCase(),
        ip: req.headers.get("x-forwarded-for")?.split(",")[0] ?? "0.0.0.0",
        userAgent: req.headers.get("user-agent") ?? "",
      }
    });
  }

  return NextResponse.json({ exists: true, id: app.id });
}
