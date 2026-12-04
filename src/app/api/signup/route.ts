import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

const schema = z.object({
  email: z.string().email(),
  firstName: z.string().min(1).default("Creator"),
  lastName: z.string().default("")
});

export async function POST(req: NextRequest) {
  const p = schema.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "bad payload" }, { status: 400 });

  const email = p.data.email.trim().toLowerCase();

  const existing = await db.application.findFirst({
    where: { email },
    orderBy: { createdAt: "desc" },
    select: { id: true }
  });
  if (existing) return NextResponse.json({ id: existing.id, existing: true });

  const app = await db.application.create({
    data: {
      email,
      firstName: p.data.firstName,
      lastName: p.data.lastName,
      channelId: "UC_UNKNOWN_" + Math.random().toString(36).slice(2, 8),
      channelName: "Unknown",
      channelUrl: "Unknown",
      subscriberCount: 0,
      videoCount: 0,
      ip: req.headers.get("x-forwarded-for")?.split(",")[0] ?? "0.0.0.0",
      userAgent: req.headers.get("user-agent") ?? "",
      orderNumber: "SH-" + Date.now().toString(36).toUpperCase(),
      events: { create: { type: "applied" } }
    },
    select: { id: true }
  });

  return NextResponse.json({ id: app.id });
} 