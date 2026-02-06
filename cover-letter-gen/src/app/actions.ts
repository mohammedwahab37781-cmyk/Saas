"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { coverLetters } from "@/db/schema";
import { OpenAI } from "openai";
import { revalidatePath } from "next/cache";

const client = new OpenAI({
    apiKey: process.env.GITHUB_TOKEN, // Using GitHub Models
    baseURL: "https://models.inference.ai.azure.com", // GitHub Models Endpoint
});

export async function generateCoverLetter(formData: FormData) {
    const { userId } = auth();
    if (!userId) throw new Error("Unauthorized");

    const jobDescription = formData.get("jobDescription") as string;
    const resumeText = formData.get("resumeText") as string;

    if (!jobDescription || !resumeText) {
        return { error: "Missing input fields" };
    }

    try {
        const response = await client.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are an expert career coach. Write a compelling, unique cover letter based on this resume and job description. Output in Markdown format.",
                },
                {
                    role: "user",
                    content: `RESUME:\n${resumeText}\n\nJOB DESCRIPTION:\n${jobDescription}`,
                },
            ],
            model: "gpt-4o", // GitHub Models usually supports gpt-4o
            temperature: 0.7,
        });

        const generatedText = response.choices[0].message.content || "";

        await db.insert(coverLetters).values({
            userId,
            jobDescription,
            resumeText,
            generatedText,
        });

        revalidatePath("/dashboard");
        return { success: true, data: generatedText };
    } catch (error) {
        console.error("Error generating letter:", error);
        return { error: "Failed to generate cover letter" };
    }
}
