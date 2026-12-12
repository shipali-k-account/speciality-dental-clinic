import { Suspense } from "react";
import type { Metadata } from "next";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Choose a new password for your Smile Studio Dental Clinic account.",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <main id="main" className="flex-1">
      <section className="pb-16 pt-28 sm:pb-20 sm:pt-32">
        <div className="container-page w-full max-w-lg">
          <Suspense fallback={null}>
            <ResetPasswordForm />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
