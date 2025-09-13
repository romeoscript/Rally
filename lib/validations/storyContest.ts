import { z } from 'zod';
import { contestConfig } from '../contestConfig';

const wordCount = (text: string): number => {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length;
};

const normalizeHandle = (handle: string): string => {
  return handle.replace(/^@/, '').trim();
};

export const storyContestSchema = z.object({
  storyTitle: z.string()
    .min(1, 'titleRequired')
    .max(contestConfig.limits.titleMaxLength, 'titleTooLong')
    .transform(s => s.trim()),
    
  storyText: z.string()
    .min(1, 'storyRequired')
    .refine((text) => {
      const words = wordCount(text);
      return words >= contestConfig.limits.storyMinWords;
    }, 'storyTooShort')
    .refine((text) => {
      const words = wordCount(text);
      return words <= contestConfig.limits.storyMaxWords;
    }, 'storyTooLong')
    .transform(s => s.trim()),
    
  country: z.string().min(1, 'countryRequired'),
  
  twitterHandle: z.string()
    .min(1, 'twitterRequired')
    .transform(normalizeHandle)
    .refine((handle) => {
      return handle.length >= contestConfig.limits.handleMinLength && 
             handle.length <= contestConfig.limits.handleMaxLength &&
             /^[a-zA-Z0-9_]+$/.test(handle);
    }, 'twitterInvalid'),
    
  telegramHandle: z.string()
    .min(1, 'telegramRequired')
    .transform(normalizeHandle)
    .refine((handle) => {
      return handle.length >= contestConfig.limits.handleMinLength && 
             handle.length <= contestConfig.limits.handleMaxLength &&
             /^[a-zA-Z0-9_]+$/.test(handle);
    }, 'telegramInvalid'),
    
  retweetUrl: z.string()
    .min(1, 'retweetRequired')
    .url('retweetInvalid'),
    
  // New field for post/video/blog link
  postVideoLink: z.string()
    .min(1, 'postVideoLinkRequired')
    .url('postVideoLinkInvalid'),
    
  usdtAddress: z.string()
    .min(1, 'usdtAddressRequired')
    .refine((address) => {
      // Basic validation for BEP-20 address (starts with 0x and 42 characters)
      return /^0x[a-fA-F0-9]{40}$/.test(address);
    }, 'usdtAddressInvalid'),
    
  consentRules: z.boolean().refine(val => val === true, 'consentRulesRequired'),
  consentPublish: z.boolean().refine(val => val === true, 'consentPublishRequired'),
});

export type StoryContestFormData = z.infer<typeof storyContestSchema>;
export { wordCount };
