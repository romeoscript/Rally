// app/storytelling-contest/submit/page.tsx
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth/auth';
import { headers } from 'next/headers';
import prisma from '@/lib/prisma/client';
import { StoryContestForm } from '@/components/StoryContestForm';
import { isEditingAllowed } from '@/lib/contestConfig';

export default async function StoryContestSubmitPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session?.user?.id) {
    redirect('/auth/sign-in?callbackUrl=/storytelling-contest/submit');
  }

  // Fetch existing submission if any
  const existingSubmission = await prisma.storyContestSubmission.findUnique({
    where: { userId: session.user.id }
  });

  const canEdit = isEditingAllowed();

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-6 px-6">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <a href="/" className="hover:text-gray-300">Home</a>
            <span>/</span>
            <a href="/storytelling-contest" className="hover:text-gray-300">Contest</a>
            <span>/</span>
            <span className="text-white">Submit</span>
          </div>
        </nav>

        {/* Status Banner */}
        {existingSubmission && (
          <div className="mb-6 px-6">
            <div className={`rounded-lg p-4 border ${
              existingSubmission.status === 'submitted' && canEdit
                ? 'bg-blue-900/20 border-blue-500/50'
                : existingSubmission.status === 'locked' || !canEdit
                ? 'bg-yellow-900/20 border-yellow-500/50'
                : 'bg-gray-900/20 border-gray-500/50'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-white">
                    {existingSubmission.status === 'submitted' && canEdit
                      ? 'Your story has been submitted'
                      : !canEdit
                      ? 'Submission period closed'
                      : 'Draft saved'}
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">
                    {existingSubmission.status === 'submitted' && canEdit
                      ? 'You can still edit your submission until the deadline.'
                      : !canEdit
                      ? 'Your submission is now locked for review.'
                      : 'Complete your submission when ready.'}
                  </p>
                </div>
                <div className="flex items-center">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    existingSubmission.status === 'submitted'
                      ? 'bg-green-900/50 text-green-300'
                      : existingSubmission.status === 'locked'
                      ? 'bg-red-900/50 text-red-300'
                      : 'bg-gray-900/50 text-gray-300'
                  }`}>
                    {existingSubmission.status === 'submitted' 
                      ? '✅ Submitted'
                      : existingSubmission.status === 'locked'
                      ? '🔒 Locked'
                      : '📝 Draft'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="bg-[#1A1D2E] shadow-sm rounded-lg border border-[#323232]">
          <StoryContestForm 
            existingSubmission={existingSubmission} 
            userEmail={session.user.email}
          />
        </div>
      </div>
    </div>
  );
}