// components/StoryContestDashboardCard.tsx
'use client';

import { contestSubmissionTranslations } from '@/lib/contest-submission-translations';
import { contestConfig, isEditingAllowed } from '@/lib/contestConfig';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/language-context'; 

interface StoryContestDashboardCardProps {
  submission?: {
    id: string;
    status: 'draft' | 'submitted' | 'locked';
    submittedAt?: string;
  };
}

export function StoryContestDashboardCard({ submission }: StoryContestDashboardCardProps) {
  const { language } = useLanguage();
  const t = contestSubmissionTranslations[language as keyof typeof contestSubmissionTranslations] || contestSubmissionTranslations.en;
  const canEdit = isEditingAllowed();

  const getButtonText = () => {
    if (!submission) return t.dashboardCard.enterNow;
    if (!canEdit) return t.dashboardCard.viewOnly;
    return t.dashboardCard.viewEdit;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted':
        return 'bg-green-900/50 text-green-300';
      case 'locked':
        return 'bg-red-900/50 text-red-300';
      default:
        return 'bg-gray-900/50 text-gray-300';
    }
  };

  const getStatusText = (status: string) => {
    return t.status[status as keyof typeof t.status];
  };

  return (
    <div className="bg-[#1A1D2E] rounded-lg border border-[#323232] p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-white">
              {t.dashboardCard.title}
            </h3>
            {submission && (
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                  submission.status
                )}`}
              >
                {getStatusText(submission.status)}
              </span>
            )}
          </div>
          
          <p className="text-gray-400 text-sm mb-4">
            {contestConfig.editDeadline
              ? `Share your entrepreneurial journey and win amazing prizes. Contest open until ${contestConfig.editDeadline.toLocaleDateString()}.`
              : t.dashboardCard.descriptionNoDeadline
            }
          </p>

          {submission?.submittedAt && (
            <p className="text-xs text-gray-500 mb-4">
              Submitted on {new Date(submission.submittedAt).toLocaleDateString()}
            </p>
          )}
        </div>
        
        <div className="ml-4">
          <span className="text-2xl">📝</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex-1">
          <Link href="/storytelling-contest/submit">
            <Button
              className={`${
                submission?.status === 'submitted'
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : submission?.status === 'locked'
                  ? 'bg-gray-600 hover:bg-gray-700'
                  : 'bg-[#FA9B51] hover:bg-[#FA9B51]/90'
              } text-white font-medium transition-colors`}
            >
              {getButtonText()}
              <svg
                className="ml-2 -mr-1 h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Button>
          </Link>
        </div>

        {!canEdit && contestConfig.editDeadline && (
          <div className="ml-4 text-right">
            <p className="text-xs text-red-400 font-medium">
              Deadline passed
            </p>
            <p className="text-xs text-gray-500">
              {contestConfig.editDeadline.toLocaleDateString()}
            </p>
          </div>
        )}
      </div>

      {/* Progress indicator for incomplete submissions */}
      {submission?.status === 'draft' && (
        <div className="mt-4 pt-4 border-t border-[#323232]/50">
          <div className="flex items-center text-xs text-gray-500">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse"></div>
            Draft saved - complete your submission when ready
          </div>
        </div>
      )}
    </div>
  );
}