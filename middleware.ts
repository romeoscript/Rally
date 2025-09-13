import { NextRequest, NextResponse } from 'next/server'

// Simple rate limiting store
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

// Security headers
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
}

function generateCSRFToken(): string {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15)
}

function validateRequest(request: NextRequest): boolean {
  const url = request.nextUrl
  const method = request.method
  
  // Basic validation
  if (!url.pathname || !method) return false
  
  // Block suspicious patterns
  const suspiciousPatterns = [
    /\.\.\//, // Path traversal
    /<script>/i, // XSS attempts
    /union.*select/i, // SQL injection
    /\.(php|asp|jsp)$/i, // Non-JS files
  ]
  
  return !suspiciousPatterns.some(pattern => pattern.test(url.pathname))
}

function checkRateLimit(ip: string, limit: number): boolean {
  const key = `rate_limit_${ip}`
  const now = Date.now()
  const windowMs = 60 * 1000 // 1 minute window
  
  const entry = rateLimitStore.get(key)
  
  if (!entry || now > entry.resetTime) {
    rateLimitStore.set(key, { count: 1, resetTime: now + windowMs })
    return true
  }
  
  if (entry.count >= limit) {
    return false
  }
  
  entry.count++
  return true
}

export function middleware(request: NextRequest) {
  const response = NextResponse.next()
  
  // CRITICAL: Allow all Better Auth routes to pass through without any interference
  if (request.nextUrl.pathname.startsWith('/api/auth/')) {
    console.log('🔧 Allowing Better Auth route:', request.nextUrl.pathname)
    return response
  }
  
  // Get client IP
  const ip = request.ip ?? 
             request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 
             request.headers.get('x-real-ip') ?? 
             'unknown'
  
  // Basic request validation for non-auth routes
  if (!validateRequest(request)) {
    return new NextResponse('Bad Request', { 
      status: 400,
      headers: securityHeaders
    })
  }
  
  // Very lenient rate limiting
  const isApiRoute = request.nextUrl.pathname.startsWith('/api/')
  
  let rateLimit = 2000 // Very high default limit
  if (isApiRoute) {
    rateLimit = 1000 // High limit for API routes
  }
  
  if (!checkRateLimit(ip, rateLimit)) {
    console.warn(`Rate limit exceeded for IP: ${ip} on ${request.nextUrl.pathname}`)
    return new NextResponse('Too Many Requests', { 
      status: 429,
      headers: {
        ...securityHeaders,
        'Retry-After': '60'
      }
    })
  }
  
  // Add security headers to response
  Object.entries(securityHeaders).forEach(([key, value]) => {
    response.headers.set(key, value)
  })
  
  response.headers.set('X-Request-ID', generateCSRFToken())
  
  // Add cache control for sensitive routes
  if (request.nextUrl.pathname.includes('/dashboard/')) {
    response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate')
    response.headers.set('Pragma', 'no-cache')
    response.headers.set('Expires', '0')
  }
  
  return response
}

// Configure which routes the middleware runs on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}