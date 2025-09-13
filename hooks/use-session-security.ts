// hooks/use-session-security.ts
'use client';

import { useEffect, useState, useCallback } from 'react';
import { getSessionManager, ClientSessionManager } from '@/lib/session/client-session-manager';
import { toast } from 'sonner';

interface SessionStatus {
  isValid: boolean;
  isLoading: boolean;
  timeUntilExpiry: number;
  isExpiringSoon: boolean;
  user?: any;
  error?: string;
}

export function useSessionSecurity() {
  const [sessionStatus, setSessionStatus] = useState<SessionStatus>({
    isValid: true,
    isLoading: true,
    timeUntilExpiry: 0,
    isExpiringSoon: false
  });

  const sessionManager = getSessionManager();

  // Update session status
  const updateStatus = useCallback(() => {
    const timeUntilExpiry = sessionManager.getTimeUntilExpiry();
    const isExpiringSoon = sessionManager.isSessionExpiringSoon();

    setSessionStatus(prev => ({
      ...prev,
      timeUntilExpiry,
      isExpiringSoon,
      isLoading: false
    }));
  }, [sessionManager]);

  // Extend session manually
  const extendSession = useCallback(async () => {
    try {
      sessionManager.updateActivity();
      toast.success('Session Extended', {
        description: 'Your session has been extended successfully.'
      });
    } catch (error) {
      toast.error('Failed to extend session');
    }
  }, [sessionManager]);

  // Sign out all sessions
  const signOutAllSessions = useCallback(async () => {
    try {
      await sessionManager.signOutAllSessions();
    } catch (error) {
      toast.error('Failed to sign out sessions');
    }
  }, [sessionManager]);

  // Get session info
  const getSessionInfo = useCallback(async () => {
    return await sessionManager.getSessionInfo();
  }, [sessionManager]);

  useEffect(() => {
    // Initial status update
    updateStatus();

    // Update status every 30 seconds
    const interval = setInterval(updateStatus, 30000);

    return () => {
      clearInterval(interval);
    };
  }, [updateStatus]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // Note: Don't destroy the session manager here as it's a singleton
      // It will be cleaned up when the page unloads
    };
  }, []);

  return {
    sessionStatus,
    extendSession,
    signOutAllSessions,
    getSessionInfo,
    updateActivity: sessionManager.updateActivity.bind(sessionManager)
  };
}

// Hook for CSRF protection - Simplified for Better Auth
export function useCSRFProtection() {
  const [isLoading, setIsLoading] = useState(false);

  // Create protected fetch function
  const protectedFetch = useCallback(async (url: string, options: RequestInit = {}) => {
    // Better Auth handles CSRF protection automatically
    return fetch(url, {
      ...options,
      credentials: 'include'
    });
  }, []);

  return {
    isLoading,
    protectedFetch
  };
}

// Hook for password change security
export function usePasswordSecurity() {
  const [isChanging, setIsChanging] = useState(false);

  const changePassword = useCallback(async (currentPassword: string, newPassword: string) => {
    setIsChanging(true);
    
    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          currentPassword,
          newPassword
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to change password');
      }

      // Password change successful - sessions will be invalidated server-side
      toast.success('Password Changed', {
        description: 'Your password has been updated. All other sessions have been signed out for security.'
      });

      // Force refresh to get new session
      setTimeout(() => {
        window.location.reload();
      }, 2000);

      return true;
    } catch (error) {
      console.error('Password change failed:', error);
      toast.error('Password Change Failed', {
        description: error instanceof Error ? error.message : 'Please try again.'
      });
      return false;
    } finally {
      setIsChanging(false);
    }
  }, []);

  return {
    changePassword,
    isChanging
  };
}

// Hook for session monitoring component
export function useSessionMonitor() {
  const { sessionStatus, extendSession } = useSessionSecurity();
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    if (sessionStatus.isExpiringSoon && !showWarning) {
      setShowWarning(true);
    } else if (!sessionStatus.isExpiringSoon && showWarning) {
      setShowWarning(false);
    }
  }, [sessionStatus.isExpiringSoon, showWarning]);

  const handleExtendSession = useCallback(async () => {
    await extendSession();
    setShowWarning(false);
  }, [extendSession]);

  return {
    showWarning,
    timeUntilExpiry: sessionStatus.timeUntilExpiry,
    handleExtendSession,
    isExpiringSoon: sessionStatus.isExpiringSoon
  };
}