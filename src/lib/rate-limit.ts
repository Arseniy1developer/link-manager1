// In-memory rate limiting - FREE and works without external services!
// Perfect for starting with 0 budget while maintaining security

interface RateLimitStore {
  [key: string]: {
    count: number
    resetAt: number
  }
}

const store: RateLimitStore = {}

// Cleanup old entries every 5 minutes
setInterval(() => {
  const now = Date.now()
  Object.keys(store).forEach(key => {
    if (store[key].resetAt < now) {
      delete store[key]
    }
  })
}, 5 * 60 * 1000)

class InMemoryRateLimit {
  private limit: number
  private windowMs: number
  private prefix: string

  constructor(limit: number, windowMs: number, prefix: string) {
    this.limit = limit
    this.windowMs = windowMs
    this.prefix = prefix
  }

  async check(identifier: string): Promise<{
    success: boolean
    limit: number
    remaining: number
    reset: number
  }> {
    const key = `${this.prefix}:${identifier}`
    const now = Date.now()

    if (!store[key] || store[key].resetAt < now) {
      // Create new window
      store[key] = {
        count: 1,
        resetAt: now + this.windowMs
      }
      return {
        success: true,
        limit: this.limit,
        remaining: this.limit - 1,
        reset: store[key].resetAt
      }
    }

    // Increment count
    store[key].count++

    const success = store[key].count <= this.limit
    const remaining = Math.max(0, this.limit - store[key].count)

    return {
      success,
      limit: this.limit,
      remaining,
      reset: store[key].resetAt
    }
  }
}

// Rate limiter for login attempts - 5 attempts per 15 minutes
export const loginRateLimit = new InMemoryRateLimit(5, 15 * 60 * 1000, 'login')

// Rate limiter for registration - 3 registrations per hour per IP
export const registerRateLimit = new InMemoryRateLimit(3, 60 * 60 * 1000, 'register')

// Rate limiter for API routes - 100 requests per minute
export const apiRateLimit = new InMemoryRateLimit(100, 60 * 1000, 'api')

// Rate limiter for analytics - 30 requests per minute
export const analyticsRateLimit = new InMemoryRateLimit(30, 60 * 1000, 'analytics')

// Helper function to get client IP
export function getClientIP(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const realIP = request.headers.get('x-real-ip')

  if (forwarded) {
    return forwarded.split(',')[0].trim()
  }

  if (realIP) {
    return realIP
  }

  return 'unknown'
}

// Helper function to check rate limit
export async function checkRateLimit(
  rateLimit: InMemoryRateLimit,
  identifier: string
): Promise<{ success: boolean; limit?: number; remaining?: number; reset?: number }> {
  const result = await rateLimit.check(identifier)
  return result
}
