import type { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account",
  description:
    "Create an account at Smile Studio Dental Clinic to manage appointments and enquiries.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <main id="main" className="flex-1">
      <section className="pb-16 pt-28 sm:pb-20 sm:pt-32">
        <div className="container-page w-full max-w-lg">
          <RegisterForm />
        </div>
      </section>
    </main>
  );
}
