import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Profile from "@/models/Profile";

export async function GET() {
  await dbConnect();
  const profile = await Profile.findOne().sort({ createdAt: -1 });
  return NextResponse.json(profile);
}

export async function POST(req: NextRequest) {
  await dbConnect();
  const body = await req.json();
  const profile = await Profile.create(body);
  return NextResponse.json(profile, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  await dbConnect();
  const body = await req.json();
  const { id, ...data } = body;
  const profile = await Profile.findByIdAndUpdate(id, data, { new: true });
  return NextResponse.json(profile);
}

export async function DELETE(req: NextRequest) {
  await dbConnect();
  const { id } = await req.json();
  await Profile.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}