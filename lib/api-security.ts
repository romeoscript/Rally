import { NextRequest, NextResponse } from 'next/server';
import { z, ZodSchema } from 'zod';
import { auth } from '@/lib/auth/auth';

// Rate limiting store (use Redis in production)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

export interface ApiConfig {
  auth?: boolean;
  rateLimit?: { requests: number; windowSeconds: number };
  validate?: { body?: ZodSchema; query?: ZodSchema };
}

export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code: string = 'API_ERROR'
  ) {
    super(message);
  }
}

async function checkRateLimit(request: NextRequest, config: { requests: number; windowSeconds: number }) {
  const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
  const key = `rateLimit:${ip}`;
  const now = Date.now();
  const window = config.windowSeconds * 1000;

  const entry = rateLimitStore.get(key);
  
  if (!entry || now > entry.resetTime) {
    rateLimitStore.set(key, { count: 1, resetTime: now + window });
    return;
  }

  if (entry.count >= config.requests) {
    throw new ApiError('Too many requests', 429, 'RATE_LIMIT_EXCEEDED');
  }

  entry.count++;
}

async function checkAuth(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      throw new ApiError('Authentication required', 401, 'UNAUTHORIZED');
    }

    return session.user;
  } catch (error) {
    throw new ApiError('Authentication failed', 401, 'AUTH_FAILED');
  }
}

async function validateRequest(request: NextRequest, schemas: { body?: ZodSchema; query?: ZodSchema }) {
  const data: any = {};

  if (schemas.body) {
    try {
      const bodyText = await request.text();
      const body = bodyText ? JSON.parse(bodyText) : {};
      data.body = schemas.body.parse(body);
    } catch (error) {
      throw new ApiError('Invalid request body', 400, 'VALIDATION_ERROR');
    }
  }

  if (schemas.query) {
    try {
      const url = new URL(request.url);
      const query = Object.fromEntries(url.searchParams.entries());
      data.query = schemas.query.parse(query);
    } catch (error) {
      throw new ApiError('Invalid query parameters', 400, 'VALIDATION_ERROR');
    }
  }

  return data;
}

export function createSecureRoute<T = any>(
  config: ApiConfig = {},
  handler: (req: NextRequest, context: { user?: any; data: any }) => Promise<Response>
) {
  return async (request: NextRequest, params?: { params: any }) => {
    const requestId = crypto.randomUUID();
    
    try {
      const context: { user?: any; data: any } = { data: {} };

      // 1. Rate limiting
      if (config.rateLimit) {
        await checkRateLimit(request, config.rateLimit);
      }

      // 2. Authentication
      if (config.auth) {
        context.user = await checkAuth(request);
      }

      // 3. Validation
      if (config.validate) {
        context.data = await validateRequest(request, config.validate);
      }

      // 4. Execute handler
      const result = await handler(request, context);
      
      // Return the result directly if it's already a Response
      if (result instanceof Response) {
        return result;
      }

      // Otherwise wrap in NextResponse.json
      return NextResponse.json(result, {
        headers: getSecurityHeaders(requestId)
      });

    } catch (error) {
      return handleError(error, requestId);
    }
  };
}

function getSecurityHeaders(requestId: string) {
  return {
    'X-Request-ID': requestId,
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Origin': process.env.NODE_ENV === 'production' 
      ? 'https://yourdomain.com' 
      : '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-API-Key',
  };
}

function handleError(error: unknown, requestId: string): NextResponse {
  let statusCode = 500;
  let message = 'Internal server error';
  let code = 'INTERNAL_ERROR';

  if (error instanceof ApiError) {
    statusCode = error.statusCode;
    message = error.message;
    code = error.code;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return NextResponse.json({
    success: false,
    error: { message, code, requestId },
  }, {
    status: statusCode,
    headers: getSecurityHeaders(requestId)
  });
}

// Validation schemas for your token sale
export const tokenSaleSchemas = {
  // For KYC submission
  kycSubmission: z.object({
    firstName: z.string().min(2).max(50),
    lastName: z.string().min(2).max(50),
    email: z.string().email(),
    country: z.string().min(2).max(2), // ISO country code
    investmentAmount: z.number().min(100).max(1000000),
    accreditedInvestor: z.boolean(),
  }),

  // For investment commitment
  investmentCommit: z.object({
    amount: z.number().min(1000), // Minimum $1k investment
    walletAddress: z.string().regex(/^0x[a-fA-F0-9]{40}$/, 'Invalid Ethereum address'),
    agreedToTerms: z.boolean().refine(val => val === true, 'Must agree to terms'),
  }),

  // For whitelist application
  whitelistApplication: z.object({
    email: z.string().email(),
    telegramHandle: z.string().optional(),
    referralCode: z.string().optional(),
    investmentTier: z.enum(['bronze', 'silver', 'gold', 'platinum']),
  }),

  // Pagination for listings
  pagination: z.object({
    page: z.coerce.number().min(1).default(1),
    limit: z.coerce.number().min(1).max(100).default(20),
  }),
};

// Quick route creators for common patterns - FIXED to not interfere with Better Auth
export const publicRoute = (handler: any) => {
  // For Better Auth routes, return the handler directly without wrapping
  if (typeof handler === 'function' && handler.length === 1) {
    return handler;
  }
  return createSecureRoute({
    rateLimit: { requests: 100, windowSeconds: 60 }
  }, handler);
};

export const authRoute = (handler: any) => createSecureRoute({
  auth: true,
  rateLimit: { requests: 200, windowSeconds: 60 }
}, handler);

export const kycRoute = (handler: any) => createSecureRoute({
  auth: true,
  rateLimit: { requests: 10, windowSeconds: 60 }, // Stricter for KYC
  validate: { body: tokenSaleSchemas.kycSubmission }
}, handler);

export const investmentRoute = (handler: any) => createSecureRoute({
  auth: true,
  rateLimit: { requests: 5, windowSeconds: 60 }, // Very strict for investments
  validate: { body: tokenSaleSchemas.investmentCommit }
}, handler);