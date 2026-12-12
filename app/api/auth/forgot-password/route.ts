import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/lib/models/User";
import { fieldErrors, forgotPasswordSchema } from "@/lib/auth-schemas";
import { sendPasswordResetEmail } from "@/lib/mailer";
import { siteUrl } from "@/lib/site";
import {
  RESET_TOKEN_TTL_MS,
  createResetToken,
  hashResetToken,
} from "@/lib/reset-token";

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

  const parsed = forgotPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the details.", fieldErrors: fieldErrors(parsed.error) },
      { status: 422 },
    );
  }

  const { email } = parsed.data;

  try {
    await connectToDatabase();

    const user = await User.findOne({ email });
    if (user) {
      const token = createResetToken();
      user.resetTokenHash = hashResetToken(token);
      user.resetTokenExpiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS);
      await user.save();

      try {
        await sendPasswordResetEmail(
          email,
          `${siteUrl}/reset-password?token=${token}`,
        );
      } catch (emailError) {
        console.error("Password reset email error:", emailError);
      }
    }

    return NextResponse.json({
      success: true,
      message:
        "If an account exists for that email, a reset link has been sent.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
