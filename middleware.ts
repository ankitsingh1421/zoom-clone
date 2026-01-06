import { clerkMiddleware, createRouteMatcher, redirectToSignIn } from '@clerk/nextjs/server';

const protectedRoute = createRouteMatcher([
  '/',
  '/upcoming',
  '/meeting(.*)',
  '/previous',
  '/recordings',
  '/personal-room',
]);

export default clerkMiddleware((auth, req) => {
  const { userId } = auth();

  if (protectedRoute(req) && !userId) {
    return redirectToSignIn({ returnBackUrl: req.url }); // ✅ Correct way to handle redirects
  }
});

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};
