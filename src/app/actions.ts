"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { series } from "@/lib/schema";
import { inngest } from "@/inngest/client";
import { redirect } from "next/navigation";

export async function createSeriesAction(prevState: any, formData: FormData) {
    const { userId } = await auth();
    if (!userId) return { error: "Not authenticated" };

    const rawData = {
        topic: formData.get("topic") as string,
        voice: formData.get("voice") as string,
        music: formData.get("music") as string,
        style: formData.get("style") as string,
        captionStyle: formData.get("captionStyle") as string,
        schedule: formData.get("schedule") as string,
        customTopic: formData.get("customTopic") as string,
    };

    const finalTopic = rawData.topic === "custom" ? rawData.customTopic : rawData.topic;

    // 1. Insert into Neon
    const [newSeries] = await db.insert(series).values({
        userId,
        name: `${finalTopic} Series`,
        topic: finalTopic,
        voice: rawData.voice,
        style: rawData.style,
        schedule: rawData.schedule,
    }).returning();

    if (!newSeries) {
        return { error: "Failed to create series" };
    }

    // 2. Trigger Inngest Event
    await inngest.send({
        name: "app/generate-video",
        data: {
            seriesId: newSeries.id,
            topic: finalTopic,
            userId: userId,
            instructions: "First episode of the series."
        },
    });

    return { success: true };
}
