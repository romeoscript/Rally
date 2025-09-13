export const contestSubmissionTranslations = {
  en: {
    form: {
      title: "Submit Your $20 Story",
      description: "Tell us the dumbest thing you ever wasted $20 on. Make the $20 Choice and win your share of $500 + 2000 RPT.",
      storyTitle: {
        label: "Story Title",
        placeholder: "Give your $20 story a catchy title"
      },
      storyText: {
        label: "Your Story",
        placeholder: "Describe the dumbest $20 you ever spent. Be real, be funny, or be regretful — just keep it authentic.",
        wordCount: "{{count}} words",
        wordCountRange: "{{count}} / {{min}}-{{max}} words"
      },
      country: {
        label: "Country",
        placeholder: "Select your country"
      },
      twitterHandle: {
        label: "Twitter/X Handle (Required)(Do not include @)",
        placeholder: "your_handle (without @)"
      },
      telegramHandle: {
        label: "Telegram Handle (Required)(Do not include @)",
        placeholder: "your_handle (without @)"
      },
      retweetUrl: {
        label: "Retweet URL (Required)",
        placeholder: "https://twitter.com/...",
        helper: "Link to your retweet of our contest announcement (required for entry)"
      },
postVideoLink: {
        label: "Post tweet/Video/Blog Link (Required)",
        placeholder: "https://...",
        helper: "Link to your post, video, or blog about the story (required for entry)"
      },

      usdtAddress: {
        label: "USDT BEP-20 Address (Required)",
        placeholder: "0x...",
        helper: "Your BEP-20 USDT address in case you win (prizes paid in USDT)"
      },
      consentRules: {
        label: "I agree to the contest rules and terms"
      },
      consentPublish: {
        label: "I allow RallyPoint to publish and quote my story and social handles"
      },
      userInfo: {
        email: "Email (from your account): {{email}}"
      },
      submit: {
        new: "Submit Story",
        update: "Update Story",
        submitting: "Submitting..."
      },
      edit: "Edit Submission"
    },
    errors: {
      titleRequired: "Story title is required",
      titleTooLong: "Title must be 100 characters or less",
      storyRequired: "Story text is required",
      storyTooShort: "Story must be at least 100 words",
      storyTooLong: "Story must be 2000 words or less",
      countryRequired: "Please select your country",
      twitterRequired: "Twitter handle is required",
      twitterInvalid: "Twitter handle must be 2-15 characters, alphanumeric and underscores only",
      telegramRequired: "Telegram handle is required",
      telegramInvalid: "Telegram handle must be 2-15 characters, alphanumeric and underscores only",
      retweetRequired: "Retweet URL is required",
      retweetInvalid: "Please enter a valid retweet URL",
      postVideoLinkRequired: "Post/Video/Blog link is required",
      postVideoLinkInvalid: "Please enter a valid URL for your post, video, or blog",            
      usdtAddressRequired: "USDT BEP-20 address is required",
      usdtAddressInvalid: "Please enter a valid BEP-20 address (starts with 0x)",
      consentRulesRequired: "You must agree to the contest rules",
      consentPublishRequired: "You must consent to publication",
      submissionFailed: "Failed to submit story. Please try again.",
      editDeadlinePassed: "The editing deadline has passed. Your submission is now locked.",
      unauthorized: "You must be logged in to submit a story"
    },
    status: {
      draft: "Draft",
      submitted: "Submitted",
      locked: "Locked"
    },
    modal: {
  title: "Story Submitted!",
  subtitle: "Thanks for adding your voice to the Rally community.",
  description: "Your entry is in. While results are being reviewed, you can join our community.",
  donate: {
    title: "Support Rally with a Donation",
    description: "RPT isn’t available yet, but you can still help the project grow. Donate a small amount today to back the build and show your support.",
  },

      social: {
        twitter: "Follow us on X",
        telegram: "Join our Telegram"
      },
      dismiss: "Back to Dashboard"
    },
    dashboardCard: {
      title: "The $20 Choice Contest",
      description: "Share your $20 story and win your share of $500 + 2000 RPT. Contest open until {{deadline}}.",
      descriptionNoDeadline: "Share your $20 story and win your share of $500 + 2000 RPT.",
      enterNow: "Enter Now",
      viewEdit: "View / Edit Submission",
      viewOnly: "View Submission"
    }
  },
  fr: {
    form: {
      title: "Soumettez votre histoire à 20 $",
      description: "Racontez la dépense la plus futile pour laquelle vous avez gaspillé 20 $. Faites le choix des 20 $ et gagnez votre part de 500 $ + 2000 RPT.",
      storyTitle: {
        label: "Titre de l'histoire",
        placeholder: "Donnez un titre accrocheur à votre histoire de 20 $"
      },
      storyText: {
        label: "Votre histoire",
        placeholder: "Décrivez la dépense la plus futile de 20 $ que vous ayez faite. Soyez sincère, drôle ou plein de regrets, mais restez authentique.",
        wordCount: "{{count}} mots",
        wordCountRange: "{{count}} / {{min}}-{{max}} mots"
      },
      country: {
        label: "Pays",
        placeholder: "Sélectionnez votre pays"
      },
      twitterHandle: {
        label: "Identifiant Twitter/X (obligatoire)(Ne pas inclure @)",
        placeholder: "votre_identifiant (sans @)"
      },
      telegramHandle: {
        label: "Identifiant Telegram (obligatoire)(Ne pas inclure @)",
        placeholder: "votre_identifiant (sans @)"
      },
      retweetUrl: {
        label: "URL du retweet (obligatoire)",
        placeholder: "https://twitter.com/...",
        helper: "Lien vers votre retweet de l'annonce du concours (obligatoire pour participer)"
      },
 postVideoLink: {
        label: "Lien Post/Vidéo/Blog (obligatoire)",
        placeholder: "https://...",
        helper: "Lien vers votre post, vidéo ou blog à propos de l'histoire (obligatoire pour participer)"
      },
      usdtAddress: {
        label: "Adresse USDT BEP-20 (obligatoire)",
        placeholder: "0x...",
        helper: "Votre adresse USDT BEP-20 en cas de victoire (prix versés en USDT)"
      },
      consentRules: {
        label: "J'accepte le règlement et les conditions du concours"
      },
      consentPublish: {
        label: "J'autorise RallyPoint à publier et à citer mon histoire et mes identifiants sociaux"
      },
      userInfo: {
        email: "E-mail (de votre compte) : {{email}}"
      },
      submit: {
        new: "Soumettre l'histoire",
        update: "Mettre à jour l'histoire",
        submitting: "Soumission en cours..."
      },
      edit: "Modifier la soumission"
    },
    errors: {
      titleRequired: "Le titre de l'histoire est obligatoire",
      titleTooLong: "Le titre doit comporter 100 caractères maximum",
      storyRequired: "Le texte de l'histoire est obligatoire",
      storyTooShort: "L'histoire doit comporter au moins 100 mots",
      storyTooLong: "L'histoire doit comporter 2000 mots maximum",
      countryRequired: "Veuillez sélectionner votre pays",
      twitterRequired: "L'identifiant Twitter est obligatoire",
      twitterInvalid: "L'identifiant Twitter doit comporter entre 2 et 15 caractères, uniquement lettres, chiffres et underscores",
      telegramRequired: "Un identifiant Telegram est requis",
      telegramInvalid: "L'identifiant Telegram doit comporter entre 2 et 15 caractères, uniquement lettres, chiffres et underscores",
      retweetRequired: "Une URL de retweet est requise",
      retweetInvalid: "Veuillez saisir une URL de retweet valide",
      postVideoLinkRequired: "Un lien Post/Vidéo/Blog est requis",
      postVideoLinkInvalid: "Veuillez saisir une URL valide pour votre post, vidéo ou blog",
      usdtAddressRequired: "L'adresse USDT BEP-20 est obligatoire",
      usdtAddressInvalid: "Veuillez saisir une adresse BEP-20 valide (commençant par 0x)",
      consentRulesRequired: "Vous devez accepter le règlement du concours",
      consentPublishRequired: "Vous devez consentir à la publication",
      submissionFailed: "Échec de la soumission de l'histoire. Veuillez réessayer.",
      editDeadlinePassed: "La date limite de modification est dépassée. Votre soumission est désormais verrouillée.",
      unauthorized: "Vous devez être connecté pour soumettre une histoire"
    },
    status: {
      draft: "Brouillon",
      submitted: "Soumis",
      locked: "Verrouillé"
    },
 modal: {
  title: "Histoire soumise !",
  subtitle: "Merci d’avoir ajouté votre voix à la communauté Rally.",
  description: "Votre histoire a bien été reçue. Pendant que les résultats sont examinés, vous pouvez rejoindre notre communauté.",
  donate: {
    title: "Soutenez Rally avec un don",
    description: "RPT n’est pas encore disponible, mais vous pouvez déjà aider le projet à grandir. Faites un petit don dès aujourd’hui pour soutenir le développement et montrer votre engagement.",
  },

      social: {
        twitter: "Suivez-nous sur X",
        telegram: "Rejoignez notre Telegram"
      },
      dismiss: "Retour au tableau de bord"
    },
    dashboardCard: {
      title: "Le concours du choix à 20 $",
      description: "Partagez votre histoire de 20 $ et gagnez votre part de 500 $ + 2000 RPT. Concours ouvert jusqu'au {{deadline}}.",
      descriptionNoDeadline: "Partagez votre histoire de 20 $ et gagnez votre part de 500 $ + 2000 RPT.",
      enterNow: "Participez maintenant",
      viewEdit: "Voir / Modifier la soumission",
      viewOnly: "Voir la soumission"
    }
  }
};
