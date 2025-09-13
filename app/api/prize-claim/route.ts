import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import prisma from "@/lib/prisma/client";
// If you prefer no external deps, replace with the simpler regex-only zod above.
import { z } from "zod";

const addrSchema = z.object({
  address: z.string().regex(/^0x[a-fA-F0-9]{40}$/, "invalidBep20"),
});

// TODO: replace with a DB-driven winners list
const WINNERS = new Set<string>([
  // "userId_1", "userId_2"
]);

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    const userId = session?.user?.id;
    if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

    if (!WINNERS.has(userId)) {
      return NextResponse.json({ error: "notWinner" }, { status: 403 });
    }

    const body = await req.json();
    const parse = addrSchema.safeParse(body);
    if (!parse.success) {
      return NextResponse.json({ error: "invalidBep20" }, { status: 400 });
    }

    const address = body.address.toLowerCase().trim(); // normalize

    const claim = await prisma.prizeClaim.upsert({
      where: { userId },
      update: { address, network: "SOLANA", asset: "USDC", locked: true },
      create:  { userId, address, network: "SOLANA", asset: "USDC", locked: true },
      include: { user: { select: { email: true } } },
    });

    return NextResponse.json({ ok: true, claim });
  } catch (e) {
    console.error("prize-claim error:", e);
    return NextResponse.json({ error: "serverError" }, { status: 500 });
  }
}
