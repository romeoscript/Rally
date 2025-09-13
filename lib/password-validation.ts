// lib/password-validation.ts

// Common weak passwords and patterns
const COMMON_PASSWORDS = [
  'password', 'password123', 'password@1', 'password@123', 'password1', 'password12',
  'admin', 'admin123', 'admin@1', 'admin@123',
  '123456', '12345678', '123456789', '1234567890',
  'qwerty', 'qwerty123', 'qwerty@1',
  'letmein', 'letmein123', 'letmein@1',
  'welcome', 'welcome123', 'welcome@1',
  'monkey', 'monkey123', 'monkey@1',
  'dragon', 'dragon123', 'dragon@1',
  'master', 'master123', 'master@1',
  'hello', 'hello123', 'hello@1',
  'login', 'login123', 'login@1',
  'abc123', 'abc123@', 'abc@123',
  'test', 'test123', 'test@1', 'test@123',
  'user', 'user123', 'user@1', 'user@123',
  'guest', 'guest123', 'guest@1',
  'root', 'root123', 'root@1',
  'toor', 'toor123', 'toor@1',
  'pass', 'pass123', 'pass@1', 'pass@123',
  'secret', 'secret123', 'secret@1',
  'private', 'private123', 'private@1',
  'company', 'company123', 'company@1',
  'default', 'default123', 'default@1',
  'changeme', 'changeme123', 'changeme@1',
  'newuser', 'newuser123', 'newuser@1',
  'newpassword', 'newpassword123', 'newpassword@1',
  'temp', 'temp123', 'temp@1',
  'temporary', 'temporary123', 'temporary@1'
];

// Common dictionary words
const DICTIONARY_WORDS = [
  'love', 'hate', 'happy', 'sad', 'good', 'bad', 'best', 'worst',
  'money', 'cash', 'rich', 'poor', 'work', 'job', 'home', 'house',
  'family', 'friend', 'child', 'baby', 'man', 'woman', 'boy', 'girl',
  'car', 'truck', 'bike', 'phone', 'computer', 'laptop', 'tablet',
  'food', 'water', 'coffee', 'tea', 'beer', 'wine', 'cake', 'pizza',
  'dog', 'cat', 'fish', 'bird', 'horse', 'cow', 'pig', 'chicken',
  'red', 'blue', 'green', 'yellow', 'black', 'white', 'brown', 'pink',
  'sun', 'moon', 'star', 'sky', 'earth', 'fire', 'water', 'wind',
  'book', 'movie', 'music', 'song', 'game', 'sport', 'football', 'soccer',
  'school', 'college', 'university', 'teacher', 'student', 'doctor', 'nurse',
  'city', 'town', 'country', 'state', 'street', 'road', 'house', 'building'
];

// Sequential patterns
const SEQUENTIAL_PATTERNS = [
  '123', '234', '345', '456', '567', '678', '789', '890',
  '012', '1234', '2345', '3456', '4567', '5678', '6789', '7890',
  'abc', 'bcd', 'cde', 'def', 'efg', 'fgh', 'ghi', 'hij', 'ijk', 'jkl', 'klm', 'lmn', 'mno', 'nop', 'opq', 'pqr', 'qrs', 'rst', 'stu', 'tuv', 'uvw', 'vwx', 'wxy', 'xyz',
  'ABCD', 'BCDE', 'CDEF', 'DEFG', 'EFGH', 'FGHI', 'GHIJ', 'HIJK', 'IJKL', 'JKLM', 'KLMN', 'LMNO', 'MNOP', 'NOPQ', 'OPQR', 'PQRS', 'QRST', 'RSTU', 'STUV', 'TUVW', 'UVWX', 'VWXY', 'WXYZ',
  'qwer', 'wert', 'erty', 'rtyu', 'tyui', 'yuio', 'uiop',
  'asdf', 'sdfg', 'dfgh', 'fghj', 'ghjk', 'hjkl',
  'zxcv', 'xcvb', 'cvbn', 'vbnm'
];

// Keyboard patterns
const KEYBOARD_PATTERNS = [
  'qwerty', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm',
  'qwerty123', 'asdf123', 'zxcv123',
  'qwerty@1', 'asdf@1', 'zxcv@1',
  '1qaz', '2wsx', '3edc', '4rfv', '5tgb', '6yhn', '7ujm', '8ik', '9ol', '0p',
  'qaz', 'wsx', 'edc', 'rfv', 'tgb', 'yhn', 'ujm', 'ik', 'ol', 'p'
];

export interface PasswordStrengthResult {
  level: 'very-weak' | 'weak' | 'medium' | 'strong' | 'very-strong';
  score: number;
  maxScore: number;
  color: string;
  issues: string[];
  requirements: {
    minLength: boolean;
    hasLowercase: boolean;
    hasUppercase: boolean;
    hasNumber: boolean;
    hasSpecial: boolean;
    noCommonPassword: boolean;
    noDictionaryWord: boolean;
    noSequentialChars: boolean;
    noRepeatedChars: boolean;
    noKeyboardPattern: boolean;
    sufficientEntropy: boolean;
  };
}

