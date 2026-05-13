export { auth as middleware } from '@/lib/auth'

export const config = {
  matcher: ['/dashboard/:path*', '/api/links/:path*', '/api/user/:path*', '/api/analytics/:path*'],
}
