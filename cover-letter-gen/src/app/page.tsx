import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function LandingPage() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white selection:bg-purple-500/30">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

            {/* Navbar */}
            <nav className="fixed top-0 w-full p-6 flex justify-between items-center z-50 backdrop-blur-sm">
                <div className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                    CoverLetterGen
                </div>
                <Link
                    href="/sign-in"
                    className="px-4 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors text-sm font-medium"
                >
                    Sign In
                </Link>
            </nav>

            {/* Hero */}
            <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
                <div className="inline-block mb-4 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-semibold tracking-wider uppercase">
                    AI-Powered Career Tools
                </div>
                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                    Generate <span className="gradient-text">Viral</span> Cover Letters in Seconds
                </h1>
                <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
                    Stop staring at a blank screen. Paste your resume and the job description, and let our AI craft a personalized, high-converting cover letter instantly.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link
                        href="/dashboard"
                        className="group relative px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-100 transition-all flex items-center gap-2"
                    >
                        Get Started Free
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </main>
    );
}
