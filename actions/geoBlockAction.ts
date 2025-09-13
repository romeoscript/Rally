"use server";

import prisma from "@/lib/prisma/client";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function isCountryBlocked(countryCode: string): Promise<boolean> {
  try {
    const blockedCountry = await prisma.blockedCountry.findUnique({
      where: { code: countryCode },
    });

    return !!blockedCountry;
  } catch (error) {
    console.error("Error checking if country is blocked:", error);
    return false;
  }
}

export async function checkBlockedCountry() {
  try {
    const requestHeaders = headers();
    const countryCode = (await requestHeaders).get("x-vercel-ip-country");

    if (!countryCode) {
      return { isBlocked: false, countryCode: null };
    }

    const blockedCountries = await prisma.blockedCountry.findMany({
      select: {
        code: true,
      },
    });

    const isBlocked = blockedCountries.some(
      (country) => country.code === countryCode,
    );

    if (isBlocked) {
      redirect("/unavailable");
    }

    return { isBlocked: false, countryCode };
  } catch (error) {
    console.error("Error checking blocked country:", error);
    return { isBlocked: false, countryCode: null };
  }
}

export async function checkMaintenanceMode() {
  try {
    const maintenanceSetting = await prisma.settings.findUnique({
      where: {
        key: "maintenanceMode",
      },
      select: {
        value: true,
      },
    });

    return {
      isMaintenance: maintenanceSetting?.value === true,
    };
  } catch (error) {
    console.error("Error checking maintenance mode:", error);
    return { isMaintenance: false };
  }
}
