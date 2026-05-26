import { cookies } from 'next/headers';

const DEMO_SESSION_COOKIE = 'x-demo-session';
const DEMO_EMAIL_PREFIX = 'demo@';

/**
 * Check if email is a demo account (demo@*)
 * This is a utility function, not a server action
 */
export const isDemoEmail = (email: string): boolean => {
  return email.toLowerCase().startsWith(DEMO_EMAIL_PREFIX);
};

/**
 * Create a demo session cookie for bypassing auth when MongoDB is unavailable
 */
export const createDemoSession = async (userData: {
  email: string;
  fullName: string;
}) => {
  'use server';
  
  const cookieStore = await cookies();
  const demoSession = JSON.stringify({
    user: {
      id: 'demo-' + Date.now(),
      email: userData.email,
      name: userData.fullName,
    },
    createdAt: new Date().toISOString(),
  });

  cookieStore.set(DEMO_SESSION_COOKIE, btoa(demoSession), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
};

/**
 * Get demo session from cookie
 */
export const getDemoSession = async () => {
  'use server';
  
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(DEMO_SESSION_COOKIE);

  if (!sessionCookie?.value) return null;

  try {
    const decoded = atob(sessionCookie.value);
    return JSON.parse(decoded);
  } catch {
    return null;
  }
};

/**
 * Clear demo session cookie
 */
export const clearDemoSession = async () => {
  'use server';
  
  const cookieStore = await cookies();
  cookieStore.set(DEMO_SESSION_COOKIE, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
};
