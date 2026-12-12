import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log In",
  description:
    "Log in to your Smile Studio Dental Clinic account to manage appointments and enquiries.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main id="main" className="flex-1">
      <section className="pb-16 pt-28 sm:pb-20 sm:pt-32">
        <div className="container-page w-full max-w-lg">
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
