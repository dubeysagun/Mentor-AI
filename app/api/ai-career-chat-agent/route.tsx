import { inngest } from "@/inngest/client";
import { NextResponse } from "next/server";
import axios from "axios"; 

export async function POST(req: any) {
    try {
        const { userInput } = await req.json();

        const resultIds = await inngest.send({
            name: 'AiCareerAgent',
            data: {
                userInput: userInput
            }
        });
        const runId = resultIds?.ids[0];

        let runStatus;
        while (true) {
            runStatus = await getRuns(runId);
            if (runStatus?.data[0]?.status === 'Completed') break;
            if (runStatus?.data?.status === 'Cancelled') {
                break;
            }
            await new Promise(resolve => setTimeout(resolve, 500)); // wait half second before checking again
        }

        return NextResponse.json(runStatus.data?.[0].output?.output);
    } catch (error) {
        console.error('Error in /api/ai-career-chat-agent POST:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// ✅ Make getRuns an internal helper (NOT exported)
async function getRuns(runId: string) {
    const result = await axios.get(
        `${process.env.INNGEST_SERVER_HOST}/v1/events/${runId}/runs`,
        {
            headers: {
                Authorization: `Bearer ${process.env.INNGEST_SIGNING_KEY}`
            }
        }
    );

    return result.data;
}




// import { inngest } from "@/inngest/client";
// import { NextResponse } from "next/server";
// import axios from "axios"; 

// export async function POST(req: any) {
//     try {
//         const { userInput } = await req.json();

//         const resultIds = await inngest.send({
//             name: 'AiCareerAgent',
//             data: {
//                 userInput: userInput
//             }
//         });
//         const runId = resultIds?.ids[0];

//         let runStatus;
//         while (true) {
//             runStatus = await getRuns(runId);
//             if (runStatus?.data[0]?.status === 'Completed') break;
//             if (runStatus?.data?.status === 'Cancelled') {
//                 break;
//             }
//             await new Promise(resolve => setTimeout(resolve, 500)); // wait half second before checking again
//         }

//         return NextResponse.json(runStatus.data?.[0].output?.output);
//     } catch (error) {
//         console.error('Error in /api/ai-career-chat-agent POST:', error);
//         return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//     }
// }

// export async function getRuns(runId: string) {
//     // Correct string interpolation for URL:
//     const result = await axios.get(`${process.env.INNGEST_SERVER_HOST}/v1/events/${runId}/runs`, {
//         headers: {
//             Authorization: `Bearer ${process.env.INNGEST_SIGNING_KEY}`
//         }
//     });

//     return result.data;
// }



// // import { inngest } from "@/inngest/client";
// // import { NextResponse } from "next/server";
// // import axios from "axios"; 

// // export async function POST(req: any) {
// //     const { userInput } = await req.json();

// //     const resultIds = await inngest.send({
// //         name: 'AiCareerAgent',
// //         data: {
// //             userInput: userInput
// //         }
// //     });
// //     const runId = resultIds?.ids[0];

// //     let runStatus;
// //     while(true){
// //         runStatus=await getRuns(runId);
// //         if(runStatus?.data[0]?.status === 'Completed') break;
// //         if(runStatus?.data[0]?.status === 'Cancelled'){
// //                 break;
// //             }
// //         await new Promise(resolve => setTimeout(resolve, 500)); // wait for half second before checking again
// //     }

// //     return NextResponse.json(runStatus.data?.[0].output?.output[0]);
// // }

// // export async function getRuns(runId: string) {

// //     // it will return status whether completed or not
// //     const result=await axios.get(process.env.INNGEST_SERVER_HOST+'/v1/events/'+{ runId }+'/runs',{
// //         headers:{
// //             Authorization: `Bearer ${process.env.INNGEST_SIGNING_KEY}`
// //         }
// //     })

// //     return result.data
// // }




// // // import { inngest } from "@inngest/client";

// // // import { Inngest } from "inngest";
// // // const inngest = new Inngest({ name: "AiCareerChatAgent" }); 

// // // import { NextResponse } from "next/server";
// // // import axios from "axios"; 

// // // export async function POST(req: any) {
// // //     const { userInput } = await req.json();

// // //     const resultIds = await inngest.send({
// // //         name: 'AiCareerAgent',
// // //         data: {
// // //             userInput: userInput
// // //         }
// // //     });
// // //     const runId = resultIds?.ids[0];

// // //     let runStatus;
// // //     while(true){
// // //         runStatus=await getRuns(runId);
// // //         if(runStatus?.data[0]?.status === 'Completed') break;
// // //         await new Promise(resolve => setTimeout(resolve, 500)); // wait for half second before checking again
// // //     }

// // //     return NextResponse.json(runStatus.data?.[0].output?.output[0]);
// // // }

// // // export async function getRuns(runId: string) {

// // //     // it will return status whether completed or not
// // //     const result=await axios.get(process.env.INNGEST_SERVER_HOST+'/v1/events/'+{ runId }+'/runs',{
// // //         headers:{
// // //             Authorization: `Bearer ${process.env.INNGEST_SIGNING_KEY}`
// // //         }
// // //     })

// // //     return result.data
// // // }