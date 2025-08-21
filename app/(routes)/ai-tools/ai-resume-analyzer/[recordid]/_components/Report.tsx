import ResumeUploadDialog from '@/app/(routes)/dashboard/_components/ResumeUploadDialog';
import { Button } from '@/components/ui/button';
import { Sparkle } from 'lucide-react';
import React, { useState } from 'react';

function Report({ aiReport }: any) {
    const [openResumeUpload, setOpenResumeDialog] = useState(false);
    const getStatusColor = (per: number) => {
  if (per < 60) return 'red';
  if (per >= 60 && per <= 80) return 'yellow';
  return 'green';
};

const getBorderColor = (per: number) => {
  const color = getStatusColor(per);
  return `border-${color}-500`;
};

const getTextColor = (per: number) => {
  const color = getStatusColor(per);
  return `text-${color}-500`;
};

  return (
    <div>
      <div
        id="logo-sidebar"
        className="w-full md:w-1/2 lg:w-2/5 no-scrollbar flex-shrink-0 bg-gray-100 border-r border-gray-200 overflow-y-auto pt-6 px-6"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-extrabold text-gray-800 gradient-component-text">
            AI Analysis Results
          </h2>
          <Button
            type="button" onClick={()=>setOpenResumeDialog(true)}
          >
            Re-analyze <Sparkle/>
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-blue-200 transform hover:scale-[1.01] transition-transform duration-300 ease-in-out">
          <h3 className="text-xl font-bold text-gray-700 mb-4 flex items-center">
            <i className="fas fa-star text-yellow-500 mr-2"></i> Overall Score
          </h3>
          <div className="flex items-center justify-between mb-4">
            <span className="text-6xl font-extrabold text-blue-600">
              {aiReport?.overall_score}
            </span>
            <span className="text-2xl">/100</span>
          </div>
          <p className="text-lg font-bold text-green-500">
            {aiReport?.overall_remark}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
            <div
              className="bg-white h-2.5 rounded-full"
              style={{ width: `${aiReport?.overall_score || 0}%` }}
            ></div>
          </div>
          <p className="text-gray-600 text-sm">{aiReport?.overall_feedback}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-5 border border-green-200 relative overflow-hidden group">
            <h4 className="text-lg font-semibold text-gray-700 mb-3">
              <i className="fas fa-user-circle text-gray-500 mr-2"></i> Contact
              Info
            </h4>
            <span className="text-4xl font-bold highlight-text">
              {aiReport?.contact_info_score}%
            </span>
            <p className="text-sm text-gray-600 mt-2">
              {aiReport?.contact_info_feedback}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 border border-green-200 relative overflow-hidden group">
            <h4 className="text-lg font-semibold text-gray-700 mb-3">
              <i className="fas fa-briefcase text-gray-500 mr-2"></i> Experience
            </h4>
            <span className="text-4xl font-bold highlight-text">
              {aiReport?.experience_score}%
            </span>
            <p className="text-sm text-gray-600 mt-2">
              {aiReport?.experience_feedback}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 border border-yellow-200 relative overflow-hidden group">
            <h4 className="text-lg font-semibold text-gray-700 mb-3">
              <i className="fas fa-graduation-cap text-gray-500 mr-2"></i>{' '}
              Education
            </h4>
            <span className="text-4xl font-bold warning-text">
              {aiReport?.education_score}%
            </span>
            <p className="text-sm text-gray-600 mt-2">
              {aiReport?.education_feedback}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 border border-red-200 relative overflow-hidden group">
            <h4 className="text-lg font-semibold text-gray-700 mb-3">
              <i className="fas fa-lightbulb text-gray-500 mr-2"></i> Skills
            </h4>
            <span className="text-4xl font-bold danger-text">
              {aiReport?.skills_score}%
            </span>
            <p className="text-sm text-gray-600 mt-2">
              {aiReport?.skills_feedback}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
          <h3 className="text-xl font-bold text-gray-700 mb-4 flex items-center">
            <i className="fas fa-lightbulb text-orange-400 mr-2"></i> Tips for
            Improvement
          </h3>
          <ol className="list-none space-y-4">
            {aiReport?.tips?.map((tip: any, index: number) => (
              <li key={index} className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-3">
                  <i className="fas fa-check"></i>
                </span>
                <div>
                  <p className="font-semibold text-gray-800">{tip.title}</p>
                  <p className="text-gray-600 text-sm">{tip.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-md p-5 border border-green-200">
            <h3 className="text-lg font-bold text-gray-700 mb-3 flex items-center">
              <i className="fas fa-hand-thumbs-up text-green-500 mr-2"></i>{' '}
              What's Good
            </h3>
            <ul className="list-disc list-inside text-gray-600 text-sm space-y-2">
              {aiReport?.good_points?.map((point: string, index: number) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-md p-5 border border-red-200">
            <h3 className="text-lg font-bold text-gray-700 mb-3 flex items-center">
              <i className="fas fa-hand-thumbs-down text-red-500 mr-2"></i> Needs
              Improvement
            </h3>
            <ul className="list-disc list-inside text-gray-600 text-sm space-y-2">
              {aiReport?.improvement_points?.map(
                (point: string, index: number) => (
                  <li key={index}>{point}</li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="bg-blue-600 text-white rounded-lg shadow-md p-6 mb-6 text-center gradient-button-bg">
          <h3 className="text-2xl font-bold mb-3">
            Ready to refine your resume?
          </h3>
          <p className="text-base mb-4">
            Make your application stand out with our premium insights and
            features.
          </p>
          <button
            type="button"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-blue-600 bg-white"
          >
            Upgrade to Premium <i className="fas fa-arrow-right ml-2"></i>
          </button>
        </div>
      </div>
      <ResumeUploadDialog openResumeUpload = {openResumeUpload} setOpenResumeDialog={()=>setOpenResumeDialog(false)}/>
    </div>
  )
}

export default Report
