// import { NextResponse } from "next/server";
// import { connectDB } from "@/lib/db";
// import Contact from "@/models/Contact";

// type Params = {
//   params: { id: string };
// };

// // GET a single contact
// export async function GET(_: Request, { params }: Params) {
//   try {
//     await connectDB();
//     const contact = await Contact.findById(params.id).lean();

//     if (!contact) {
//       return NextResponse.json({ error: "Contact not found" }, { status: 404 });
//     }

//     return NextResponse.json(contact);
//   } catch (err) {
//     console.error("GET /api/contacts/[id] error:", err);
//     return NextResponse.json(
//       { error: "Failed to fetch contact" },
//       { status: 500 }
//     );
//   }
// }

// // UPDATE (activate/deactivate, verify/unverify, etc.)
// export async function PUT(request: Request, { params }: Params) {
//   try {
//     const body = await request.json();

//     await connectDB();

//     const updated = await Contact.findByIdAndUpdate(
//       params.id,
//       { $set: body },
//       { new: true }
//     ).lean();

//     if (!updated) {
//       return NextResponse.json({ error: "Contact not found" }, { status: 404 });
//     }

//     return NextResponse.json(updated);
//   } catch (err) {
//     console.error("PUT /api/contacts/[id] error:", err);
//     return NextResponse.json(
//       { error: "Failed to update contact" },
//       { status: 500 }
//     );
//   }
// }

// // DELETE a contact
// export async function DELETE(_: Request, { params }: Params) {
//   try {
//     await connectDB();

//     const deleted = await Contact.findByIdAndDelete(params.id).lean();

//     if (!deleted) {
//       return NextResponse.json({ error: "Contact not found" }, { status: 404 });
//     }

//     return NextResponse.json({ success: true });
//   } catch (err) {
//     console.error("DELETE /api/contacts/[id] error:", err);
//     return NextResponse.json(
//       { error: "Failed to delete contact" },
//       { status: 500 }
//     );
//   }
// }
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Contact from "@/models/Contact";

// NOTE: params can be awaited if typed as Promise
type Params = { params: { id: string } };

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> } // match Next.js expected type
) {
  try {
    const { id } = await context.params;
    await connectDB();
    const contact = await Contact.findById(id).lean();
    if (!contact) return NextResponse.json({ error: "Contact not found" }, { status: 404 });
    return NextResponse.json(contact);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch contact" }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    await connectDB();
    const updated = await Contact.findByIdAndUpdate(id, body, { new: true }).lean();
    if (!updated) return NextResponse.json({ error: "Contact not found" }, { status: 404 });
    return NextResponse.json(updated);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update contact" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    await connectDB();
    const deleted = await Contact.findByIdAndDelete(id).lean();
    if (!deleted) return NextResponse.json({ error: "Contact not found" }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to delete contact" }, { status: 500 });
  }
}
