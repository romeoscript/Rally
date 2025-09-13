"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { User } from "@/types/auth";
import { getUserSettingsData } from "@/actions/settingsAction";
import { authClient } from "@/lib/auth/auth-client";

type UserContextType = {
  user: User | null;
  isLoading: boolean;
  logout: () => Promise<void>;
};

const UserContext = createContext<UserContextType>({
  user: null,
  isLoading: true,
  logout: async () => {},
});

export function UserProvider({
  children,
  initialUser,
}: {
  children: React.ReactNode;
  initialUser?: User | null;
}) {
  const [user, setUser] = useState<User | null>(initialUser || null);
  const [isLoading, setIsLoading] = useState(!initialUser);
  const { data: session, isPending, error } = authClient.useSession();

  const logout = async () => {
    try {
      console.log('🔧 UserContext logout: Starting...');
      
      // Set user to null immediately to trigger UI updates
      setUser(null);
      
      const cacheStrategy = process.env.NODE_ENV === 'development' ? 'no-store' : 'default';
      await authClient.signOut({ fetchOptions: { cache: cacheStrategy } });
      console.log('🔧 UserContext logout: Auth client signOut successful');
      
    } catch (error) {
      console.error('🔧 UserContext logout: Auth client signOut failed:', error);
      // Continue with logout even if authClient.signOut fails
      setUser(null); // Ensure user is null even on error
    }
    
    // Always proceed with local cleanup
    if (typeof window !== 'undefined') {
      // Clear app-specific storage
      sessionStorage.clear();
      
      // Clear auth-related cookies only (targeted approach)
      const authCookies = ['better-auth.session_token', '__secure_session', 'session'];
      authCookies.forEach(cookieName => {
        document.cookie = `${cookieName}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
        document.cookie = `${cookieName}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=${window.location.hostname}`;
        document.cookie = `${cookieName}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.${window.location.hostname}`;
      });
      
      // Immediate redirect without setTimeout
      if (process.env.NODE_ENV === 'development') {
        // Development: Force hard redirect with cache busting
        window.location.replace('/auth/sign-in?' + Date.now());
      } else {
        // Production: Use standard redirect
        window.location.href = '/auth/sign-in';
      }
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      if (initialUser) {
        setIsLoading(false);
        return;
      }
      try {
        if (error) {
          console.error("Session fetch error:", error);
          setUser(null);
        } else if (!isPending && session?.user) {
          console.log("user fetched with id: ", session);
          const userData = await getUserSettingsData(session.user.id);
          setUser(userData || null);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Failed to fetch user settings:", error);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, [initialUser, session, isPending, error]);

  return (
    <UserContext.Provider value={{ user, isLoading, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);