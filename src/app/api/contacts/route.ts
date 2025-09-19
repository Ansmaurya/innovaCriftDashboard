// src/app/api/contacts/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Contact, { IContact } from "@/models/Contact";

export async function GET() {
  try {
    await connectDB();
    const contacts = await Contact.find().sort({ name: 1 }).lean();
    return NextResponse.json(contacts);
  } catch (err) {
    console.error("GET /api/contacts error:", err);
    return NextResponse.json({ error: "Failed to fetch contacts" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<IContact>;

    // ✅ Input validation
    if (!body.name || !body.id) {
      return NextResponse.json(
        { error: "Name and ID are required" },
        { status: 400 }
      );
    }

    await connectDB();

    // ✅ Create new contact
    const created = await Contact.create({
      name: body.name,
      id: body.id,
      status: body.status ?? "Inactive",
      location: body.location ?? "",
      verified: body.verified ?? false,
      referral: body.referral ?? "",
      value: body.value ?? 0,
       avatar:
        body.avatar ??
        "https://raw.githubusercontent.com/origin-space/origin-images/refs/heads/main/exp1/avatar-40-05_xli7l8.jpg", 
    });

    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("POST /api/contacts error:", err);
    return NextResponse.json(
      { error: "Failed to create contact" },
      { status: 500 }
    );
  }
}
