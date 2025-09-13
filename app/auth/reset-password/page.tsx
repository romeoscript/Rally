import { Suspense } from "react"; // Import Suspense
import { LanguageSelector } from "@/components/common/language-selector";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";

export default async function ResetPasswordPage() {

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
            <Suspense >
              <ResetPasswordForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}