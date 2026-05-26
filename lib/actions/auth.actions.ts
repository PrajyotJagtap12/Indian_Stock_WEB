'use server';

import { connectToDatabase } from "@/database/mongoose";
import { UserProfile } from "@/database/models/user-profile.model";
import {getAuth} from "@/lib/better-auth/auth";
import {inngest} from "@/lib/inngest/client";
import {headers} from "next/headers";
import { isDemoEmail, createDemoSession, getDemoSession, clearDemoSession } from "@/lib/demo-auth";

const getActionErrorMessage = (error: unknown, fallback: string) => {
    if (error instanceof Error && error.message) return error.message;
    if (typeof error === 'string' && error.trim().length > 0) return error;
    return fallback;
};

export const signUpWithEmail = async ({ email, password, fullName, country, investmentGoals, riskTolerance, preferredIndustry }: SignUpFormData) => {
    const normalizedEmail = email.toLowerCase().trim();
    const demoModeEnabled = process.env.DEMO_MODE === 'true' || process.env.NEXT_PUBLIC_DEMO_MODE === 'true';
    const isDemo = demoModeEnabled || isDemoEmail(normalizedEmail);
    
    try {
        // Bypass database entirely when demo mode is enabled.
        if (demoModeEnabled || isDemo) {
            console.log('[DEMO] Processing demo signup for:', normalizedEmail);
            await createDemoSession({ email: normalizedEmail, fullName });
            
            // Try to send event, but don't fail if Inngest isn't available
            try {
                await inngest.send({
                    name: 'app/user.created',
                    data: { email: normalizedEmail, name: fullName, country, investmentGoals, riskTolerance, preferredIndustry }
                });
            } catch (error) {
                console.log('[DEMO] Inngest send skipped:', error instanceof Error ? error.message : 'unknown error');
            }

            return { success: true, data: { user: { id: 'demo', email: normalizedEmail, name: fullName } } };
        }

        // Regular signup path (requires MongoDB)
        console.log('[AUTH] Processing regular signup for:', normalizedEmail);
        const auth = await getAuth();
        const response = await auth.api.signUpEmail({ body: { email: normalizedEmail, password, name: fullName } })

        if(response) {
            const authUser = (response as { user?: { id?: string; name?: string; email?: string } }).user;
            const profileEmail = (authUser?.email || normalizedEmail).toLowerCase();

            await connectToDatabase();
            await UserProfile.findOneAndUpdate(
                { email: profileEmail },
                {
                    userId: authUser?.id,
                    email: profileEmail,
                    fullName: authUser?.name || fullName,
                    country,
                    investmentGoals,
                    riskTolerance,
                    preferredIndustry,
                },
                { upsert: true, new: true, setDefaultsOnInsert: true }
            );

            await inngest.send({
                name: 'app/user.created',
                data: { email: normalizedEmail, name: fullName, country, investmentGoals, riskTolerance, preferredIndustry }
            })
        }

        return { success: true, data: response }
    } catch (e) {
        // Fallback to demo mode if MongoDB fails for demo email
        if (isDemo) {
            console.log('[DEMO-FALLBACK] MongoDB failed, creating demo session for:', normalizedEmail);
            try {
                await createDemoSession({ email: normalizedEmail, fullName });
                return { success: true, data: { user: { id: 'demo', email: normalizedEmail, name: fullName } } };
            } catch (fallbackError) {
                console.log('[DEMO-FALLBACK] Failed:', fallbackError);
                return { success: false, error: 'Demo session creation failed' };
            }
        }

        console.log('Sign up failed', e)
        return { success: false, error: getActionErrorMessage(e, 'Sign up failed') }
    }
}

export const signInWithEmail = async ({ email, password }: SignInFormData) => {
    const normalizedEmail = email.toLowerCase().trim();
    const demoModeEnabled = process.env.DEMO_MODE === 'true' || process.env.NEXT_PUBLIC_DEMO_MODE === 'true';
    const isDemo = demoModeEnabled || isDemoEmail(normalizedEmail);

    try {
        // In demo mode, allow any email/password and create a session without MongoDB.
        if (demoModeEnabled || isDemo) {
            console.log('[DEMO] Attempting demo login for:', normalizedEmail);
            const demoSession = await getDemoSession();
            if (demoSession?.user?.email === normalizedEmail) {
                return { success: true, data: { user: demoSession.user } };
            }
            // If no session exists, create one (allows re-login)
            await createDemoSession({ email: normalizedEmail, fullName: 'Demo User' });
            return { success: true, data: { user: { id: 'demo', email: normalizedEmail, name: 'Demo User' } } };
        }

        const auth = await getAuth();
        const response = await auth.api.signInEmail({ body: { email: normalizedEmail, password } })

        return { success: true, data: response }
    } catch (e) {
        // Fallback to demo mode if MongoDB fails for demo email
        if (isDemo) {
            console.log('[DEMO-FALLBACK] MongoDB failed, creating demo session for:', normalizedEmail);
            try {
                await createDemoSession({ email: normalizedEmail, fullName: 'Demo User' });
                return { success: true, data: { user: { id: 'demo', email: normalizedEmail, name: 'Demo User' } } };
            } catch (fallbackError) {
                console.log('[DEMO-FALLBACK] Failed:', fallbackError);
                return { success: false, error: 'Demo session creation failed' };
            }
        }

        console.log('Sign in failed', e)
        return { success: false, error: getActionErrorMessage(e, 'Sign in failed') }
    }
}

export const signOut = async () => {
    try {
        await clearDemoSession();

        try {
            const auth = await getAuth();
            await auth.api.signOut({ headers: await headers() });
        } catch (authError) {
            // Ignore auth logout failures in demo/offline mode after clearing demo session.
            console.log('Auth sign out skipped or failed:', authError);
        }

        return { success: true };
    } catch (e) {
        console.log('Sign out failed', e)
        return { success: false, error: getActionErrorMessage(e, 'Sign out failed') }
    }
}
