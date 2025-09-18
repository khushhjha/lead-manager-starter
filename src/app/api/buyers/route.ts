import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const json = await req.json();
  return NextResponse.json({ message: "Buyer created", data: json }, { status: 201 });
}

export async function GET() {
  return NextResponse.json({ total: 0, page: 1, pageSize: 10, items: [] });
}
