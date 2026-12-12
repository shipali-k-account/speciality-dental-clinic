import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Appointment } from "@/lib/models/Appointment";
import { appointmentSchema, fieldErrors } from "@/lib/appointment-schema";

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

  const parsed = appointmentSchema.safeParse(body);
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
    const appointment = await Appointment.create(parsed.data);

    return NextResponse.json(
      {
        success: true,
        appointment: {
          id: appointment._id.toString(),
          date: appointment.date,
          timeSlot: appointment.timeSlot,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Appointment error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again or call the clinic." },
      { status: 500 },
    );
  }
}
