import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,       
  DialogFooter,
} from "@/components/ui/dialog"
import { File, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';
import { useRouter } from 'next/navigation'; 

function ResumeUploadDialog({ openResumeUpload, setOpenResumeDialog }: any) {

  const [file, setFile] = useState<any>();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onFileChange = (event: any) => {
    const file = event.target.files?.[0]; 
    if (file) {
      console.log(file.name);
      setFile(file);
    } 
  }

  const onUploadAndAnalyze = async () => {
    setLoading(true);
    const recordId = uuidv4();
    const formData = new FormData();
    formData.append('recordId', recordId);
    formData.append('resumeFile', file);

    // Send Form data to backend server
    const result = await axios.post('/api/ai-resume-agent', formData);
    console.log(result.data);
    setLoading(false);
    router.push('/ai-tools/ai-resume-analyzer/' + recordId);
    setOpenResumeDialog(false);
  }

  return (
    <Dialog open={openResumeUpload} onOpenChange={setOpenResumeDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upload Resume pdf file</DialogTitle>
          <DialogDescription>
            <div>
              <label 
                htmlFor='resumeUpload' 
                className='flex items-center flex-col justify-center p-7 border border-dashed rounded-xl hover:bg-slate-100 cursor-pointer'
              >
                <File className='h-10 w-10'/>
                {file ? 
                  <h2 className='mt-3 text-blue-600'>{file?.name}</h2> :
                  <h2 className='mt-3'>Click here to Upload PDF file</h2>
                }
              </label>
              <input 
                type="file" 
                id="resumeUpload" 
                accept="application/pdf" 
                className='hidden' 
                onChange={onFileChange}
              />
            </div>
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant={'outline'}>Cancel</Button>
          <Button disabled={!file || loading} onClick={onUploadAndAnalyze}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin"/> : <Sparkles />} Upload & Analyze
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ResumeUploadDialog
