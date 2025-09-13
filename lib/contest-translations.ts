export type Language = 'en' | 'fr';

// Centralized date configuration - change dates here only
const contestDates = {
  opens: "2025-09-01",
  deadline: "2025-09-19", 
  finalistsAnnounced: "2025-09-26",
  winnersAnnounced: "2025-09-27"
} as const;

// Helper function to format deadline for FAQ
const getDeadlineText = (lang: Language) => {
  const date = new Date(contestDates.deadline + 'T23:59:00Z');
  if (lang === 'fr') {
    return date.toLocaleDateString('fr-FR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    }) + ' à 23:59 UTC';
  }
  return date.toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric' 
  }) + ' at 11:59 PM UTC';
};

export const contestTranslations = {
  en: {
    meta: {
      title: "Rally's $20 Choice Storytelling Contest",
      description: "Win a share of $500 and 2000 RPT by telling the dumbest thing you ever wasted $20 on.",
      ogImage: "/images/contest/og.png",
      canonical: "https://rallypointtoken.com/storytelling-contest",
      jsonLd: {
        name: "Rally $20 Storytelling Contest",
        startDate: contestDates.opens,
        endDate: contestDates.deadline,
        locationName: "Online",
        organizerName: "Rally"
      }
    },
    hero: {
      badge: "Community Contest",
      title: "The $20 Choice.",
      subtitle1: "What's the dumbest $20 you ever wasted?",
      subtitle2: "What could you have done instead?",
      subtitle3: "Share your story and compete for a prize pool of $500 + 2000 RPT.",
      ctaSignIn: "Sign in to enter",
      ctaDashboard: "Enter in your dashboard",
      ctaRules: "Read rules",
      imageAlt: "Illustration of the $20 storytelling contest",
      statusOpen: "Contest Opens",
      statusTimeLeft: "Days Left",
      ctaLead: "Ready to start? It only takes 5 minutes!",
      ctaPrimary: "Get Started Now",
	socialProof: {
        participants: "Be part of the $20 Choice",
        followTwitter: "Follow @rallybt",
        joinTelegram: "Join our Telegram"
      },
      highlights: {
        cashPrizes: "USDT Prizes",
        wordCount: "100-2000 Words", 
        worldwide: "Authentic storytelling"
      }
    },
    how: {
      title: "How it works",
      subtitle: "Share your $20 choice story in 4 steps and compete for the top prize.",     
      steps: [
        {
          title: "Create your account",
          desc: "Sign up for a Rallypoint account."
        },
        {
          title: "Follow & Join",
          desc: "Follow us on X/Twitter and join our Telegram community. We'll verify finalists manually."
        },
        {
          title: "Retweet the announcement",
          desc: "Retweet our contest post so more people can read powerful stories."
        },
        {
          title: "Submit in your dashboard",
          desc: "Go to your dashboard → Storytelling Contest and send your story."
        }
      ],
      links: {
        twitterUrl: "https://x.com/rallybt",
        telegramUrl: "https://t.me/rallyenglish",
        announcementUrl: "https://x.com/Rallybt/status/1962537649748554155"
      }
    },
    rules: {
      title: "Eligibility & rules",
      bullets: [
        "One entry per person.",
        "Original, true story based on your experience.",
        "Keep it respectful: no hate or harassment.",
        "Text only: 100–2000 words. Videos, memes, or animations are also accepted.",
        "Finalists must have followed @rallybt on X/Twitter, joined our Telegram and retweeted the announcement.",
        "Disposable/throwaway emails are not allowed.",
        "By entering, you grant Rally the right to feature your story with attribution."
      ],
      ageGeo:"Open where lawful, with a focus on African voices; must be 18+ or the local age of majority."
    },
    timeline: {
      title: "Timeline",
      rows: [
        { label: "Opens", dateIso: contestDates.opens },
        { label: "Deadline", dateIso: contestDates.deadline },
        { label: "Finalists announced", dateIso: contestDates.finalistsAnnounced },
        { label: "Winners announced", dateIso: contestDates.winnersAnnounced }
      ]
    },
    prizes: {
      title: "Prizes & judging",
      tiers: [
        { name: "1st Place", value: "250 USDT + 1000 RPT" },
        { name: "2nd Place", value: "150 USDT + 700 RPT" },
        { name: "3rd Place", value: "100 USDT + 300 RPT" }
      ],
      criteriaTitle: "Judging criteria",
      criteria: [
        "Impact: Clear connection to the $20 theme.",
        "Authenticity: True, personal story.",
        "Clarity: Easy to follow and engaging narrative.",
	"Relevance to RPT: Show how $20 on RPT turns a wasted $20 into real value."
      ]
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { 
          q: "How do I enter?", 
          a: "Sign in, then go to your dashboard → Storytelling Contest." 
        },
        { 
          q: "Can I edit my story after submitting?", 
          a: "Yes. You can edit or replace your entry until the deadline." 
        },
        {
          q: "What formats are accepted?",
          a: "You can submit written stories (100-2000 words) or creative formats like videos, memes, or animations."
        },
        {
          q: "Is entry free?",
          a: "Yes. Entry is free. No RPT purchase required."
        },
        { 
          q: "Will you verify my social actions?", 
          a: "Yes. We manually verify follows, retweets, and community joins for all finalists." 
        },
        { 
          q: "What languages are accepted?", 
          a: "We accept submissions in English, French, Swahili, and Amharic." 
        },
        { 
          q: "Who owns my story?", 
          a: "You do. You grant Rally a license to feature it with attribution if you win or are featured." 
        },
        { 
          q: "What if my story is sensitive?", 
          a: "We respect your privacy and will ask for consent before featuring sensitive stories." 
        },
        {
          q: "What's the deadline?",
          a: `Entries close on ${getDeadlineText('en')}.`
        },
        { 
          q: "When will winners be announced?", 
          a: "Winners will be contacted directly and announced publicly on Rally's channels." 
        },
        {
          q: "How are prizes paid out?",
          a: "Prizes are paid in USDT and RPT tokens from community allocation. 1st: 250 USDT + 1000 RPT. 2nd: 150 USDT + 700 RPT. 3rd: 100 USDT + 300 RPT."
        },
        { 
          q: "What happens to my story if I don't win?", 
          a: "All stories remain private unless you win or are selected for special featuring." 
        },
        { 
          q: "Can I withdraw my entry?", 
          a: "Yes, you can withdraw at any time before the deadline." 
        },
        {
          q: "How will my story be judged?",
          a: "On impact, authenticity, and clarity—not follower count or likes."
        }
      ]
    },
    share: {
      title: "Share this contest",
      subtitle: "Help Rally spread the word and spotlight more stories.",
      shareTwitter: "Share on X/Twitter",
      shareTelegram: "Share on Telegram", 
      copyLink: "Copy contest link",
      linkCopied: "Contest link copied!",
      twitterText: "Check out Rally's storytelling contest by @rallybt. Enter to win and get featured. Details: https://rallypointtoken.com/storytelling-contest",
      telegramText: "Enter Rally's storytelling contest. Share your story for a chance to win and be featured. Details: https://rallypointtoken.com/storytelling-contest"
    }
  },

  fr: {
    meta: {
      title: "Concours de récits Rally (The $20 Choice)",
      description: "Gagnez une part de 500 $ et 2 000 RPT en racontant l'expérience la plus regrettable où vous avez gaspillé 20 $.",
      ogImage: "/images/contest/og-fr.png",
      canonical: "https://rallypointtoken.com/storytelling-contest",
      jsonLd: {
        name: "Concours de récits Rally à 20 $",
        startDate: contestDates.opens,
        endDate: contestDates.deadline,
        locationName: "En ligne",
        organizerName: "Rally"
      }
    },
    hero: {
      badge: "Concours communautaire",
      title: "Le choix à 20 $.",
      subtitle1: "What's the dumbest $20 you ever wasted? | Quelle est la pire façon dont vous avez gaspillé 20 $ ?",
      subtitle2: "What could you have done instead? | Qu'auriez-vous pu faire avec cet argent à la place ?",
      subtitle3: "Partagez votre histoire et participez à un concours pour remporter une cagnotte de 500 $ + 2000 RPT.",
      ctaSignIn: "Connectez-vous pour participer",
      ctaDashboard: "Participez depuis votre tableau de bord",
      ctaRules: "Lire le règlement",
      imageAlt: "Illustration du concours de récits à 20 $",
      statusOpen: "Ouverture du concours",
      statusTimeLeft: "Jours restants",
      ctaLead: "Prêt à commencer ? Cela ne prend que 5 minutes !",
      ctaPrimary: "Commencer maintenant",     
      socialProof: {
        participants: "Participez au choix de 20 $.",
        followTwitter: "Suivez @rallybt",
        joinTelegram: "Rejoignez notre Telegram"
      },
      highlights: {
        cashPrizes: "Prix en USDT",
        wordCount: "100-2000 mots",
        worldwide: "Récits authentiques"
      }
    },
    how: {
      title: "Comment ça marche",
      subtitle: "Partagez votre histoire de choix à 20 $ en 4 étapes et participez au concours pour remporter le premier prix.",	
      steps: [
        {
          title: "Créez votre compte",
          desc: "Inscrivez-vous pour obtenir un compte RallyPoint."
        },
        {
          title: "Suivez-nous et rejoignez-nous",
          desc: "Suivez-nous sur X/Twitter et rejoignez notre communauté Telegram. Nous vérifierons les finalistes manuellement."
        },
        {
          title: "Retweetez l'annonce",
          desc: "Retweetez notre publication sur le concours afin que davantage de personnes découvrent des récits captivants."
        },
        {
          title: "Soumettez votre histoire dans votre tableau de bord",
          desc: "Allez dans Tableau de bord → Concours de récits et envoyez votre histoire."
        }
      ],
      links: {
        twitterUrl: "https://x.com/rallybt",
        telegramUrl: "https://t.me/rallyenglish",
        announcementUrl: "https://x.com/Rallybt/status/1962537649748554155"
      }
    },
    rules: {
      title: "Conditions de participation et règlement",
      bullets: [
        "Une seule participation par personne.",
        "Votre histoire doit être originale et véridique, basée sur votre expérience.",
        "Restez respectueux. Aucun propos haineux ni harcèlement.",
        "Participations écrites : 100 à 2 000 mots. Les vidéos, mèmes ou animations sont également acceptés.",
        "Les finalistes doivent suivre @rallybt sur X/Twitter, rejoindre notre Telegram et retweeter l'annonce.",
        "Les adresses e-mail jetables ou à usage unique ne sont pas autorisées.",
        "En participant, vous accordez à Rally le droit de publier votre histoire avec mention de votre nom."
      ],
      ageGeo: "Accessible là où c’est légal, avec une attention particulière aux voix africaines ; réservé aux 18+ ou à l’âge légal de majorité."
    },
    timeline: {
      title: "Calendrier",
      rows: [
        { label: "Ouverture", dateIso: contestDates.opens },
        { label: "Date limite", dateIso: contestDates.deadline },
        { label: "Annonce des finalistes", dateIso: contestDates.finalistsAnnounced },
        { label: "Annonce des gagnants", dateIso: contestDates.winnersAnnounced }
      ]
    },
    prizes: {
      title: "Prix et évaluation",
      tiers: [
        { name: "1ʳᵉ place", value: "250 USDT + 1 000 RPT" },
        { name: "2ᵉ place", value: "150 USDT + 700 RPT" },
        { name: "3ᵉ place", value: "100 USDT + 300 RPT" }
      ],
      criteriaTitle: "Critères d'évaluation",
      criteria: [
        "Impact : Lien clair avec le thème des 20 $.",
        "Authenticité : Histoire véridique et personnelle.",
        "Clarté : Récit facile à suivre et captivant.",
	"Pertinence pour RPT : Veuillez démontrer comment 20 $ investis dans RPT transforment 20 $ gaspillés en valeur réelle."
      ]
    },
    faq: {
      title: "Foire aux questions",
      items: [
        {
          q: "Comment puis-je participer ?",
          a: "Connectez-vous, puis rendez-vous dans votre tableau de bord → Concours de récits."
        },
        {
          q: "Puis-je modifier mon histoire après l'avoir soumise ?",
          a: "Oui. Vous pouvez modifier ou remplacer votre participation jusqu'à la date limite."
        },
        {
          q: "Quels formats sont acceptés ?",
          a: "Vous pouvez soumettre des histoires écrites (100 à 2 000 mots) ou des formats créatifs comme des vidéos, des mèmes ou des animations."
        },
        {
          q: "La participation est-elle gratuite ?",
          a: "Oui. La participation est gratuite. Aucun achat de RPT n'est requis."
        },
        {
          q: "Allez-vous vérifier mes actions sur les réseaux sociaux ?",
          a: "Oui. Nous vérifions manuellement les abonnements, retweets et adhésions à la communauté pour tous les finalistes."
        },
        {
          q: "Quelles langues sont acceptées ?",
          a: "Nous acceptons les soumissions en anglais, français, swahili et amharique."
        },
        {
          q: "À qui appartient mon récit ?",
          a: "À vous. Vous accordez à Rally une licence pour le publier avec mention de votre nom si vous gagnez ou êtes sélectionné."
        },
        {
          q: "Que se passe-t-il si mon histoire est sensible ?",
          a: "Nous respectons votre vie privée et demanderons votre accord avant toute publication d'histoires sensibles."
        },
        {
          q: "Quelle est la date limite ?",
          a: `Les inscriptions se clôturent le ${getDeadlineText('fr')}.`
        },
        {
          q: "Quand les gagnants seront-ils annoncés ?",
          a: "Les gagnants seront contactés directement et annoncés publiquement sur les canaux de Rally."
        },
        {
          q: "Comment les prix sont-ils versés ?",
          a: "Les prix sont versés en USDT et en jetons RPT provenant de l'allocation communautaire. 1er prix : 250 USDT + 1 000 RPT. 2e prix : 150 USDT + 700 RPT. 3e prix : 100 USDT + 300 RPT."
        },
        {
          q: "Que devient mon histoire si je ne gagne pas ?",
          a: "Toutes les histoires restent privées, sauf si vous gagnez ou êtes sélectionné pour une mise en avant spéciale."
        },
        {
          q: "Puis-je retirer ma participation ?",
          a: "Oui. Vous pouvez vous retirer à tout moment avant la date limite."
        },
        {
          q: "Comment mon histoire sera-t-elle évaluée ?",
          a: "Sur l'impact, l'authenticité et la clarté, et non sur le nombre d'abonnés ou de likes."
        }
      ]
    },
    share: {
      title: "Partager ce concours",
      subtitle: "Aidez Rally à faire passer le mot et à mettre en lumière davantage d'histoires.",
      shareTwitter: "Partager sur X / Twitter",
      shareTelegram: "Partager sur Telegram",
      copyLink: "Copier le lien du concours",
      linkCopied: "Lien du concours copié !",
      twitterText: "Découvrez le concours de récits Rally organisé par @rallybt. Participez pour tenter de gagner et d'être mis en avant. Détails : https://rallypointtoken.com/storytelling-contest",
      telegramText: "Participez au concours de récits Rally. Partagez votre histoire pour avoir une chance de gagner et d'être mis en avant. Détails : https://rallypointtoken.com/storytelling-contest"
    }
  }
} as const;

// Helper function to get translations for a specific language
export const getTranslations = (language: Language = 'en') => {
  return contestTranslations[language];
};

// Export contestDates for external use if needed
export { contestDates };

// Type for accessing nested translation keys
export type TranslationKey = keyof typeof contestTranslations.en;
