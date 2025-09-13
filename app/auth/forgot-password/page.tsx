// app/auth/forgot-password/page.tsx
import { Suspense } from "react";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { LanguageSelector } from "@/components/common/language-selector";
import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";

export default async function ForgotPasswordPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (session?.user) {
    return redirect("/dashboard");
  }

  return (
    <div>
      <header className="p-4 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <Image
            src="/rt-logo.svg"
            alt="RallyPoint Logo"
            width={36}
            height={36}
            className="relative z-10"
            priority
          />
          <div className="text-white font-bold text-2xl">RallyPoint</div>
        </Link>
        <LanguageSelector />
      </header>
      <div className="min-h-screen bg-[#000000]">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-md mx-auto">
            <Suspense fallback={
              <div className="flex items-center justify-center h-64">
                <div className="text-white">Loading...</div>
              </div>
            }>
              <ForgotPasswordForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}