// lib/dashboard-translations.ts
// Donate‑only. Single declaration of `dashboardTranslations`.
// Keeps your original content and adds `purchaseModal` (donation modal) under `en/fr` so components that read
// `t.purchaseModal.*` continue to work without any "buy" copy. Duplicate export removed.

export type DashboardLanguage = 'en' | 'fr' | 'ar' | 'am';

export const dashboardTranslations = {
  en: {
    smartContractPopup: {
      title: "We're Building Something Amazing!",
      subtitle: "Smart contract integration in progress",
      greeting: "Hi everyone! 👋",
      statusMessage: "We're still working on integrating our smart contract, so",
      rptNotAvailable: "RPT is not available for purchase",
      atThisMoment: "at this moment.",
      updatePromise: "We'll let you know as soon as possible when we go live! 🚀",
      whileYouWait: "📚 While you wait, we suggest you:",
      suggestions: [
        "Read all our documents",
        "Find out more about our build",
        "Join our storytelling contest!",
        "Refer a friend today"
      ],
      support: {
        title: "💝 Support Our Development",
        subtitle: "Love what we're building? Help fuel our journey!",
        options: [
          { amount: 5, label: "Buy us a coffee", emoji: "☕" },
          { amount: 20, label: "Get us lunch", emoji: "🍲" },
          { amount: 50, label: "Top up our data", emoji: "📱" },
          { amount: 100, label: "Cover our transport", emoji: "🚌" }
        ],
        customAmount: "Custom amount",
        donateButton: "Donate",
        secureNote: "Secure donation processing • Your support helps us deliver faster",
        thankYouMessage: "Thank you for your support! 🙏"
      },
      actions: {
        gotIt: "Got it, thanks!",
        readDocs: "Read Docs",
        acknowledge: "Acknowledge"
      },
      supporters: {
        title: "Rally Champions",
        subtitle: "Thank you to our amazing supporters who fuel our mission!",
        anonymous: "Anonymous Champion",
        totalRaised: "Total Support Raised",
        supporterCount: "Rally Champions"
      }
    },
    navigation: {
      backToLanding: "Back to Landing Page"
    },

    donation: {
      title: "Support Development",
      description: "Help us build something amazing",
      walletAddress: "Wallet Address",
      walletNotConnected: "Wallet not connected",
      asset: "Asset",
      yourBalance: "Your Balance",
      donationAmount: "Donation Amount",
      usdValue: "USD Value",
      livePrices: "Live Prices",
      donateButton: "Donate",
      processing: "Processing donation...",
      disclaimer: "This is a donation to support project development. No tokens will be distributed at this time.",
    },

    smartContractMessage: "RPT not available yet, smart contract under development",
    errors: {
      walletNotConnected: "Please connect your wallet to donate",
      invalidAmount: "Please enter a valid amount",
      transactionFailed: "Transaction failed. Please try again.",
      networkError: "Network error. Please check your connection."
    },

    // Modal strings expected by components that reference `t.purchaseModal.*`
    purchaseModal: {
      title: "Support Development",
      description: "Make a donation to support Rally development.",
      devnetWarning: "You are on devnet. Switch to mainnet for real donations.",
      livePrices: "Live Prices",
      updatesIn: "Updates in",
      updatedAt: "Updated",
      walletAddress: "Wallet Address",
      asset: "Select Payment Asset",
      yourBalance: "Your Balance",
      amountToPurchase: "Enter Amount to Spend",
      amountPlaceholder: "0.00",
      youWillSend: "You will send:",
      pricePer: "Price per",
      disclaimer: "This is a donation to support project development. No tokens will be distributed at this time.",
      processing: "Processing...",
      loadingPrices: "Loading prices...",
      serviceUnavailable: "Service unavailable",
      walletNotConnected: "Wallet not connected",
      userNotAuthenticated: "User not authenticated",
      walletConnectionLost: "Wallet connection lost. Please reconnect your wallet.",
      pricesUnavailable: "Price data unavailable. Please wait for prices to load.",
      mainnetOnly: "Donations are only accepted on mainnet. Please switch networks.",
      priceNotAvailable: "Price not available",
      addressNotConfigured: "Donation address not configured. Please contact support.",
      invalidAddress: "Invalid donation address configuration. Please contact support.",
      invalidAmount: "Invalid amount",
      invalidAmountGeneric: "Enter a valid USD amount first",
      insufficientFunds: "Insufficient funds for transaction including network fees",
      userRejected: "Transaction cancelled by user",
      networkError: "Network error. Please check your connection and try again",
      txTimeout: "Transaction timeout. It may still be processing.",
      solanaTransferFailed: "Solana token transfer failed",
      noSolanaWallet: "No Solana wallet detected. Please install Phantom or a compatible wallet.",
      unknown: "Something went wrong",
      donate: "Donate",
      tryAgain: "Try again",
      retrying: "Retrying...",
      useQuickDonate: "For other cryptocurrencies, use the Quick Donate buttons below.",
      success: "Donation successful. Thank you for your support.",
      successSolanaUsdc: "Donation sent on Solana (USDC).",
      successSolanaUsdt: "Donation sent on Solana (USDT).",
      quickDonateTitle: "Quick Donate (Other Networks)",
      quickDonateMainnetOnly: "Quick donations are only available on mainnet.",
      quickDonateWalletNote: "Install the appropriate wallet extension and ensure you have native tokens for transaction fees.",
      switchToMainnet: "Switch to mainnet"
    }
  },

  fr: {
    smartContractPopup: {
      title: "Nous construisons quelque chose d'incroyable!",
      subtitle: "Intégration du contrat intelligent en cours",
      greeting: "Salut tout le monde! 👋",
      statusMessage: "Nous travaillons encore sur l'intégration de notre contrat intelligent, donc",
      rptNotAvailable: "RPT n'est pas disponible à l'achat",
      atThisMoment: "pour le moment.",
      updatePromise: "Nous vous ferons savoir dès que possible quand nous serons en ligne! 🚀",
      whileYouWait: "📚 En attendant, nous vous suggérons de:",
      suggestions: [
        "Lire tous nos documents",
        "En savoir plus sur notre construction",
        "Rejoignez notre concours de narration!",
        "Parrainez un ami dès aujourd'hui"
      ],
      support: {
        title: "💝 Soutenez Notre Développement",
        subtitle: "Vous aimez ce que nous construisons? Aidez à alimenter notre voyage!",
        options: [
          { amount: 5, label: "Offrez-nous un café", emoji: "☕" },
          { amount: 20, label: "Payez notre déjeuner", emoji: "🍲" },
          { amount: 50, label: "Rechargez nos données", emoji: "📱" },
          { amount: 100, label: "Couvrez notre transport", emoji: "🚌" }
        ],
        customAmount: "Montant personnalisé",
        donateButton: "Faire un don",
        secureNote: "Traitement sécurisé des dons • Votre soutien nous aide à livrer plus rapidement",
        thankYouMessage: "Merci pour votre soutien! 🙏"
      },
      actions: {
        gotIt: "Compris, merci!",
        readDocs: "Lire les docs",
        acknowledge: "Reconnaître"
      },
      supporters: {
        title: "Champions Rally",
        subtitle: "Merci à nos incroyables supporters qui alimentent notre mission!",
        anonymous: "Champion Anonyme",
        totalRaised: "Soutien Total Collecté",
        supporterCount: "Champions Rally"
      }
    },
    navigation: {
      backToLanding: "Retour à la page d'accueil"
    },

    donation: {
      title: "Soutenir le Développement",
      description: "Aidez-nous à construire quelque chose d'incroyable",
      walletAddress: "Adresse du Portefeuille",
      walletNotConnected: "Portefeuille non connecté",
      asset: "Actif",
      yourBalance: "Votre Solde",
      donationAmount: "Montant du Don",
      usdValue: "Valeur USD",
      livePrices: "Prix en Direct",
      donateButton: "Faire un Don",
      processing: "Traitement du don...",
      disclaimer: "Ceci est un don pour soutenir le développement du projet. Aucun token ne sera distribué pour le moment.",
    },

    smartContractMessage: "RPT pas encore disponible, contrat intelligent en développement",
    errors: {
      walletNotConnected: "Veuillez connecter votre portefeuille pour faire un don",
      invalidAmount: "Veuillez entrer un montant valide",
      transactionFailed: "Transaction échouée. Veuillez réessayer.",
      networkError: "Erreur réseau. Veuillez vérifier votre connexion."
    },

    purchaseModal: {
      title: "Soutenir le développement",
      description: "Faites un don pour soutenir le développement de Rally.",
      devnetWarning: "Vous êtes sur devnet. Passez au mainnet pour des dons réels.",
      livePrices: "Prix en direct",
      updatesIn: "Mise à jour dans",
      updatedAt: "Mis à jour",
      walletAddress: "Adresse du portefeuille",
      asset: "Sélectionner l’actif de paiement",
      yourBalance: "Votre solde",
      amountToPurchase: "Montant à dépenser",
      amountPlaceholder: "0,00",
      youWillSend: "Vous enverrez :",
      pricePer: "Prix par",
      disclaimer: "Il s’agit d’un don pour soutenir le développement du projet. Aucun jeton ne sera distribué pour le moment.",
      processing: "Traitement…",
      loadingPrices: "Chargement des prix…",
      serviceUnavailable: "Service indisponible",
      walletNotConnected: "Portefeuille non connecté",
      userNotAuthenticated: "Utilisateur non authentifié",
      walletConnectionLost: "Connexion au portefeuille perdue. Veuillez vous reconnecter.",
      pricesUnavailable: "Prix indisponibles. Veuillez patienter.",
      mainnetOnly: "Les dons ne sont acceptés que sur le mainnet. Merci de changer de réseau.",
      priceNotAvailable: "Prix non disponible",
      addressNotConfigured: "Adresse de don non configurée. Contactez le support.",
      invalidAddress: "Configuration d’adresse invalide. Contactez le support.",
      invalidAmount: "Montant invalide",
      invalidAmountGeneric: "Saisissez d’abord un montant USD valide",
      insufficientFunds: "Fonds insuffisants pour la transaction (frais inclus)",
      userRejected: "Transaction annulée par l’utilisateur",
      networkError: "Erreur réseau. Vérifiez votre connexion et réessayez",
      txTimeout: "Délai de confirmation dépassé. La transaction peut être encore en cours.",
      solanaTransferFailed: "Échec du transfert Solana",
      noSolanaWallet: "Aucun portefeuille Solana détecté. Installez Phantom ou un portefeuille compatible.",
      unknown: "Une erreur s’est produite",
      donate: "Donner",
      tryAgain: "Réessayer",
      retrying: "Nouvelle tentative…",
      useQuickDonate: "Pour d’autres cryptomonnaies, utilisez les boutons Don rapide ci-dessous.",
      success: "Don effectué avec succès. Merci pour votre soutien.",
      successSolanaUsdc: "Don envoyé sur Solana (USDC).",
      successSolanaUsdt: "Don envoyé sur Solana (USDT).",
      quickDonateTitle: "Don rapide (autres réseaux)",
      quickDonateMainnetOnly: "Les dons rapides ne sont disponibles que sur le mainnet.",
      quickDonateWalletNote: "Installez l’extension de portefeuille adaptée et assurez-vous d’avoir des jetons natifs pour les frais.",
      switchToMainnet: "Passer au mainnet"
    }
  },

  ar: {
    smartContractPopup: {
      title: "نحن نبني شيئًا مذهلاً!",
      subtitle: "تكامل العقد الذكي قيد التطوير",
      greeting: "مرحبا جميعا! 👋",
      statusMessage: "ما زلنا نعمل على دمج عقدنا الذكي، لذلك",
      rptNotAvailable: "RPT غير متوفر للشراء",
      atThisMoment: "في هذه اللحظة.",
      updatePromise: "سنخبركم في أقرب وقت ممكن عندما ننطلق! 🚀",
      whileYouWait: "📚 بينما تنتظرون، نقترح عليكم:",
      suggestions: [
        "قراءة جميع وثائقنا",
        "اكتشاف المزيد حول بناءنا",
        "انضموا لمسابقة السرد لدينا!"
      ],
      support: {
        title: "💝 ادعموا تطويرنا",
        subtitle: "تحبون ما نبنيه؟ ساعدوا في تغذية رحلتنا!",
        options: [
          { amount: 5, label: "اشتروا لنا قهوة", emoji: "☕" },
          { amount: 20, label: "ادفعوا غداءنا", emoji: "🍲" },
          { amount: 50, label: "اشحنوا بياناتنا", emoji: "📱" },
          { amount: 100, label: "غطوا مواصلاتنا", emoji: "🚌" }
        ],
        customAmount: "مبلغ مخصص",
        donateButton: "تبرع",
        secureNote: "معالجة آمنة للتبرعات • دعمكم يساعدنا على التسليم بشكل أسرع",
        thankYouMessage: "شكرًا لدعمكم! 🙏"
      },
      actions: {
        gotIt: "فهمت، شكرًا!",
        readDocs: "اقرأ الوثائق",
        acknowledge: "أقر"
      },
      supporters: {
        title: "أبطال رالي",
        subtitle: "شكرًا لمؤيدينا المذهلين الذين يدعمون مهمتنا!",
        anonymous: "بطل مجهول",
        totalRaised: "إجمالي الدعم المجمع",
        supporterCount: "أبطال رالي"
      }
    },
    navigation: {
      backToLanding: "العودة للصفحة الرئيسية"
    },
    errors: {
      walletNotConnected: "يرجى ربط محفظتك للتبرع",
      invalidAmount: "يرجى إدخال مبلغ صحيح",
      transactionFailed: "فشلت المعاملة. يرجى المحاولة مرة أخرى.",
      networkError: "خطأ في الشبكة. يرجى التحقق من اتصالك."
    }
  },

  am: {
    smartContractPopup: {
      title: "አስደናቂ ነገር እንገነባለን!",
      subtitle: "ስማርት ኮንትራክት ተስተካከል በሂደት ላይ",
      greeting: "ሁላችሁም ሰላም! 👋",
      statusMessage: "እኛ ስማርት ኮንትራክታችንን ለማስተካከል እየሰራን ነው፣ ስለዚህ",
      rptNotAvailable: "RPT ለግዢ አይገኝም",
      atThisMoment: "በዚህ ወቅት።",
      updatePromise: "በቻለን ጊዜ ለመጀመር እናሳውቃችኃለን! 🚀",
      whileYouWait: "📚 በምትጠብቅበት ጊዜ የምንመክራችሁ:",
      suggestions: [
        "ሁሉንም ሰነዶቻችንን ያንብቡ",
        "ስለ ግንባታችን የበለጠ ያወቁ",
        "በተረት ተወዳድሪ ፕሮግራማችን ይሳተፉ!"
      ],
      support: {
        title: "💝 ልማታችንን ደግፉ",
        subtitle: "የምንገነባውን ወድዳችሁታል? ጉዟችንን ለማዘራረብ ርዱን!",
        options: [
          { amount: 5, label: "ቡና ግዙልን", emoji: "☕" },
          { amount: 20, label: "ምሳችንን ይክፈሉ", emoji: "🍲" },
          { amount: 50, label: "ዳታችንን ይሙሉ", emoji: "📱" },
          { amount: 100, label: "መጓጓዣችንን ይሸፍኑ", emoji: "🚌" }
        ],
        customAmount: "ብጁ መጠን",
        donateButton: "ተባረክ",
        secureNote: "ደህንነቱ የተጠበቀ ልግስ ሂደት • ድጋፋችሁ በፍጥነት እንድንሰጥ ይረዳናል",
        thankYouMessage: "ለድጋፋችሁ እናመሰግናለን! 🙏"
      },
      actions: {
        gotIt: "ተረድቻለሁ፣ አመሰግናለሁ!",
        readDocs: "ሰነዶችን አንብብ",
        acknowledge: "እቀበላለሁ"
      },
      supporters: {
        title: "የራሊ ሻምፒዮኖች",
        subtitle: "ተልዕኮአችንን የሚደግፋችሁ አስደናቂ ደጋፊዎች እናመሰግናለን!",
        anonymous: "ስም የማያስተዋውቅ ሻምፒዮን",
        totalRaised: "አጠቃላይ ድጋፍ የተሰበሰበ",
        supporterCount: "የራሊ ሻምፒዮኖች"
      }
    },
    navigation: {
      backToLanding: "ወደ ዋና ገጽ ይመለሱ"
    },
    errors: {
      walletNotConnected: "ለመለገስ እባክዎ ዋሌቱን ያገናኙ",
      invalidAmount: "እባክዎ ትክክለኛ መጠን ያስገቡ",
      transactionFailed: "ግብይት ተሳስቷል። እባክዎ እንደገና ይሞክሩ።",
      networkError: "የአውታር ስህተት። እባክዎ ግንኙነትዎን ያረጋግጡ።"
    }
  }
} as const;

