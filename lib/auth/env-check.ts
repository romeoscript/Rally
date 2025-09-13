// lib/auth/env-check.ts
// Environment variable validation for Better Auth

export function validateAuthEnvironment() {
  const requiredEnvVars = {
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
    DATABASE_URL: process.env.DATABASE_URL,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  };

  const missingVars = Object.entries(requiredEnvVars)
    .filter(([key, value]) => !value)
    .map(([key]) => key);

  if (missingVars.length > 0) {
    console.error('❌ Missing required environment variables:', missingVars);
    return false;
  }

  console.log('✅ All required environment variables are set');
  return true;
}

export function logAuthEnvironment() {
  console.log('🔧 Auth Environment Check:');
  console.log('🔧 BETTER_AUTH_SECRET:', process.env.BETTER_AUTH_SECRET ? 'Set' : 'Missing');
  console.log('🔧 BETTER_AUTH_URL:', process.env.BETTER_AUTH_URL || 'Missing');
  console.log('🔧 DATABASE_URL:', process.env.DATABASE_URL ? 'Set' : 'Missing');
  console.log('🔧 GOOGLE_CLIENT_ID:', process.env.GOOGLE_CLIENT_ID ? 'Set' : 'Missing');
  console.log('🔧 GOOGLE_CLIENT_SECRET:', process.env.GOOGLE_CLIENT_SECRET ? 'Set' : 'Missing');
}
