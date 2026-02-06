
import { pgTable, serial, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const coverLetters = pgTable("cover_letters", {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(), // Clerk User ID
    jobDescription: text("job_description").notNull(),
    resumeText: text("resume_text").notNull(),
    generatedText: text("generated_text").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});
