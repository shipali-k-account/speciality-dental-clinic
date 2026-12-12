import Navbar from "@/components/layout/Navbar";
import { getSessionUser } from "@/lib/session-user";

export default async function NavbarWithSession() {
  const user = await getSessionUser();
  return <Navbar initialUser={user} />;
}
