'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { storyContestSchema, StoryContestFormData, wordCount } from '@/lib/validations/storyContest';
import { contestConfig, isEditingAllowed } from '@/lib/contestConfig';
import { contestSubmissionTranslations } from '@/lib/contest-submission-translations';
import { StoryContestSuccessModal } from './StoryContestSuccessModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

interface StoryContestFormProps {
  existingSubmission?: any;
  userEmail?: string;
}

export function StoryContestForm({ existingSubmission, userEmail }: StoryContestFormProps) {
  // FIXED: Access the English translations directly
  const t = contestSubmissionTranslations.en;
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  
  const canEdit = isEditingAllowed();
  const isReadOnly = !canEdit && existingSubmission;

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors, isValid },
    setError,
    setValue
  } = useForm<StoryContestFormData>({
    resolver: zodResolver(storyContestSchema),
    defaultValues: existingSubmission ? {
      storyTitle: existingSubmission.storyTitle,
      storyText: existingSubmission.storyText,
      country: existingSubmission.country,
      twitterHandle: existingSubmission.twitterHandle,
      telegramHandle: existingSubmission.telegramHandle,
      retweetUrl: existingSubmission.retweetUrl || '',
      usdtAddress: existingSubmission.usdtAddress || '',
      consentRules: true,
      consentPublish: true,
    } : {
      storyTitle: '',
      storyText: '',
      country: '',
      twitterHandle: '',
      telegramHandle: '',
      retweetUrl: '',
      usdtAddress: '',
      consentRules: false,
      consentPublish: false,
    },
    mode: 'onChange'
  });

  const watchedStoryText = watch('storyText', '');
  const currentWordCount = wordCount(watchedStoryText || '');

  const onSubmit = async (data: StoryContestFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/storytelling-contest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.errors) {
          Object.entries(result.errors).forEach(([field, message]) => {
            setError(field as keyof StoryContestFormData, {
              type: 'server',
              message: t.errors[message as keyof typeof t.errors] || message as string
            });
          });
        } else {
          setSubmitError(t.errors[result.error as keyof typeof t.errors] || t.errors.submissionFailed);
        }
        return;
      }

      if (result.isFirstSubmission) {
        setShowSuccessModal(true);
      } else {
        window.location.reload();
      }
      
    } catch (error) {
      setSubmitError(t.errors.submissionFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isReadOnly) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <Alert className="mb-6 border-yellow-500/50 bg-yellow-500/10">
          <AlertTriangle className="h-4 w-4 text-yellow-400" />
          <AlertDescription className="text-yellow-300">
            The editing deadline has passed. Your submission is now locked.
          </AlertDescription>
        </Alert>
        
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">
              {existingSubmission?.storyTitle}
            </h2>
            <p className="text-gray-400 whitespace-pre-wrap">
              {existingSubmission?.storyText}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-2xl mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-2">
            {t.form.title}
          </h1>
          <p className="text-gray-400">
            {t.form.description}
          </p>
          {userEmail && (
            <p className="text-sm text-gray-500 mt-2">
              {t.form.userInfo.email.replace('{{email}}', userEmail)}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <Label htmlFor="storyTitle" className="text-gray-300 mb-1 block">
              {t.form.storyTitle.label} *
            </Label>
            <Input
              id="storyTitle"
              type="text"
              {...register('storyTitle')}
              placeholder={t.form.storyTitle.placeholder}
              className="bg-black/20 border-[#323232] text-white placeholder:text-gray-500"
              maxLength={contestConfig.limits.titleMaxLength}
            />
            {errors.storyTitle && (
              <p className="mt-1 text-sm text-red-400">
                {errors.storyTitle.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="storyText" className="text-gray-300 mb-1 block">
              {t.form.storyText.label} *
            </Label>
            <Textarea
              id="storyText"
              {...register('storyText')}
              placeholder={t.form.storyText.placeholder}
              rows={10}
              className="bg-black/20 border-[#323232] text-white placeholder:text-gray-500 resize-vertical"
            />
            <div className="flex justify-between items-center mt-1">
              <p
                className={`text-sm ${
                  currentWordCount < contestConfig.limits.storyMinWords
                    ? 'text-red-400'
                    : currentWordCount > contestConfig.limits.storyMaxWords
                    ? 'text-red-400'
                    : 'text-gray-500'
                }`}
              >
                {currentWordCount} / {contestConfig.limits.storyMinWords}-{contestConfig.limits.storyMaxWords} words
              </p>
            </div>
            {errors.storyText && (
              <p className="mt-1 text-sm text-red-400">
                {errors.storyText.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="country" className="text-gray-300 mb-1 block">
              {t.form.country.label} *
            </Label>
            <Controller
              name="country"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="bg-black/20 border-[#323232] text-white">
                    <SelectValue placeholder={t.form.country.placeholder} />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1A1D2E] border-[#323232]">
                    {contestConfig.countries.map((country) => (
                      <SelectItem key={country} value={country} className="text-white hover:bg-[#323232]">
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.country && (
              <p className="mt-1 text-sm text-red-400">
                {errors.country.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="twitterHandle" className="text-gray-300 mb-1 block">
                {t.form.twitterHandle.label} *
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">@</span>
                <Input
                  id="twitterHandle"
                  type="text"
                  {...register('twitterHandle')}
                  placeholder={t.form.twitterHandle.placeholder}
                  className="bg-black/20 border-[#323232] text-white placeholder:text-gray-500 pl-8"
                />
              </div>
              {errors.twitterHandle && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.twitterHandle.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="telegramHandle" className="text-gray-300 mb-1 block">
                {t.form.telegramHandle.label} *
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">@</span>
                <Input
                  id="telegramHandle"
                  type="text"
                  {...register('telegramHandle')}
                  placeholder={t.form.telegramHandle.placeholder}
                  className="bg-black/20 border-[#323232] text-white placeholder:text-gray-500 pl-8"
                />
              </div>
              {errors.telegramHandle && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.telegramHandle.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="retweetUrl" className="text-gray-300 mb-1 block">
              {t.form.retweetUrl.label} *
            </Label>
            <Input
              id="retweetUrl"
              type="url"
              {...register('retweetUrl')}
              placeholder={t.form.retweetUrl.placeholder}
              className="bg-black/20 border-[#323232] text-white placeholder:text-gray-500"
            />
            <p className="mt-1 text-sm text-gray-500">
              {t.form.retweetUrl.helper}
            </p>
            {errors.retweetUrl && (
              <p className="mt-1 text-sm text-red-400">
                {errors.retweetUrl.message}
              </p>
            )}
          </div>
<div>
  <Label htmlFor="postVideoLink" className="text-gray-300 mb-1 block">
    {t.form.postVideoLink.label} *
  </Label>
  <Input
    id="postVideoLink"
    type="url"
    {...register('postVideoLink')}
    placeholder={t.form.postVideoLink.placeholder}
    className="bg-black/20 border-[#323232] text-white placeholder:text-gray-500"
  />
  <p className="mt-1 text-sm text-gray-500">
    {t.form.postVideoLink.helper}
  </p>
  {errors.postVideoLink && (
    <p className="mt-1 text-sm text-red-400">
      {errors.postVideoLink.message}
    </p>
  )}
</div>
          <div>
            <Label htmlFor="usdtAddress" className="text-gray-300 mb-1 block">
              {t.form.usdtAddress.label} *
            </Label>
            <Input
              id="usdtAddress"
              type="text"
              {...register('usdtAddress')}
              placeholder={t.form.usdtAddress.placeholder}
              className="bg-black/20 border-[#323232] text-white placeholder:text-gray-500 font-mono"
            />
            <p className="mt-1 text-sm text-gray-500">
              {t.form.usdtAddress.helper}
            </p>
            {errors.usdtAddress && (
              <p className="mt-1 text-sm text-red-400">
                {errors.usdtAddress.message}
              </p>
            )}
          </div>

          <div className="space-y-3">
            <Controller
              name="consentRules"
              control={control}
              render={({ field }) => (
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="consentRules"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="mt-1"
                  />
                  <Label htmlFor="consentRules" className="text-gray-300 text-sm cursor-pointer">
                    {t.form.consentRules.label} *
                  </Label>
                </div>
              )}
            />
            {errors.consentRules && (
              <p className="text-sm text-red-400">
                {errors.consentRules.message}
              </p>
            )}

            <Controller
              name="consentPublish"
              control={control}
              render={({ field }) => (
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="consentPublish"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="mt-1"
                  />
                  <Label htmlFor="consentPublish" className="text-gray-300 text-sm cursor-pointer">
                    {t.form.consentPublish.label} *
                  </Label>
                </div>
              )}
            />
            {errors.consentPublish && (
              <p className="text-sm text-red-400">
                {errors.consentPublish.message}
              </p>
            )}
          </div>

          {submitError && (
            <Alert className="border-red-500/50 bg-red-500/10">
              <AlertTriangle className="h-4 w-4 text-red-400" />
              <AlertDescription className="text-red-400">
                {submitError}
              </AlertDescription>
            </Alert>
          )}

          <div className="flex justify-center">
            <Button
              type="submit"
              disabled={!isValid || isSubmitting}
              className="px-6 py-2 bg-[#FA9B51] hover:bg-[#FA9B51]/90 text-black font-medium"
            >
              {isSubmitting 
                ? t.form.submit.submitting
                : existingSubmission 
                ? t.form.submit.update
                : t.form.submit.new
              }
            </Button>
          </div>
        </form>
      </div>

      <StoryContestSuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
      />
    </>
  );
}