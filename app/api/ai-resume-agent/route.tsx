import { NextRequest, NextResponse } from "next/server";
import { WebPDFLoader } from "@langchain/community/document_loaders/web/pdf";
import { inngest } from "@/inngest/client";
import axios from "axios";
import { Buffer } from "buffer";
import { currentUser } from "@clerk/nextjs/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const resumeFile: File | null = formData.get("resumeFile") as File;
  const recordId = formData.get("recordId") as string;
  const user = await currentUser();

  if (!resumeFile) {
    return NextResponse.json({ error: "No resume file provided" }, { status: 400 });
  }

  // Load PDF text
  const loader = new WebPDFLoader(resumeFile);
  const docs = await loader.load();
  console.log(docs[0]); // Raw PDF Text

  // Convert to Base64
  const arrayBuffer = await resumeFile.arrayBuffer();
  const base64 = Buffer.from(arrayBuffer).toString("base64");

  // Send to Inngest
  const resultIds = await inngest.send({
    name: "AiResumeAgent",
    data: {
      recordId,
      base64ResumeFile: base64,
      pdfText: docs[0]?.pageContent,
      aiAgentType: "/ai-tools/ai-resume-analyzer",
      userEmail: user?.primaryEmailAddress?.emailAddress,
    },
  });

  const runId = resultIds?.ids[0];

  let runStatus;
  while (true) {
    runStatus = await getRuns(runId);
    if (runStatus?.data[0]?.status === "Completed") break;
    if (runStatus?.data[0]?.status === "Cancelled") break;

    // wait half a second before checking again
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  return NextResponse.json(runStatus.data?.[0].output?.output[0]);
}

// ⬇️ Keep helper function private (not exported)
async function getRuns(runId: string) {
  const result = await axios.get(
    `${process.env.INNGEST_SERVER_HOST}/v1/events/${runId}/runs`,
    {
      headers: {
        Authorization: `Bearer ${process.env.INNGEST_SIGNING_KEY}`,
      },
    }
  );

  return result.data;
}
