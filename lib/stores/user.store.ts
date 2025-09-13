import { create } from "zustand";
import { User } from "@/types/auth";
import { getUserMetaData } from "@/actions/dashboard-actions";
import { updateUserSettings } from "@/actions/settingsAction";

type UserStore = {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  fetchUserMeta: () => Promise<void>;
  updateSettings: (formData: FormData) => Promise<void>;
};

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  isLoading: false,
  setUser: (user) => set({ user }),
  fetchUserMeta: async () => {
    set({ isLoading: true });
    try {
      const userData = await getUserMetaData();
      set({ user: userData });
    } catch (error) {
      console.error("Failed to fetch user metadata:", error);
    } finally {
      set({ isLoading: false });
    }
  },
  updateSettings: async (formData: FormData) => {
    try {
      await updateUserSettings(formData);
      const userData = await getUserMetaData();
      set({ user: userData });
    } catch (error) {
      console.error("Failed to update settings:", error);
      throw error;
    }
  },
}));
