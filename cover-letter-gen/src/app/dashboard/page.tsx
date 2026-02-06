"use client";

import { useFormStatus } from "react-dom";
import { generateCoverLetter } from "@/app/actions";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import ReactMarkdown from 'react-markdown';

export default function Dashboard() {
    const [generatedText, setGeneratedText] = useState<string>("");

    async function handleSubmit(formData: FormData) {
        const result = await generateCoverLetter(formData);
        if (result?.data) {
            setGeneratedText(result.data);
        }
    }

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-theme(spacing.16))] gap-6 p-6">
            {/* Input Section */}
            <div className="flex-1 glass-panel rounded-2xl p-6 flex flex-col">
                <h2 className="text-xl font-semibold mb-4 text-white">Input Details</h2>
                <form action={handleSubmit} className="flex-1 flex flex-col gap-4">
                    <div className="flex-1 flex flex-col gap-2">
                        <label className="text-sm text-gray-400">Your Resume</label>
                        <textarea
                            name="resumeText"
                            className="flex-1 w-full bg-white/5 border border-white/10 rounded-lg p-4 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                            placeholder="Paste your resume content here..."
                            required
                        />
                    </div>

                    <div className="flex-1 flex flex-col gap-2">
                        <label className="text-sm text-gray-400">Job Description</label>
                        <textarea
                            name="jobDescription"
                            className="flex-1 w-full bg-white/5 border border-white/10 rounded-lg p-4 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                            placeholder="Paste the job description here..."
                            required
                        />
                    </div>

                    <SubmitButton />
                </form>
            </div>

            {/* Output Section */}
            <div className="flex-1 glass-panel rounded-2xl p-6 overflow-hidden flex flex-col">
                <h2 className="text-xl font-semibold mb-4 text-white">Generated Cover Letter</h2>
                <div className="flex-1 overflow-y-auto bg-white/5 rounded-lg p-6 border border-white/10">
                    {generatedText ? (
                        <article className="prose prose-invert max-w-none prose-sm md:prose-base">
                            <ReactMarkdown>{generatedText}</ReactMarkdown>
                        </article>
                    ) : (
                        <div className="h-full flex items-center justify-center text-gray-500 text-sm">
                            Your generated cover letter will appear here.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-50 flex justify-center items-center gap-2"
        >
            {pending ? (
                <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Generating...
                </>
            ) : (
                "Generate Cover Letter"
            )}
        </button>
    );
}
