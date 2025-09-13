import { headers } from "next/headers";
import { redirect } from "next/navigation";
import SettingsClient from "@/components/settings/SettingsClient";
import { auth } from "@/lib/auth/auth";
import { getUserSettingsData } from "@/actions/settingsAction";

export default async function SettingsPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    return redirect("/auth/sign-in");
  }

  const user = session.user;
  let userSettingsData = null;

  try {
    userSettingsData = await getUserSettingsData(user.id);
  } catch (error) {
    console.error("Failed to fetch user settings data:", error);
  }

  return <SettingsClient user={user} initialSettingsData={userSettingsData} />;
}
