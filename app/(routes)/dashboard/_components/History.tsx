"use client"
import React, { useEffect, useState } from 'react'
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import axios from "axios";
import { aiToolsList } from "./AiToolsList";

function History() {
    // creating state to detect user history
    const [userHistory, setUserHistory] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        GetHistory();
    }, []);

    const GetHistory = async () => {
        setLoading(true);
        try {
            const result = await axios.get('/api/history');
            // Ensure result.data is always an array
            const data = Array.isArray(result.data) ? result.data
                : Array.isArray(result.data?.history) ? result.data.history
                : [];
            setUserHistory(data);
        } catch (error) {
            console.error(error);
            setUserHistory([]); // fallback to empty
        }
        setLoading(false);
    };

    const GetAgentName = (path: string) => {
        const agent = aiToolsList.find(item => item.path == path);
        return agent;
    };

    return (
        <div className='mt-5 p-5 border rounded-xl'>
            <h2 className='font-bold text-lg'>Previous History</h2>
            <p>What you have previously worked on, You can find here</p>

            {loading &&
                <div>
                    {[1, 2, 3, 4, 5].map((item, index) => (
                        <div key={index}>
                            <Skeleton className='h-[50px] mt-4 w-full rounded-md' />
                        </div>
                    ))}
                </div>
            }

            {userHistory?.length == 0 && !loading ?
                <div className='flex items-center justify-center mt-5 flex-col mt-6'>
                    <Image src={'/idea.png'} alt='bulb'
                        width={50}
                        height={50}
                    />
                    <h2>You do not have any history</h2>
                    <Button className='mt-5'>Explore AI Tools</Button>
                </div> :
                <div>
                    {userHistory?.map((history: any, index: number) => (

                        <Link href={history?.aiAgentType + "/" + history?.recordId} className='flex justify-between items-center my-3 space-y-6 border p-3 rounded-lg' key={index}>
                            <div className='flex gap-5'>
                                {/* <Image src={GetAgentName(history?.aiAgentType)?.icon} alt={'image'} width={20} height={20}/> */}
                                <h2>{GetAgentName(history?.aiAgentType)?.name}</h2>
                            </div>
                            <h2>{history.createdAt}</h2>
                        </Link>

                    ))}
                </div>
            }
        </div>
    )
}

export default History


// "use client"
// import React, { useEffect, useState } from 'react'
// import Image from 'next/image';
// import { Button } from '@/components/ui/button';
// import { Skeleton } from '@/components/ui/skeleton';
// import Link from 'next/link';
// import axios from "axios";
// import {aiToolsList} from "./AiToolsList";

// function History() {
//     // creating state to detect user history
//     const[userHistory, setUserHistory] = useState([]);
//     const [loading,setLoading]=useState(false);
//     useEffect(()=>{
//         GetHistory();
//     },[])

//     const GetHistory=async()=>{
//         setLoading(true)
//         const result = await axios.get('/api/history');
//         console.log(result.data)
//         setUserHistory(result.data);
//         setLoading(false)
//     }

//     const GetAgentName = (path:string)=>{
//         const agent = aiToolsList.find(item=> item.path == path);
//         return agent
//     }

//   return (
//     <div className='mt-5 p-5 border rounded-xl'>
//         <h2 className='font-bold text-lg'>Previous History</h2>
//         <p>What you have previously worked on, You can find here</p>

//         {loading && 
//         <div>
//             {[1,2,3,4,5].map((item,index)=>(
//                 <div key={index}>
//                     <Skeleton className='h-[50px] mt-4 w-full rounded-md'/>
//                 </div>
//             ))}
//         </div>}

//         {userHistory?.length == 0 && ! loading ?
//             <div className='flex items-center justify-center mt-5 flex-col mt-6'>
//                 <Image src={'/idea.png'} alt='bulb' 
//                     width={50}
//                     height={50}    
//                 />
//                 <h2>You do not have any history</h2>
//                 <Button className='mt-5'>Explore AI Tools</Button>
//             </div> :
//             <div>
//                 {userHistory?.map((history:any,index:number)=>(

//                     <Link href={history?.aiAgentType +"/"+ history?.recordId} className='flex justify-between items-center my-3 space-y-6 border p-3 rounded-lg'>
//                         <div key={index} className='flex gap-5'>
//                             {/* <Image src={GetAgentName(history?.aiAgentType)?.icon} alt={'image'} width={20} height={20}/> */}
//                             <h2>{GetAgentName(history?.aiAgentType)?.name}</h2>
//                         </div>
//                         <h2>{history.createdAt}</h2>
//                     </Link>
                    
//                 ))}
//             </div>
//         }
//     </div>
//   )
// }

// export default History