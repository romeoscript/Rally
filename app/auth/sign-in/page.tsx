import { LanguageSelector } from "@/components/common/language-selector";
import Link from "next/link";
import SignInForm from "@/components/auth/sign-in-form";
import Image from "next/image";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth/auth";

export default async function LoginPage() {

    const session = await auth.api.getSession({ headers: await headers() });
    
      if (session?.user) {
        return redirect("/dashboard");
      }

  return (
      
      <div className="relative z-10 min-h-screen flex flex-col">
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

        <main className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            <SignInForm />
          </div>
        </main>
      </div>
   
  );
}
