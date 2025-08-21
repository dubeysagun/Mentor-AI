import React from 'react'
import {Button} from '@/components/ui/button'
function WelcomeBanner() {
  return (
    <div className='p-5 bg-gradient-to-r from-[#71ca9f] via-[#386ee3] to-[#930a91] rounded-xl'>
      <h2 className='font-bold text-2xl text-white'>AI Career Coach Agent</h2>
      <p className = 'text-white'>Unlock career clarity with data-driven insights and AI-powered guidance.</p>
      <Button variant={'outline'} className='mt-3'>Let's Get Started </Button>
    </div>
    )
}

export default WelcomeBanner