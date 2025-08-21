import { serve } from "inngest/next";
import { inngest } from "../../../inngest/client";
import { AiCareerAgent, AIResumeAgent, AIRoadmapAgent, helloWorld } from "@/inngest/function";

// Create an API that serves your functions
export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    AiCareerAgent,
    AIResumeAgent,
    AIRoadmapAgent,
  ],
});
