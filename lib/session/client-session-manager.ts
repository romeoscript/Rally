// lib/session/client-session-manager.ts - Fixed for Better Auth

import { toast } from 'sonner';

export interface SessionInfo {
  valid: boolean;
  user?: any;
  session?: any;
  error?: string;
  reason?: string;
}

export interface SessionManagerConfig {
  inactivityTimeout: number;
  warningThreshold: number;
  checkInterval: number;
}

const DEFAULT_CONFIG: SessionManagerConfig = {
  inactivityTimeout: 2 * 60 * 60 * 1000, // 2 hours
  warningThreshold: 10 * 60 * 1000, // 10 minutes
  checkInterval: 5 * 60 * 1000, // 5 minutes
};

export class ClientSessionManager {
  private config: SessionManagerConfig;
  private lastActivity: number = Date.now();
  private warningShown: boolean = false;
  private refreshTimer: NodeJS.Timeout | null = null;
  private activityListeners: (() => void)[] = [];
  private isDestroyed: boolean = false;

  constructor(config?: Partial<SessionManagerConfig>) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.initialize();
  }

  private initialize() {
    if (typeof window === 'undefined') return;

    console.log('🔐 Initializing session manager with Better Auth');

    // Track user activity
    this.setupActivityTracking();

    // Set up periodic session checks
    this.refreshTimer = setInterval(() => {
      if (!this.isDestroyed) {
        this.checkSession();
      }
    }, this.config.checkInterval);

    // Handle page visibility changes
    document.addEventListener('visibilitychange', this.handleVisibilityChange.bind(this));

    // Initial session check
    this.checkSession();
  }

  private setupActivityTracking() {
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    const updateActivity = () => {
      this.updateActivity();
    };

    events.forEach(event => {
      document.addEventListener(event, updateActivity, true);
      this.activityListeners.push(() => {
        document.removeEventListener(event, updateActivity, true);
      });
    });
  }

  private async checkSession() {
    if (this.isDestroyed) return;

    try {
      const sessionInfo = await this.validateSession();
      
      if (!sessionInfo.valid) {
        if (sessionInfo.reason !== 'no_session') {
          this.handleInvalidSession(sessionInfo);
        }
        return;
      }

      // Check for inactivity
      const timeSinceActivity = Date.now() - this.lastActivity;
      
      if (timeSinceActivity > this.config.inactivityTimeout) {
        this.handleInvalidSession({
          valid: false,
          reason: 'inactivity_timeout'
        });
        return;
      }

      // Show warning if session is expiring soon
      if (this.isSessionExpiringSoon() && !this.warningShown) {
        this.showInactivityWarning();
        this.warningShown = true;
      }

    } catch (error) {
      console.error('Session check failed:', error);
      // Don't show error toast for network issues, just log
      if (error instanceof Error && !error.message.includes('fetch')) {
        this.handleSessionError('Session validation failed');
      }
    }
  }

  private async validateSession(): Promise<SessionInfo> {
    try {
      // Use Better Auth's built-in session endpoint
      const response = await fetch('/api/auth/get-session', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include'
      });

      if (!response.ok) {
        if (response.status === 401) {
          return {
            valid: false,
            reason: 'no_session'
          };
        }
        
        const errorText = await response.text();
        console.error('Session validation failed:', response.status, errorText);
        
        return {
          valid: false,
          error: `HTTP ${response.status}`,
          reason: 'validation_failed'
        };
      }

      const data = await response.json();
      
      // Better Auth returns session data directly
      if (data?.user) {
        return {
          valid: true,
          user: data.user,
          session: data.session
        };
      } else {
        return {
          valid: false,
          reason: 'no_session'
        };
      }

    } catch (error) {
      console.error('Session validation error:', error);
      return {
        valid: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        reason: 'network_error'
      };
    }
  }

  private showInactivityWarning() {
    const timeRemaining = Math.ceil(this.config.warningThreshold / 60000); // minutes
    
    toast.warning('Session Timeout Warning', {
      description: `Your session will expire in ${timeRemaining} minutes due to inactivity. Move your mouse or press any key to stay logged in.`,
      duration: 10000,
      action: {
        label: 'Stay Logged In',
        onClick: () => {
          this.lastActivity = Date.now();
          this.warningShown = false;
          this.checkSession();
        }
      }
    });
  }

  private async handleInvalidSession(sessionInfo: SessionInfo) {
    console.warn('❌ Invalid session detected:', sessionInfo);
    
    let message = 'Your session has expired. Please sign in again.';
    let redirectUrl = '/auth/sign-in';
    
    switch (sessionInfo.reason) {
      case 'inactivity_timeout':
        message = 'Your session expired due to inactivity. Please sign in again.';
        break;
      case 'validation_failed':
        message = 'Session validation failed. Please sign in again.';
        break;
      case 'network_error':
        message = 'Network error occurred. Please check your connection and sign in again.';
        break;
    }

    toast.error('Session Expired', {
      description: message,
      duration: 10000,
      action: {
        label: 'Sign In',
        onClick: () => {
          window.location.href = `${redirectUrl}?callbackUrl=${encodeURIComponent(window.location.pathname)}`;
        }
      }
    });

    // Redirect after a brief delay
    setTimeout(() => {
      window.location.href = `${redirectUrl}?callbackUrl=${encodeURIComponent(window.location.pathname)}`;
    }, 3000);
  }

  private async handleSessionError(message: string) {
    console.error('💥 Session manager error:', message);
    
    toast.error('Authentication Error', {
      description: message + ' Please refresh the page or sign in again.',
      duration: 10000,
      action: {
        label: 'Refresh Page',
        onClick: () => window.location.reload()
      }
    });
  }

  private handleVisibilityChange() {
    if (document.visibilityState === 'visible') {
      // Page became visible, check session immediately
      this.checkSession();
      console.log('🔍 Page visible, checking session');
    }
  }

  // Public methods
  public async signOutAllSessions(): Promise<void> {
    try {
      // Use Better Auth's sign out endpoint
      const response = await fetch('/api/auth/sign-out', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include'
      });

      if (response.ok) {
        toast.success('Signed out successfully');
        window.location.href = '/auth/sign-in';
      } else {
        throw new Error('Sign out failed');
      }

    } catch (error) {
      console.error('Failed to sign out:', error);
      toast.error('Error signing out');
    }
  }

  public async getSessionInfo(): Promise<any> {
    try {
      const sessionInfo = await this.validateSession();
      return sessionInfo.valid ? sessionInfo : null;
    } catch (error) {
      console.error('Failed to get session info:', error);
      return null;
    }
  }

  public updateActivity(): void {
    this.lastActivity = Date.now();
    this.warningShown = false;
  }

  public getTimeUntilExpiry(): number {
    const timeSinceActivity = Date.now() - this.lastActivity;
    return Math.max(0, this.config.inactivityTimeout - timeSinceActivity);
  }

  public isSessionExpiringSoon(): boolean {
    const timeRemaining = this.getTimeUntilExpiry();
    return timeRemaining <= this.config.warningThreshold && timeRemaining > 0;
  }

  private cleanup() {
    this.isDestroyed = true;
    
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
      this.refreshTimer = null;
    }

    // Remove all activity listeners
    this.activityListeners.forEach(cleanup => cleanup());
    this.activityListeners = [];

    document.removeEventListener('visibilitychange', this.handleVisibilityChange.bind(this));
    
    console.log('🧹 Session manager cleaned up');
  }

  public destroy() {
    this.cleanup();
  }
}

// Singleton instance
let sessionManagerInstance: ClientSessionManager | null = null;

export function getSessionManager(config?: Partial<SessionManagerConfig>): ClientSessionManager {
  if (typeof window === 'undefined') {
    // Return a mock instance for SSR
    return {} as ClientSessionManager;
  }

  if (!sessionManagerInstance) {
    sessionManagerInstance = new ClientSessionManager(config);
  }

  return sessionManagerInstance;
}