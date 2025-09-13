import { create } from "zustand";
import { debounce } from "lodash";
import { getDashboardData } from "@/actions/dashboard-actions";
import { updateBalances } from "@/actions/wallet-actions";

type DashboardData = {
  balances: {
    RPT: string;
    BONUS: string;
    COMMUNITY: string;
  };
  referralBonus: string;
  communityRewards: string;
  purchases: any[];
  transactions: any[];
  withdrawalRequests: any[];
  walletAddress: string | null;
};

type DashboardStore = {
  dashboardData: DashboardData | null;
  isLoading: boolean;
  fetchDashboardData: () => Promise<void>;
  updateBalances: (rptBalance: number, bonusBalance?: number) => Promise<void>;
};

const debouncedFetchDashboardData = debounce(async (set: any) => {
  set({ isLoading: true });
  try {
    const data = await getDashboardData();
    set({ dashboardData: data });
  } catch (error) {
    console.error("Failed to fetch dashboard data:", error);
    set({ dashboardData: null });
  } finally {
    set({ isLoading: false });
  }
}, 500);

export const useDashboardStore = create<DashboardStore>((set) => ({
  dashboardData: null,
  isLoading: false,
  fetchDashboardData: async () => {
    debouncedFetchDashboardData(set);
  },
  updateBalances: async (rptBalance: number, bonusBalance?: number) => {
    try {
      await updateBalances(rptBalance, bonusBalance);
      const data = await getDashboardData();
      set({ dashboardData: data });
    } catch (error) {
      console.error("Failed to update balances:", error);
      throw error;
    }
  },
}));