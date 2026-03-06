import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// In routes ko hum protect karenge
const isProtectedRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/expenses(.*)',
  '/tasks(.*)',
]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) await auth.protect();
});

export const config = {
  matcher: [
    // Next.js internals aur static files ko ignore karo
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Hamesha API routes par chale
    '/(api|trpc)(.*)',
  ],
};