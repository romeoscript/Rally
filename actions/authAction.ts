// actions/authAction.ts
import { authClient } from "@/lib/auth/auth-client";

export const signInWithGoogle = async () => {
  try {
    console.log('🔧 Starting Google sign-in...');
    
    // Use the correct method for social sign-in
    const result = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
      // Add error redirect URL
      errorCallbackURL: "/auth/sign-in?error=oauth_error",
    });
    
    console.log('🔧 Google sign-in result:', result);
    
    if (result.error) {
      throw new Error(result.error.message || 'Google authentication failed');
    }
    
    return result;
    
  } catch (error) {
    console.error('🔧 Google sign-in error:', error);
    
    // More specific error handling
    if (error instanceof Error) {
      throw new Error(`Google authentication failed: ${error.message}`);
    } else {
      throw new Error('Google authentication failed: Unknown error');
    }
  }
};