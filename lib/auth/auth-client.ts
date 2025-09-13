// lib/auth/auth-client.ts
import { createAuthClient } from "better-auth/react";

// Determine the correct base URL
const getBaseURL = () => {
  // For client-side, use the public environment variable or current origin
  if (typeof window !== 'undefined') {
    return process.env.NEXT_PUBLIC_BETTER_AUTH_URL || window.location.origin;
  }
  
  // For server-side, prefer the public URL, then fallback to server URL
  return process.env.NEXT_PUBLIC_BETTER_AUTH_URL || 
         process.env.BETTER_AUTH_URL || 
         (process.env.NODE_ENV === 'development' 
           ? "http://localhost:3000" 
           : "https://www.rallypointtoken.com");
};

const baseURL = getBaseURL();

console.log('🔧 Creating Better Auth client...');
console.log('🔧 Client baseURL:', baseURL);
console.log('🔧 Environment:', process.env.NODE_ENV);

export const authClient = createAuthClient({
  baseURL,
});

// Validate client creation
console.log('🔧 Auth client created successfully');
console.log('🔧 Available methods:', Object.keys(authClient));

// Verify critical methods exist
const requiredMethods = ['signIn', 'signUp', 'signOut', 'getSession'];
requiredMethods.forEach(method => {
  if (authClient[method]) {
    console.log(`✅ ${method} method available`);
  } else {
    console.error(`❌ ${method} method missing`);
  }
});

// Additional method checks
if (authClient.signIn?.email) {
  console.log('✅ Email sign-in available');
}
if (authClient.signIn?.social) {
  console.log('✅ Social sign-in available');
}
if (authClient.signUp?.email) {
  console.log('✅ Email sign-up available');
}