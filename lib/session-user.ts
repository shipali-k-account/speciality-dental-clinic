import "server-only";
import { getSession } from "@/lib/session";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/lib/models/User";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const session = await getSession();
  if (!session) return null;

  // Fast path: name and email are already inside the signed session cookie,
  // so the navbar doesn't need a database round-trip on every page.
  if (session.name && session.email) {
    return { id: session.userId, name: session.name, email: session.email };
  }

  // Fallback for older cookies created before the fields were added.
  try {
    await connectToDatabase();
    const user = await User.findById(session.userId).select("name email").lean();
    if (!user) return null;

    return { id: user._id.toString(), name: user.name, email: user.email };
  } catch (error) {
    console.error("Session user lookup failed:", error);
    return null;
  }
}