export type DashboardTranslations = typeof dashboardTranslations.en;

// Keep your separate donation translations export as-is (used by donation components)
export const donationTranslations = {
  en: {
    modalTitle: "Support Development",
    modalDescription: "Make a donation to support Rally development",
    walletAddress: "Wallet Address",
    walletNotConnected: "Wallet not connected",
    selectPaymentAsset: "Select Payment Asset",
    yourBalance: "Your Balance",
    enterAmount: "Enter Amount to Spend (USD)",
    youWillSend: "You will send:",
    pricePerToken: "Price per {symbol}:",
    livePrices: "Live Prices",
    updatesIn: "Updates in {countdown}s",
    donate: "Donate",
    donateSymbol: "Donate {symbol}",
    processing: "Processing...",
    loadingPrices: "Loading prices...",
    serviceUnavailable: "Service unavailable",
    switchToMainnet: "Switch to mainnet",
    devnetWarning: "You're on devnet. Switch to mainnet for real donations.",
    invalidAmount: "Invalid amount",
    enterValidAmount: "Enter a valid USD amount first",
    priceNotAvailable: "{symbol} price not available",
    donationsMainnetOnly: "Donations are only accepted on mainnet. Please switch networks.",
    insufficientBalance: "Insufficient {symbol} balance. Required: {required} {symbol} + fees, Available: {available} {symbol}",
    donationSuccessful: "Donation successful! Thank you for your support!",
    donationSentNetwork: "Donation sent on {network} ({symbol}).",
    walletNotConnectedError: "Wallet not connected",
    userNotAuthenticated: "User not authenticated",
    walletConnectionLost: "Wallet connection lost. Please reconnect your Solana wallet.",
    priceDataUnavailable: "Price data unavailable. Please wait for prices to load.",
    donationAddressNotConfigured: "Donation address not configured. Please contact support.",
    invalidDonationAddress: "Invalid donation address configuration. Please contact support.",
    donationFailed: "Donation failed: {error}",
    quickDonate: "Quick Donate (Other Networks)",
    quickDonationsMainnetOnly: "Quick donations are only available on mainnet",
    walletExtensionNote: "Install the appropriate wallet extension and ensure you have native tokens for transaction fees",
    noEvmWallet: "No EVM wallet detected. Please install a compatible wallet.",
    ethUsdtTransferFailed: "ETH USDT transfer failed",
    ethUsdcTransferFailed: "ETH USDC transfer failed",
    bscUsdtTransferFailed: "BSC USDT transfer failed",
    tronUsdtTransferFailed: "TRON USDT transfer failed",
    tronLinkNotConnected: "TronLink wallet not connected",
    disclaimer: "This is a donation to support project development. No tokens will be distributed at this time.",
    smartContractMessage: "RPT not available yet, smart contract under development"
  },
  fr: {
    modalTitle: "Soutenir le Développement",
    modalDescription: "Faites un don pour soutenir le développement de Rally",
    walletAddress: "Adresse du Portefeuille",
    walletNotConnected: "Portefeuille non connecté",
    selectPaymentAsset: "Sélectionner l'Actif de Paiement",
    yourBalance: "Votre Solde",
    enterAmount: "Entrez le Montant à Dépenser (USD)",
    youWillSend: "Vous allez envoyer:",
    pricePerToken: "Prix par {symbol}:",
    livePrices: "Prix en Direct",
    updatesIn: "Mise à jour dans {countdown}s",
    donate: "Faire un Don",
    donateSymbol: "Donner {symbol}",
    processing: "Traitement...",
    loadingPrices: "Chargement des prix...",
    serviceUnavailable: "Service indisponible",
    switchToMainnet: "Passer au réseau principal",
    devnetWarning: "Vous êtes sur devnet. Passez au réseau principal pour de vrais dons.",
    invalidAmount: "Montant invalide",
    enterValidAmount: "Entrez d'abord un montant USD valide",
    priceNotAvailable: "Prix {symbol} non disponible",
    donationsMainnetOnly: "Les dons ne sont acceptés que sur le réseau principal. Veuillez changer de réseau.",
    insufficientBalance: "Solde {symbol} insuffisant. Requis: {required} {symbol} + frais, Disponible: {available} {symbol}",
    donationSuccessful: "Don réussi! Merci pour votre soutien!",
    donationSentNetwork: "Don envoyé sur {network} ({symbol}).",
    walletNotConnectedError: "Portefeuille non connecté",
    userNotAuthenticated: "Utilisateur non authentifié",
    walletConnectionLost: "Connexion du portefeuille perdue. Veuillez reconnecter votre portefeuille Solana.",
    priceDataUnavailable: "Données de prix indisponibles. Veuillez attendre le chargement des prix.",
    donationAddressNotConfigured: "Adresse de don non configurée. Veuillez contacter le support.",
    invalidDonationAddress: "Configuration d'adresse de don invalide. Veuillez contacter le support.",
    donationFailed: "Don échoué: {error}",
    quickDonate: "Don Rapide (Autres Réseaux)",
    quickDonationsMainnetOnly: "Les dons rapides ne sont disponibles que sur le réseau principal",
    walletExtensionNote: "Installez l'extension de portefeuille appropriée et assurez-vous d'avoir des tokens natifs pour les frais de transaction",
    noEvmWallet: "Aucun portefeuille EVM détecté. Veuillez installer un portefeuille compatible.",
    ethUsdtTransferFailed: "Échec du transfert ETH USDT",
    ethUsdcTransferFailed: "Échec du transfert ETH USDC",
    bscUsdtTransferFailed: "Échec du transfert BSC USDT",
    tronUsdtTransferFailed: "Échec du transfert TRON USDT",
    tronLinkNotConnected: "Portefeuille TronLink non connecté",
    disclaimer: "Ceci est un don pour soutenir le développement du projet. Aucun token ne sera distribué pour le moment.",
    smartContractMessage: "RPT pas encore disponible, contrat intelligent en développement"
  }
} as const;
