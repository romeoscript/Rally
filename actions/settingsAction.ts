"use server";

import prisma from "@/lib/prisma/client";
import { revalidatePath } from "next/cache";
import { User } from "@/types/auth";

export async function getUserSettingsData(userId: string): Promise<User> {
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("User not found");
    }

    // Convert Decimal objects to numbers for client component compatibility
    const serializedUser = {
      ...user,
      bonusBalance: user.bonusBalance ? Number(user.bonusBalance) : 0,
      rptBalance: user.rptBalance ? Number(user.rptBalance) : 0,
      communityRewards: user.communityRewards ? Number(user.communityRewards) : 0,
      totalInvested: user.totalInvested ? Number(user.totalInvested) : 0,
    };

    return serializedUser as User;
  } catch (error) {
    console.error("Error fetching user settings data:", error);
    throw error;
  }
}

export async function updateUserSettings(formData: FormData) {
  const userId = formData.get("userId") as string;
  const email = formData.get("email") as string;
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;

  if (!userId) {
    throw new Error("User ID is required");
  }

  try {
    await prisma.user.update({
      where: { id: userId },
      data: {
        email: email || undefined,
        name: name || undefined,
        phone: phone || undefined,
      },
    });

    revalidatePath("/dashboard/settings");
    return { success: true, message: "Settings updated successfully" };
  } catch (error) {
    console.error("Error updating settings:", error);
    throw new Error("Failed to update settings");
  }
}
