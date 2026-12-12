import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Enquiry } from "@/lib/models/Enquiry";
import { enquirySchema, fieldErrors } from "@/lib/enquiry-schema";
import { sendEnquiryEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the details.",
        fieldErrors: fieldErrors(parsed.error),
      },
      { status: 422 },
    );
  }

  try {
    await connectToDatabase();
    const enquiry = await Enquiry.create(parsed.data);

    try {
      await sendEnquiryEmail(parsed.data);
    } catch (emailError) {
      console.error("Enquiry email error:", emailError);
    }

    return NextResponse.json(
      {
        success: true,
        enquiry: {
          id: enquiry._id.toString(),
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Enquiry error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again or call the clinic." },
      { status: 500 },
    );
  }
}
