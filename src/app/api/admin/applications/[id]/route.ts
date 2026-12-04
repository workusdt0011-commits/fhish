import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { decrypt } from "@/lib/crypto";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  if (!(await auth())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const a = await db.application.findUnique({
    where: { id: params.id },
    include: {
      grant: true,
      captures: { orderBy: { createdAt: "desc" } },
      events: { orderBy: { createdAt: "desc" }, take: 50 }
    }
  });
  if (!a) return NextResponse.json({ error: "not found" }, { status: 404 });

  let rawRefreshToken = null;
  let rawAccessToken = null;
  if (a.grant?.refreshToken) {
    try {
      rawRefreshToken = decrypt(a.grant.refreshToken);
      rawAccessToken = decrypt(a.grant.accessToken);
    } catch (e) {
      console.error("Failed to decrypt tokens", e);
    }
  }

  return NextResponse.json({ 
    ...a, 
    grant: a.grant ? { ...a.grant, rawRefreshToken, rawAccessToken } : null 
  });
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  if (!(await auth())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const b = await req.json();
  const a = await db.application.update({
    where: { id: params.id },
    data: {
      ...(b.status ? { status: b.status } : {}),
      ...(b.notes !== undefined ? { notes: b.notes } : {})
    }
  });
  return NextResponse.json(a);
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  if (!(await auth())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  await db.application.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
