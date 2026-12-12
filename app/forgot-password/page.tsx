import type { Metadata } from "next";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Reset the password for your Smile Studio Dental Clinic account.",
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return (
    <main id="main" className="flex-1">
      <section className="pb-16 pt-28 sm:pb-20 sm:pt-32">
        <div className="container-page w-full max-w-lg">
          <ForgotPasswordForm />
        </div>
      </section>
    </main>
  );
}
