import { inngest } from "./client";
import { createAgent, gemini } from "@inngest/agent-kit";
import ImageKit from "imagekit";

import { db } from "@/configs/db";
import { HistoryTable } from "@/configs/schema";

//
// Example hello world
//
export const helloWorld = inngest.createFunction(
  { id: "hello-world" },
  { event: "test/hello.world" },
  async ({ event, step }) => {
    await step.sleep("wait-a-moment", "1s");
    return { message: `Hello ${event.data.email}!` };
  }
);

//
// Career Chat Agent
//
export const AiCareerChatAgent = createAgent({
  name: "AiCareerChatAgent",
  description: "An AI agent to assist with career-related queries.",
  system: `You are a helpful, professional AI Career Coach Agent. Your role is to guide users with questions related to careers, including job search advice, interview preparation, resume improvement, skill development, career transitions, and industry trends. Always respond with clarity, encouragement, and actionable advice tailored to the user's needs. If the user asks something unrelated to careers, gently inform them that you are a career coach and suggest relevant career-focused questions instead.`,
  model: gemini({
    model: "gemini-2.5-flash",
    apiKey: process.env.GEMINI_API_KEY || ""
  })
});

//
// Resume Analyzer Agent
//
export const AiResumeAnalyzerAgent = createAgent({
  name: "AiResumeAnalyzerAgent",
  description: "An AI agent to analyze resumes and provide feedback.",
  system: `You are an advanced AI Resume Analyzer Agent. Return a JSON report with overall_score, overall_feedback, summary_comment, section scores, tips_for_improvement, whats_good, and needs_improvement.`,
  model: gemini({
    model: "gemini-2.5-flash",
    apiKey: process.env.GEMINI_API_KEY || ""
  })
});

//
// Roadmap Generator Agent
//
export const AIRoadmapGeneratorAgent = createAgent({
  name: "AIRoadmapGeneratorAgent",
  description: "Generate a React flow tree-structured learning roadmap.",
  system: `Generate a roadmap JSON with initialNodes and initialEdges. Each node must have title, description, and link.`,
  model: gemini({
    model: "gemini-2.0-flash",
    apiKey: process.env.GEMINI_API_KEY || ""
  })
});

//
// Career Agent Inngest Function
//
export const AiCareerAgent = inngest.createFunction(
  { id: "AiCareerAgent" },
  { event: "AiCareerAgent" },
  async ({ event }) => {
    const { userInput } = event.data;
    const result = await AiCareerChatAgent.run(userInput);
    return result.output ?? result;
  }
);

//
// ImageKit Setup
//
const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY || "",
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY || "",
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT || ""
});

//
// 🔧 Helper to normalize AI outputs into plain string
//
function extractTextOutput(output: unknown): string {
  if (!output) return "";
  if (typeof output === "string") return output;

  if (Array.isArray(output)) {
    return output
      .map((msg: any) =>
        typeof msg.content === "string" ? msg.content : ""
      )
      .join("\n");
  }

  return String(output);
}

//
// Resume Agent Function
//
export const AIResumeAgent = inngest.createFunction(
  { id: "AiResumeAgent" },
  { event: "AiResumeAgent" },
  async ({ event, step }) => {
    const { recordId, base64ResumeFile, pdfText, aiAgentType, userEmail } =
      event.data;

    // Upload to ImageKit
    const uploadFileUrl = await step.run("uploadResume", async () => {
      const file = await imagekit.upload({
        file: base64ResumeFile,
        fileName: `${Date.now()}.pdf`,
        isPublished: true
      });
      return file.url;
    });

    // Run resume analyzer
    const aiResumeReport = await AiResumeAnalyzerAgent.run(pdfText);
    const rawContent = extractTextOutput(aiResumeReport.output);

    // Clean fences
    const rawContentJson = rawContent
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    let parsedJson: any;
    try {
      parsedJson = JSON.parse(rawContentJson);
    } catch (err) {
      console.error("❌ Failed to parse resume JSON:", rawContentJson, err);
      parsedJson = { error: "Invalid JSON from AI", raw: rawContentJson };
    }

    // Save to DB
    await step.run("SaveToDb", async () => {
      await db.insert(HistoryTable).values({
        recordId,
        content: parsedJson,
        aiAgentType,
        createdAt: new Date().toISOString(),
        userEmail,
        metaData: uploadFileUrl
      });
    });

    return parsedJson;
  }
);

//
// Roadmap Agent Function
//
export const AIRoadmapAgent = inngest.createFunction(
  { id: "AIRoadmapAgent" },
  { event: "AIRoadmapAgent" },
  async ({ event, step }) => {
    const { roadmapId, userInput, userEmail } = event.data;

    const roadmapResult = await AIRoadmapGeneratorAgent.run(
      "UserInput " + userInput
    );
    const rawContent = extractTextOutput(roadmapResult.output);

    const rawContentJson = rawContent
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    let parsedJson: any;
    try {
      parsedJson = JSON.parse(rawContentJson);
    } catch (err) {
      console.error("❌ Failed to parse roadmap JSON:", rawContentJson, err);
      parsedJson = { error: "Invalid JSON from AI", raw: rawContentJson };
    }

    // Save to DB
    await step.run("SaveToDb", async () => {
      await db.insert(HistoryTable).values({
        recordId: roadmapId,
        content: parsedJson,
        aiAgentType: "/ai-tools/ai-roadmap-agent",
        createdAt: new Date().toISOString(),
        userEmail,
        metaData: userInput
      });
    });

    return parsedJson;
  }
);
