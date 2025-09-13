import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function extractReferralCode(url: string): string {
  try {
    const u = new URL(url);

    // Case 1: query param ref or refid
    const queryRef = u.searchParams.get('ref') || u.searchParams.get('refid');
    if (queryRef) return queryRef;

    // Case 2: path segment after '/ref/' or '/refid/'
    const parts = u.pathname.split('/').filter(Boolean); // remove empty
    const refIndex = parts.findIndex(p => p.toLowerCase() === 'ref' || p.toLowerCase() === 'refid');
    if (refIndex !== -1 && parts[refIndex + 1]) {
      return parts[refIndex + 1];
    }

    return '';
  } catch {
    return '';
  }
}