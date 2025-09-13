// components/StoryContestSuccessModal.tsx
'use client';

import { Fragment, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { contestConfig } from '@/lib/contestConfig';
import { contestSubmissionTranslations } from '@/lib/contest-submission-translations';
import SmartContractStatusPopup from '@/components/dashboard/SmartContractStatusPopup';
import { CheckCircle, X } from 'lucide-react';
import { SiX, SiTelegram } from 'react-icons/si';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StoryContestSuccessModal({ isOpen, onClose }: SuccessModalProps) {
  const t = contestSubmissionTranslations.en;
  const [showDonationModal, setShowDonationModal] = useState(false);

  const handleDonateClick = () => {
    setShowDonationModal(true);
  };

  const handleTwitter = () => {
    window.open(contestConfig.urls.twitter, '_blank');
  };

  const handleTelegram = () => {
    window.open(contestConfig.urls.telegram, '_blank');
  };

  const handleDismiss = () => {
    onClose();
    window.location.href = '/dashboard';
  };

  const handleDonationClose = () => {
    setShowDonationModal(false);
  };

  const handleDonate = (amount: number) => {
    console.log(`Donation initiated: $${amount}`);
    // The SmartContractStatusPopup handles the donation logic
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="bg-[#1A1D2E] border-[#323232] text-white max-w-md">
          <DialogHeader>
            <div className="flex justify-between items-center">
              <DialogTitle className="text-lg font-medium text-white">
                {t.modal.title}
              </DialogTitle>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </DialogHeader>

          {/* Header */}
          <div className="text-center mb-6">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            
            <p className="mt-2 text-sm text-gray-400">
              {t.modal.subtitle}
            </p>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-300 mb-6 text-center">
            {t.modal.description}
          </p>

          {/* CTAs */}
          <div className="space-y-3">
            {/* Primary CTA - Donate */}
            <Button
              onClick={handleDonateClick}
              className="w-full bg-[#FA9B51] hover:bg-[#FA9B51]/90 text-black font-medium"
            >
              <span className="text-lg mr-2">🚀</span>
              {t.modal.donate.title}
            </Button>
            
            <p className="text-xs text-gray-400 text-center px-4">
              {t.modal.donate.description}
            </p>

            {/* Social CTAs */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <Button
                onClick={handleTwitter}
                variant="outline"
                className="bg-transparent border-[#323232] text-white hover:bg-[#323232]"
              >
                <SiX className="mr-2 h-4 w-4" />
                {t.modal.social.twitter}
              </Button>
              
              <Button
                onClick={handleTelegram}
                variant="outline"
                className="bg-transparent border-[#323232] text-white hover:bg-[#323232]"
              >
                <SiTelegram className="mr-2 h-4 w-4" />
                {t.modal.social.telegram}
              </Button>
            </div>

            {/* Dismiss */}
            <div className="text-center mt-6">
              <button
                onClick={handleDismiss}
                className="text-sm text-gray-400 hover:text-gray-300 underline"
              >
                {t.modal.dismiss}
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Donation Modal */}
      <SmartContractStatusPopup
        isOpen={showDonationModal}
        onClose={handleDonationClose}
        onDonate={handleDonate}
        showOnFirstLogin={false}
      />
    </>
  );
}