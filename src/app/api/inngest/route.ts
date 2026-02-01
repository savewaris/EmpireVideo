import { serve } from "inngest/next";
import { inngest } from "@/inngest/client";
import { generateEmpireVideo } from "@/inngest/functions";

// Create an API that serves zero functions first, we will add them next
export const { GET, POST, PUT } = serve({
    client: inngest,
    functions: [
        generateEmpireVideo, // We will create this next
    ],
});
