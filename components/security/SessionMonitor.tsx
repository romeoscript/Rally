// components/security/SessionMonitor.tsx
'use client';

import React from 'react';
import { useSessionMonitor } from '@/hooks/use-session-security';
import { AlertTriangle, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function SessionMonitor() {
  const { showWarning, timeUntilExpiry, handleExtendSession } = useSessionMonitor();

  const formatTimeRemaining = (milliseconds: number): string => {
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!showWarning) return null;

  return (
    <Dialog open={showWarning} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-[425px] border-orange-200 bg-orange-50">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-orange-800">
            <AlertTriangle className="h-5 w-5" />
            Session Timeout Warning
          </DialogTitle>
          <DialogDescription className="text-orange-700">
            Your session will expire soon due to inactivity. Click "Stay Logged In" to extend your session.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex items-center justify-center p-4">
          <div className="text-center">
            <Clock className="h-8 w-8 mx-auto mb-2 text-orange-600" />
            <div className="text-2xl font-mono font-bold text-orange-800">
              {formatTimeRemaining(timeUntilExpiry)}
            </div>
            <div className="text-sm text-orange-600">Time remaining</div>
          </div>
        </div>

        <DialogFooter>
          <Button 
            onClick={handleExtendSession}
            className="bg-orange-600 hover:bg-orange-700 text-white"
          >
            <Shield className="h-4 w-4 mr-2" />
            Stay Logged In
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// components/security/SessionInfo.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useSessionSecurity } from '@/hooks/use-session-security';
import { Monitor, Smartphone, Tablet, X, Shield, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface SessionData {
  id: string;
  createdAt: string;
  updatedAt: string;
  expiresAt: string;
  isExpired: boolean;
  isCurrent: boolean;
  ipAddress: string;
  userAgent: string;
  timeRemaining: number;
}

export function SessionInfo() {
  const { getSessionInfo, signOutAllSessions } = useSessionSecurity();
  const [sessions, setSessions] = useState<SessionData[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalSessions, setTotalSessions] = useState(0);
  const [activeSessions, setActiveSessions] = useState(0);

  const loadSessionInfo = async () => {
    try {
      const info = await getSessionInfo();
      if (info) {
        setSessions(info.sessions || []);
        setTotalSessions(info.totalSessions || 0);
        setActiveSessions(info.activeSessions || 0);
      }
    } catch (error) {
      toast.error('Failed to load session information');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSessionInfo();
    
    // Refresh every 30 seconds
    const interval = setInterval(loadSessionInfo, 30000);
    return () => clearInterval(interval);
  }, []);

  const getDeviceIcon = (userAgent: string) => {
    const ua = userAgent.toLowerCase();
    if (ua.includes('mobile') || ua.includes('android') || ua.includes('iphone')) {
      return <Smartphone className="h-4 w-4" />;
    } else if (ua.includes('tablet') || ua.includes('ipad')) {
      return <Tablet className="h-4 w-4" />;
    }
    return <Monitor className="h-4 w-4" />;
  };

  const formatTimeRemaining = (seconds: number): string => {
    if (seconds <= 0) return 'Expired';
    
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const handleSignOutAllOthers = async () => {
    try {
      await signOutAllSessions(true);
      await loadSessionInfo(); // Refresh the list
    } catch (error) {
      toast.error('Failed to sign out other sessions');
    }
  };

  const handleSignOutAll = async () => {
    try {
      await signOutAllSessions(false);
      // Will redirect to login
    } catch (error) {
      toast.error('Failed to sign out all sessions');
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center text-muted-foreground">Loading session information...</div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Active Sessions
        </CardTitle>
        <CardDescription>
          Manage your active sessions across all devices. You have {activeSessions} active session{activeSessions !== 1 ? 's' : ''} out of {totalSessions} total.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex gap-2">
            <Button 
              onClick={handleSignOutAllOthers}
              variant="outline"
              size="sm"
              disabled={activeSessions <= 1}
            >
              <X className="h-4 w-4 mr-2" />
              Sign Out Other Sessions
            </Button>
            <Button 
              onClick={handleSignOutAll}
              variant="destructive"
              size="sm"
            >
              <X className="h-4 w-4 mr-2" />
              Sign Out All Sessions
            </Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Expires</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((session) => (
                <TableRow key={session.id} className={session.isCurrent ? 'bg-green-50' : ''}>
                  <TableCell className="flex items-center gap-2">
                    {getDeviceIcon(session.userAgent)}
                    <span className="text-sm font-mono">
                      {session.userAgent.substring(0, 30)}...
                    </span>
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {session.ipAddress}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={session.isCurrent ? 'default' : session.isExpired ? 'destructive' : 'secondary'}
                      >
                        {session.isCurrent ? 'Current' : session.isExpired ? 'Expired' : 'Active'}
                      </Badge>
                      {!session.isExpired && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {formatTimeRemaining(session.timeRemaining)}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(session.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(session.expiresAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {sessions.length === 0 && (
            <div className="text-center text-muted-foreground py-4">
              No session information available
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}


// lib/env-validation.ts
import { z } from 'zod';

const envSchema = z.object({
  // Auth configuration
  BETTER_AUTH_SECRET: z.string().min(32, 'AUTH_SECRET must be at least 32 characters'),
  BETTER_AUTH_URL: z.string().url('BETTER_AUTH_URL must be a valid URL'),
  
  // Database
  DATABASE_URL: z.string().url('DATABASE_URL must be a valid connection string'),
  
  // OAuth providers
  GOOGLE_CLIENT_ID: z.string().min(1, 'GOOGLE_CLIENT_ID is required'),
  GOOGLE_CLIENT_SECRET: z.string().min(1, 'GOOGLE_CLIENT_SECRET is required'),
  
  // Security features
  NEXT_PUBLIC_ENABLE_FINGERPRINT_VALIDATION: z.enum(['true', 'false']).default('true'),
  NEXT_PUBLIC_FINGERPRINT_API_KEY: z.string().optional(),
  
  // Domain configuration
  NEXT_PUBLIC_DOMAIN: z.string().optional(),
  
  // Session configuration
  SESSION_MAX_AGE: z.string().default('86400'), // 24 hours in seconds
  SESSION_UPDATE_AGE: z.string().default('86400'),
  INACTIVITY_TIMEOUT: z.string().default('7200'), // 2 hours in seconds
  
  // Security headers
  ENABLE_SECURITY_HEADERS: z.enum(['true', 'false']).default('true'),
  
  // Rate limiting
  RATE_LIMIT_WINDOW: z.string().default('60'), // seconds
  RATE_LIMIT_MAX: z.string().default('60'), // requests per window
  
  // CSRF
  CSRF_SECRET: z.string().min(32).optional(),
});

export function validateEnv() {
  try {
    const env = envSchema.parse(process.env);
    console.log('✅ Environment validation passed');
    return env;
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('❌ Environment validation failed:');
      error.errors.forEach(err => {
        console.error(`  ${err.path.join('.')}: ${err.message}`);
      });
      process.exit(1);
    }
    throw error;
  }
}

// Example .env.local file
export const exampleEnvFile = `# ====================
# PRODUCTION-GRADE SESSION SECURITY CONFIGURATION
# ====================

# Core Authentication
BETTER_AUTH_SECRET="your-super-secure-secret-key-at-least-32-characters-long"
BETTER_AUTH_URL="https://yourdomain.com"
DATABASE_URL="postgresql://username:password@localhost:5432/database"

# OAuth Configuration
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Security Features
NEXT_PUBLIC_ENABLE_FINGERPRINT_VALIDATION="true"
NEXT_PUBLIC_FINGERPRINT_API_KEY="your-fingerprintjs-api-key"

# Domain Configuration (for production)
NEXT_PUBLIC_DOMAIN="yourdomain.com"

# Session Configuration
SESSION_MAX_AGE="86400"          # 24 hours
SESSION_UPDATE_AGE="86400"       # Update session every 24 hours
INACTIVITY_TIMEOUT="7200"        # 2 hours of inactivity

# Security Headers
ENABLE_SECURITY_HEADERS="true"

# Rate Limiting
RATE_LIMIT_WINDOW="60"           # 60 seconds
RATE_LIMIT_MAX="60"              # 60 requests per minute

# CSRF Protection
CSRF_SECRET="another-super-secure-secret-for-csrf-protection"

# Environment
NODE_ENV="production"
NEXT_PUBLIC_APP_ENV="production"`;

// Update your app/layout.tsx to include the SecurityProvider:
export const layoutExample = `
// app/layout.tsx
import { SecurityProvider } from '@/components/security/SecurityProvider';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // ... your existing layout code

  return (
    <html>
      <body>
        <SecurityProvider
          config={{
            enableSessionMonitoring: true,
            inactivityTimeout: 2 * 60 * 60 * 1000, // 2 hours
            warningThreshold: 10 * 60 * 1000, // 10 minutes
          }}
        >
          {children}
        </SecurityProvider>
      </body>
    </html>
  );
}`;

// Usage in dashboard or settings pages:
export const usageExample = `
// In your dashboard/settings page
import { SessionInfo } from '@/components/security/SessionInfo';
import { useSessionSecurity, usePasswordSecurity } from '@/hooks/use-session-security';

export default function SettingsPage() {
  const { signOutAllSessions } = useSessionSecurity();
  const { changePassword, isChanging } = usePasswordSecurity();

  return (
    <div className="space-y-6">
      <h1>Security Settings</h1>
      
      {/* Session Management */}
      <SessionInfo />
      
      {/* Password Change Form */}
      {/* Your password change form here */}
    </div>
  );
}`;