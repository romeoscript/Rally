// lib/email-translations.ts

export type Locale = "en" | "fr";

export const emailTranslations = {
  en: {
    common: {
      rallyPoint: "RallyPoint",
      tagline: "This Time, It's Us",
      supportEmail: "support@rallypointtoken.com",
      copyright: "© {{year}} RallyPoint. All rights reserved.",
      buttonNotWorking: "If the button doesn't work, copy and paste this link:",
      questions: "If you have any questions, please contact our support team at {{supportEmail}}",
      questionsShort: "If you have any questions, please contact our support team.",
    },
    verification: {
      subject: "RallyPoint - Verify your email address",
      title: "Verify your email address",
      greeting: "Welcome to RallyPoint.",
      message: "Thank you for signing up. To complete your registration and secure your account, please verify your email address by clicking the button below.",
      buttonText: "Verify email address",
      expiryBadge: "This verification link expires in 24 hours.",
      whyVerifyTitle: "Why you should verify your email",
      whyVerifyReasons: [
        "Protect your account from unauthorised access",
        "Receive important account and product updates",
        "Enable password recovery",
        "Join our verified community"
      ],
      footerText: "If you did not create a RallyPoint account, please ignore this email.",
      textVersion: {
        greeting: "Welcome to RallyPoint.",
        message: "Thank you for signing up. To complete your registration and secure your account, verify your email by opening the link below:",
        expiry: "This verification link expires in 24 hours.",
        whyVerify: "Why you should verify your email:",
        didNotCreate: "If you did not create a RallyPoint account, please ignore this email."
      }
    },
    passwordReset: {
      subject: "RallyPoint - Reset your Password",
      title: "Reset your password",
      greeting: "Password reset request",
      message: "We received a request to reset the password for the account associated with <strong>{{email}}</strong>. If you made this request, click the button below to create a new password.",
      buttonText: "Reset my password",
      expiryBadge: "This reset link expires in {{expiry}}.",
      securityNoticeTitle: "Security notice",
      securityNoticePoints: [
        "If you did not request this reset, you can ignore this email",
        "Your password will not change until you click the link and create a new one",
        "For security, this link can be used only once",
        "Never share this email or link with anyone"
      ],
      footerText: "This email was sent to {{email}}. If you have questions, contact {{supportEmail}}",
      textVersion: {
        greeting: "Password reset request",
        hello: "Hello,",
        message: "We received a request to reset the password for the account associated with {{email}}.",
        instructions: "To reset your password, open the link below:",
        expiry: "This link will expire in {{expiry}} for your security.",
        securityNotice: "Security notice:",
        securityPoints: [
          "If you did not request this password reset, ignore this email.",
          "Your password will not change until you open the link above and create a new one.",
          "For your security, this link can be used only once.",
          "Never share this email or link with anyone."
        ],
        linkNotWorking: "If the link above doesn't work, copy and paste this URL into your browser:"
      }
    },
    welcome: {
      subject: "Welcome to RallyPoint",
      title: "Welcome to RallyPoint",
      greeting: "Welcome to RallyPoint.",
      message: "Your email <strong>{{email}}</strong> has been verified. You are now part of the RallyPoint community.",
      buttonText: "Go to dashboard",
      whatsNextTitle: "What’s next",
      whatsNextPoints: [
        "Complete your profile",
        "Buy your first RPT",
        "Explore the referral programme",
        "Join community discussions",
        "Stay updated on announcements"
      ],
      footerText: "If you need help getting started, our support team is here for you.",
      textVersion: {
        message: "Your email {{email}} has been verified. You are now part of the RallyPoint community.",
        whatsNext: "What’s next:",
        dashboardUrl: "Visit your dashboard: {{dashboardUrl}}",
        welcome: "If you need help getting started, our support team is here for you."
      }
    }
  },
  fr: {
    common: {
      rallyPoint: "RallyPoint",
      tagline: "Cette fois, c'est nous",
      supportEmail: "support@rallypointtoken.com",
      copyright: "© {{year}} RallyPoint. Tous droits réservés.",
      buttonNotWorking: "Si le bouton ne fonctionne pas, copiez et collez ce lien :",
      questions: "Pour toute question, veuillez contacter notre équipe d’assistance à l’adresse {{supportEmail}}",
      questionsShort: "Pour toute question, veuillez contacter notre équipe d’assistance.",
    },
    verification: {
      subject: " - RallyPoint - Vérifiez votre adresse e-mail",
      title: "Vérifiez votre adresse e-mail",
      greeting: "Bienvenue sur RallyPoint.",
      message: "Merci pour votre inscription. Pour finaliser l’ouverture de votre compte et le sécuriser, veuillez vérifier votre adresse e-mail en cliquant sur le bouton ci-dessous.",
      buttonText: "Vérifier l’adresse e-mail",
      expiryBadge: "Ce lien de vérification expire dans 24 heures.",
      whyVerifyTitle: "Pourquoi vous devez vérifier votre e-mail",
      whyVerifyReasons: [
        "Protégez votre compte contre tout accès non autorisé",
        "Recevez des mises à jour importantes sur votre compte et le produit",
        "Activez la récupération de mot de passe",
        "Rejoignez notre communauté vérifiée"
      ],
      footerText: "Si vous n’avez pas créé de compte RallyPoint, veuillez ignorer cet e-mail.",
      textVersion: {
        greeting: "Bienvenue sur RallyPoint.",
        message: "Merci pour votre inscription. Pour finaliser l’ouverture de votre compte et le sécuriser, vérifiez votre e-mail via le lien ci-dessous :",
        expiry: "Ce lien de vérification expire dans 24 heures.",
        whyVerify: "Pourquoi vous devez vérifier votre e-mail :",
        didNotCreate: "Si vous n’avez pas créé de compte RallyPoint, veuillez ignorer cet e-mail."
      }
    },
    passwordReset: {
      subject: " - RallyPoint - Réinitialisez votre mot de passe",
      title: "Réinitialisez votre mot de passe",
      greeting: "Demande de réinitialisation du mot de passe",
      message: "Nous avons reçu une demande de réinitialisation du mot de passe pour le compte associé à <strong>{{email}}</strong>. Si vous êtes à l’origine de cette demande, cliquez sur le bouton ci-dessous pour créer un nouveau mot de passe.",
      buttonText: "Réinitialiser mon mot de passe",
      expiryBadge: "Ce lien de réinitialisation expire dans {{expiry}}.",
      securityNoticeTitle: "Avis de sécurité",
      securityNoticePoints: [
        "Si vous n’avez pas demandé cette réinitialisation, ignorez cet e-mail",
        "Votre mot de passe ne changera pas tant que vous n’aurez pas cliqué sur le lien et créé un nouveau mot de passe",
        "Pour des raisons de sécurité, ce lien ne peut être utilisé qu’une seule fois",
        "Ne partagez jamais cet e-mail ou ce lien avec qui que ce soit"
      ],
      footerText: "Cet e-mail a été envoyé à {{email}}. Pour toute question, contactez {{supportEmail}}",
      textVersion: {
        greeting: "Demande de réinitialisation du mot de passe",
        hello: "Bonjour,",
        message: "Nous avons reçu une demande de réinitialisation du mot de passe pour le compte associé à {{email}}.",
        instructions: "Pour réinitialiser votre mot de passe, ouvrez le lien ci-dessous :",
        expiry: "Ce lien expirera dans {{expiry}} pour votre sécurité.",
        securityNotice: "Avis de sécurité :",
        securityPoints: [
          "Si vous n’avez pas demandé cette réinitialisation, ignorez cet e-mail.",
          "Votre mot de passe ne changera pas tant que vous n’aurez pas ouvert le lien ci-dessus et créé un nouveau mot de passe.",
          "Pour votre sécurité, ce lien ne peut être utilisé qu’une seule fois.",
          "Ne partagez jamais cet e-mail ou ce lien avec qui que ce soit."
        ],
        linkNotWorking: "Si le lien ci-dessus ne fonctionne pas, copiez et collez cette URL dans votre navigateur :"
      }
    },
    welcome: {
      subject: "Bienvenue sur RallyPoint",
      title: "Bienvenue sur RallyPoint",
      greeting: "Bienvenue sur RallyPoint.",
      message: "Votre adresse e-mail <strong>{{email}}</strong> a été vérifiée. Vous faites désormais partie de la communauté RallyPoint.",
      buttonText: "Aller au tableau de bord",
      whatsNextTitle: "Et maintenant",
      whatsNextPoints: [
        "Complétez votre profil",
        "Achetez vos premiers RPT",
        "Découvrez le programme de parrainage",
        "Rejoignez les discussions de la communauté",
        "Restez informé des annonces"
      ],
      footerText: "Si vous avez besoin d’aide pour démarrer, notre équipe d’assistance est à votre disposition.",
      textVersion: {
        message: "Votre e-mail {{email}} a été vérifié. Vous faites désormais partie de la communauté RallyPoint.",
        whatsNext: "Et maintenant :",
        dashboardUrl: "Accédez à votre tableau de bord : {{dashboardUrl}}",
        welcome: "Si vous avez besoin d’aide pour démarrer, notre équipe d’assistance est à votre disposition."
      }
    }
  }
};

export function getEmailTranslation(locale: Locale) {
  return emailTranslations[locale] || emailTranslations.en;
}
