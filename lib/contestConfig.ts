export const contestConfig = {
  editDeadline: process.env.STORY_CONTEST_EDIT_DEADLINE_ISO 
    ? new Date(process.env.STORY_CONTEST_EDIT_DEADLINE_ISO)
    : null,
  
  urls: {
    buyRPT: process.env.NEXT_PUBLIC_RPT_BUY_URL || '/dashboard',
    twitter: process.env.NEXT_PUBLIC_SOCIAL_TWITTER_URL || 'https://twitter.com/rallybt',
    telegram: process.env.NEXT_PUBLIC_SOCIAL_TELEGRAM_URL || 'https://t.me/rallyenglish'
  },
  
  limits: {
    titleMaxLength: 100,
    storyMinWords: 100,
    storyMaxWords: 2000, 
    handleMinLength: 2,
    handleMaxLength: 15
  },
  
  // All African countries sorted alphabetically + Other
  countries: [
    'Angola', 'Benin', 'Botswana', 'Burkina Faso', 'Burundi', 
    'Cabo Verde', 'Cameroon', 'Central African Republic', 'Chad', 'Comoros', 
    'Congo', 'Democratic Republic of Congo', 'Djibouti', 'Equatorial Guinea', 
    'Eritrea', 'Eswatini', 'Ethiopia', 'Gabon', 'Gambia', 'Ghana', 'Guinea', 
    'Guinea-Bissau', 'Ivory Coast', 'Kenya', 'Lesotho', 'Liberia', 'Libya', 
    'Malawi', 'Mali', 'Mauritania', 'Mozambique', 'Namibia', 'Niger', 'Nigeria', 'Rwanda', 'Sao Tome and Principe', 
    'Senegal', 'Seychelles', 'Sierra Leone', 'Somalia', 'South Africa', 'South Sudan', 
    'Sudan', 'Tanzania', 'Togo', 'Tunisia', 'Uganda', 'Zambia', 'Zimbabwe', 'Other'
  ]
} as const;

export type SubmissionStatus = 'draft' | 'submitted' | 'locked';

export const isEditingAllowed = (): boolean => {
  if (!contestConfig.editDeadline) return true;
  return new Date() < contestConfig.editDeadline;
};