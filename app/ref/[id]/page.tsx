import { redirect } from "next/navigation";

interface RefPageProps {
  params: {
    id: string;
  };
}

export default async function RefPage({ params }: RefPageProps) {
  const { id } = await params;

  if (!id || typeof id !== "string" || id.length > 50) {
    redirect("/");
  }

  redirect(`/?utm_source=referral&refid=${encodeURIComponent(id)}`);
}
