import DashboardClient from "@/components/dashboard/DashboardClient";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {

    const session = await auth.api.getSession({ headers: await headers() });
  
    if (!session?.user) {
      return redirect("/auth/sign-in");
    }
  
    const user = session.user;
    
  return <DashboardClient />;
}
