import Header from "@/components/Header";
import {getAuth} from "@/lib/better-auth/auth";
import {headers} from "next/headers";
import {redirect} from "next/navigation";
import { getDemoSession } from "@/lib/demo-auth";

const Layout = async ({ children }: { children : React.ReactNode }) => {
    let session: Awaited<ReturnType<Awaited<ReturnType<typeof getAuth>>['api']['getSession']>> | null = null;

    try {
        const auth = await getAuth();
        session = await auth.api.getSession({ headers: await headers() });
    } catch {
        // Check for demo session as fallback
        session = await getDemoSession();
    }

    if(!session?.user) redirect('/sign-in');

    const user = {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
    }

    return (
        <main className="min-h-screen text-gray-400">
            <Header user={user} />

            <div className="container py-10">
                {children}
            </div>
        </main>
    )
}
export default Layout