export function checkPasswordStrength(password: string): PasswordStrengthResult {
  const issues: string[] = [];
  let score = 0;
  const maxScore = 12;

  // Basic requirements
  const minLength = password.length >= 12; // Increased from 8
  const hasLowercase = /[a-z]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

  // Advanced checks
  const noCommonPassword = !isCommonPassword(password);
  const noDictionaryWord = !containsDictionaryWord(password);
  const noSequentialChars = !hasSequentialChars(password);
  const noRepeatedChars = !hasRepeatedChars(password);
  const noKeyboardPattern = !hasKeyboardPattern(password);
  const sufficientEntropy = calculateEntropy(password) >= 3.5;

  // Score calculation
  if (minLength) score += 1;
  if (hasLowercase) score += 1;
  if (hasUppercase) score += 1;
  if (hasNumber) score += 1;
  if (hasSpecial) score += 1;
  if (noCommonPassword) score += 1;
  if (noDictionaryWord) score += 1;
  if (noSequentialChars) score += 1;
  if (noRepeatedChars) score += 1;
  if (noKeyboardPattern) score += 1;
  if (sufficientEntropy) score += 1;

  // Issue detection
  if (!minLength) issues.push('Password must be at least 12 characters long');
  if (!hasLowercase) issues.push('Password must contain at least one lowercase letter');
  if (!hasUppercase) issues.push('Password must contain at least one uppercase letter');
  if (!hasNumber) issues.push('Password must contain at least one number');
  if (!hasSpecial) issues.push('Password must contain at least one special character');
  if (!noCommonPassword) issues.push('Password is too common and easily guessable');
  if (!noDictionaryWord) issues.push('Password contains common dictionary words');
  if (!noSequentialChars) issues.push('Password contains sequential characters (like 123, abc)');
  if (!noRepeatedChars) issues.push('Password contains repeated characters');
  if (!noKeyboardPattern) issues.push('Password follows keyboard patterns');
  if (!sufficientEntropy) issues.push('Password lacks sufficient randomness');

  // Determine strength level
  let level: PasswordStrengthResult['level'];
  let color: string;

  if (score < 4) {
    level = 'very-weak';
    color = 'text-red-500';
  } else if (score < 7) {
    level = 'weak';
    color = 'text-red-400';
  } else if (score < 9) {
    level = 'medium';
    color = 'text-yellow-500';
  } else if (score < 11) {
    level = 'strong';
    color = 'text-green-500';
  } else {
    level = 'very-strong';
    color = 'text-green-400';
  }

  return {
    level,
    score,
    maxScore,
    color,
    issues,
    requirements: {
      minLength,
      hasLowercase,
      hasUppercase,
      hasNumber,
      hasSpecial,
      noCommonPassword,
      noDictionaryWord,
      noSequentialChars,
      noRepeatedChars,
      noKeyboardPattern,
      sufficientEntropy
    }
  };
}

function isCommonPassword(password: string): boolean {
  const lowerPassword = password.toLowerCase();
  return COMMON_PASSWORDS.some(common => 
    lowerPassword.includes(common.toLowerCase()) || 
    common.toLowerCase().includes(lowerPassword)
  );
}

function containsDictionaryWord(password: string): boolean {
  const lowerPassword = password.toLowerCase();
  return DICTIONARY_WORDS.some(word => 
    lowerPassword.includes(word.toLowerCase()) && word.length >= 4
  );
}

function hasSequentialChars(password: string): boolean {
  const lowerPassword = password.toLowerCase();
  return SEQUENTIAL_PATTERNS.some(pattern => 
    lowerPassword.includes(pattern.toLowerCase())
  );
}

function hasRepeatedChars(password: string): boolean {
  // Check for 3 or more consecutive identical characters
  return /(.)\1{2,}/.test(password);
}

function hasKeyboardPattern(password: string): boolean {
  const lowerPassword = password.toLowerCase();
  return KEYBOARD_PATTERNS.some(pattern => 
    lowerPassword.includes(pattern.toLowerCase())
  );
}

function calculateEntropy(password: string): number {
  const charSet = new Set(password);
  const charsetSize = charSet.size;
  const length = password.length;
  
  if (charsetSize === 0 || length === 0) return 0;
  
  // Calculate entropy: log2(charset_size^length)
  return Math.log2(Math.pow(charsetSize, length));
}

export function isPasswordStrongEnough(password: string): boolean {
  const result = checkPasswordStrength(password);
  
  // First check if ALL basic requirements are met
  const basicRequirementsMet = result.requirements.minLength && 
                               result.requirements.hasLowercase && 
                               result.requirements.hasUppercase && 
                               result.requirements.hasNumber && 
                               result.requirements.hasSpecial;
  
  // Only accept if basic requirements are met AND password is at least medium strength
  return basicRequirementsMet && (result.level === 'medium' || result.level === 'strong' || result.level === 'very-strong');
}

export function getPasswordStrengthMessage(level: PasswordStrengthResult['level']): string {
  switch (level) {
    case 'very-weak':
      return 'Very Weak - Please choose a much stronger password';
    case 'weak':
      return 'Weak - Please choose a stronger password';
    case 'medium':
      return 'Medium - Consider making your password stronger';
    case 'strong':
      return 'Strong - Good password!';
    case 'very-strong':
      return 'Very Strong - Excellent password!';
    default:
      return 'Unknown strength';
  }
}
