// lib/verification-translations.ts

export type Locale = "en" | "fr";

export const verificationTranslations = {
  en: {
    checkYourEmail: "Check Your Email",
    verificationSent: "We've sent a verification link to",
    accountCreatedSuccess: "Account Created Successfully",
    clickVerificationLink: "Please click the verification link in your email to activate your account.",
    didntReceiveEmail: "Didn't receive the email?",
    verificationTroubleshootingList: [
      "Check your spam/junk folder",
      "Make sure you entered the correct email",
      "Wait a few minutes for the email to arrive"
    ],
    resendVerification: "Resend Verification Email",
    resending: "Sending...",
    verificationResent: "Verification email sent!",
    verificationResentMessage: "Please check your inbox and spam folder.",
    verificationResendFailed: "Failed to resend verification email. Please try again.",
    contactSupport: "Having trouble? Contact our",
    supportTeam: "support team",
    backToSignIn: "Back to Sign In",
    emailRequired: "Email address is required to resend verification",
    verificationLinkExpired: "Verification link expired",
    verificationLinkExpiredMessage: "This verification link has expired. We've sent you a new one!"
  },
  fr: {
    checkYourEmail: "Vérifiez votre email",
    verificationSent: "Nous avons envoyé un lien de vérification à",
    accountCreatedSuccess: "Compte créé avec succès",
    clickVerificationLink: "Veuillez cliquer sur le lien de vérification dans votre email pour activer votre compte.",
    didntReceiveEmail: "Vous n'avez pas reçu l'email ?",
    verificationTroubleshootingList: [
      "Vérifiez votre dossier spam/courrier indésirable",
      "Assurez-vous d'avoir saisi la bonne adresse email",
      "Attendez quelques minutes que l'email arrive"
    ],
    resendVerification: "Renvoyer l'email de vérification",
    resending: "Envoi en cours...",
    verificationResent: "Email de vérification envoyé !",
    verificationResentMessage: "Veuillez vérifier votre boîte de réception et votre dossier spam.",
    verificationResendFailed: "Échec du renvoi de l'email de vérification. Veuillez réessayer.",
    contactSupport: "Besoin d'aide ? Contactez notre",
    supportTeam: "équipe de support",
    backToSignIn: "Retour à la connexion",
    emailRequired: "L'adresse email est requise pour renvoyer la vérification",
    verificationLinkExpired: "Lien de vérification expiré",
    verificationLinkExpiredMessage: "Ce lien de vérification a expiré. Nous vous avons envoyé un nouveau !"
  }
};

export function getVerificationTranslation(locale: Locale) {
  return verificationTranslations[locale] || verificationTranslations.en;
}
