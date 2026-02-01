import { inngest } from "./client";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { createClient } from "@deepgram/sdk";
import Replicate from "replicate";
import { db } from "@/lib/db";
import { videos } from "@/lib/schema";
import { eq } from "drizzle-orm";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const deepgram = createClient(process.env.DEEPGRAM_API_KEY || "");
const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN || "" });

export const generateEmpireVideo = inngest.createFunction(
    { id: "generate-empire-video", concurrency: 2 },
    { event: "app/generate-video" },
    async ({ event, step }) => {

        const { seriesId, topic, instructions } = event.data;

        // 1. Generate Script with Gemini
        const scriptData = await step.run("generate-script", async () => {
            const model = genAI.getGenerativeModel({ model: "gemini-pro" });
            const prompt = `Write a 60-second video script about "${topic}". 
      ${instructions || ""}
      Return valid JSON with:
      {
        "script": "Full voiceover text...",
        "scenes": [
            { "text": "Segment 1 text", "imagePrompt": "Visual description for AI image generator..." },
            ...
        ]
      }`;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            // Basic cleaning of markdown code blocks if present
            const jsonStr = text.replace(/```json/g, "").replace(/```/g, "");
            return JSON.parse(jsonStr);
        });

        // 2. Generate Audio (Voiceover)
        const audioUrl = await step.run("generate-voice", async () => {
            // Example Deepgram TTS call
            // In a real app, you'd upload the result to S3/Supabase Storage
            // For now returning a placeholder or calling the API if keys exist
            if (!process.env.DEEPGRAM_API_KEY) return "https://placehold.co/audio.mp3";

            const response = await deepgram.speak.request(
                { text: scriptData.script },
                { model: "aura-asteria-en" }
            );
            // This returns a stream, needing upload logic. 
            // Simulating the URL for this scaffold.
            return "https://storage.example.com/generated-audio.mp3";
        });

        // 3. Generate Images (Parallel)
        const imageUrls = await step.run("generate-images", async () => {
            const prompts = scriptData.scenes.map((s: any) => s.imagePrompt);

            // Use Promise.all to generate in parallel, or map serially
            // Replicate logic ...
            return prompts.map((_: any, i: number) => `https://placehold.co/600x400?text=Scene+${i + 1}`);
        });

        // 4. Update Database that assets are ready
        await step.run("update-db-assets", async () => {
            await db.update(videos)
                .set({
                    status: "generating_render",
                    script: scriptData,
                    assets: { audioUrl, imageUrls }
                })
                .where(eq(videos.seriesId, seriesId));
        });

        // 5. Trigger Rendering (Remotion)
        // In a real scenario, this would trigger a Lambda. Here we simulate the completion.
        await step.run("trigger-render", async () => {
            // ... Remotion Lambda Trigger logic ...

            // Mark as completed
            await db.update(videos)
                .set({
                    status: "completed",
                    videoUrl: "https://example.com/final_video.mp4"
                })
                .where(eq(videos.seriesId, seriesId));
        });

        return { success: true, topic };
    }
);
