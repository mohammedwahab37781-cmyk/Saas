import { UserButton } from "@clerk/nextjs";
import { FileText, LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { db } from "@/db";
import { coverLetters } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { desc, eq } from "drizzle-orm";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { userId } = auth();

    if (!userId) return null;

    const history = await db.select()
        .from(coverLetters)
        .where(eq(coverLetters.userId, userId))
        .orderBy(desc(coverLetters.createdAt))
        .limit(10);

    return (
        <div className="min-h-screen bg-black text-gray-100 flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 flex flex-col bg-black/50 backdrop-blur-xl fixed h-full z-10">
                <div className="p-6 border-b border-white/10">
                    <Link href="/" className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                        CoverLetterGen
                    </Link>
                </div>

                <div className="p-4 flex flex-col gap-2 overflow-y-auto flex-1">
                    <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-colors">
                        <LayoutDashboard size={18} />
                        <span className="font-medium">New Generator</span>
                    </Link>

                    <div className="mt-6">
                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 mb-3">History</h3>
                        <div className="flex flex-col gap-1">
                            {history.map((letter) => (
                                <div key={letter.id} className="px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer text-sm text-gray-400 truncate transition-colors">
                                    <div className="flex items-center gap-2">
                                        <FileText size={14} />
                                        <span className="truncate">{letter.jobDescription.substring(0, 20)}...</span>
                                    </div>
                                </div>
                            ))}
                            {history.length === 0 && (
                                <div className="px-4 text-xs text-gray-600 italic">No history yet</div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="p-4 border-t border-white/10">
                    <div className="flex items-center gap-3 px-2">
                        <UserButton afterSignOutUrl="/" />
                        <span className="text-sm font-medium">My Account</span>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 min-h-screen relative">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>
                {children}
            </main>
        </div>
    );
}
