import { NextResponse } from "next/server";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  return NextResponse.json({ id, message: "Buyer details" });
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  const json = await req.json();
  return NextResponse.json({ id, message: "Buyer updated", data: json });
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  return NextResponse.json({ id, message: "Buyer deleted" });
}
