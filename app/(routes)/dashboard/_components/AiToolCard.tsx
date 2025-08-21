"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { v4 as uuidv4 } from 'uuid';
import { Button } from '@/components/ui/button';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import ResumeUploadDialog from './ResumeUploadDialog';
import RoadmapGeneratorDialog from './RoadmapGeneratorDialog';

interface TOOL {
  name: string;
  desc: string;
  icon: string;
  button: string;
  path: string;
}

type AIToolProps = {
  tool: TOOL;
};

function AiToolCard({tool }: AIToolProps) {
  const id = uuidv4(); 
  const { user } = useUser();
  const router = useRouter();
  const [openResumeUpload, setOpenResumeUpload] = React.useState(false);
  const [openRoadmapDialog, setOpenRoadmapDialog] = React.useState(false);


  const onClickButton = async () => { // <-- CHANGED to async
    // new record to history table

    if(tool.name == 'AI Resume Analyzer'){
      setOpenResumeUpload(true);
      return;
    }

    if(tool.path=='/ai-tools/ai-roadmap-agent'){
      setOpenRoadmapDialog(true);
      return;
    }

    const result = await axios.post('/api/history', {
      recordId: id,
      content: [],
      aiAgentType: tool.path
    });
    console.log(result);
    router.push(tool.path + "/" + id);
  };

  return (
    <div className='p-3 border rounded-lg flex flex-col justify-between min-h-[220px]'>
      <div className='flex justify-center items-center h-12'>
        <Image src={tool.icon} width={40} height={40} alt={tool.name} />
      </div>
      <h2 className='font-bold mt-2 text-center'>{tool.name}</h2>
      <p className='text-gray-400 text-center'>{tool.desc}</p>

      <Link href={tool.path + "/" + id}>
        <Button
          className='w-full mt-3'
          onClick={onClickButton}
        >
          {tool.button}
        </Button>
      </Link>

      <ResumeUploadDialog openResumeUpload={openResumeUpload}
      setOpenResumeDialog={setOpenResumeUpload}/>

      <RoadmapGeneratorDialog
      openDialog={openRoadmapDialog}
      setOpenDialog={()=>setOpenRoadmapDialog(false)}
      />
    </div>
  );
}

export default AiToolCard;


