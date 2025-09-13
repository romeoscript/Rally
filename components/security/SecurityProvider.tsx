// components/security/SecurityProvider.tsx - Simplified for Better Auth

'use client';

import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { getSessionManager, ClientSessionManager } from '@/lib/session/client-session-manager';

interface SecurityContextType {
  sessionManager: ClientSessionManager;
}

const SecurityContext = createContext<SecurityContextType | null>(null);

export function useSessionSecurity() {
  const context = useContext(SecurityContext);
  if (!context) {
    throw new Error('useSessionSecurity must be used within SecurityProvider');
  }
  return context;
}

interface SecurityProviderProps {
  children: ReactNode;
  config?: {
    enableSessionMonitoring?: boolean;
    inactivityTimeout?: number;
    warningThreshold?: number;
  };
}

export function SecurityProvider({ children, config }: SecurityProviderProps) {
  const sessionManager = getSessionManager({
    inactivityTimeout: config?.inactivityTimeout || 2 * 60 * 60 * 1000, // 2 hours
    warningThreshold: config?.warningThreshold || 10 * 60 * 1000, // 10 minutes
  });

  // Initialize session manager only if session monitoring is enabled
  useEffect(() => {
    if (config?.enableSessionMonitoring !== false && typeof window !== 'undefined') {
      console.log('🔐 Security provider initialized with session monitoring');
    }
    
    return () => {
      console.log('🔐 Security provider cleanup');
    };
  }, [config?.enableSessionMonitoring]);

  return (
    <SecurityContext.Provider value={{ sessionManager }}>
      {children}
    </SecurityContext.Provider>
  );
}
