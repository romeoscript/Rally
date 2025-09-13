export const defaultLocale = "en"
export const locales = ["en", "fr"] as const
export type Locale = (typeof locales)[number]

export const translations = {
  en: {
    nav: {
      tokenomics: "Tokenomics",
      faqs: "FAQs",
      terms: "Terms of Service",
      signUp: "Sign Up Now",
    },
    hero: {
    badge: "The Token That Powers Rally",
    titleStart: "Buy RPT today.",
    titleHighlight1: "",
    titleMiddle: " Build Rally.",
    titleHighlight2: "",
    subtitle: "Lower fees. Faster remittances. Real access to payments.",
    cta: "Buy Now",
    finalCta: "Buy Your First RPT",
    whitepaper: "View The Whitepaper",
    participateNow: "Buy RPT Now",
    signUp: "Get Started",    
    readWhitepaper: "Read the Whitepaper",
    thisTime: "This Time,",
    itsUs: " It's Us",
    rptDescription: "Lower fees. Faster remittances. Real access to payments.",
    africa: "Your purchase funds Rally",
    rulesLine: "Minimum purchase of $20 | $5,000 cap per wallet | Same rules for everyone",
    referralNote: "Every buyer gets a referral link. Refer friends, earn rewards.",
    lowerFees: "Lower fees. Faster remittances.",
    realAccess: "Real access to payments.",
    yourPurchase: "Your purchase funds Rally",
    getStarted: "Get Started in 4 Simple Steps",
    followSteps: "Follow these steps to buy RPT and join Rally today.",
    followStepsMobile: "Follow these steps to buy RPT and join Rally today.",   

    inMind: "",
    timeEnds: "Ends",
    home: "Home",
    whyRPT: "WhyRPT",
    howItWorks: "How it Works",
    roadMap: "Roadmap",
    newToCrypto: "New to Crypto",
    rallyPointLogo: "RallyPoint Logo",
    rallyPointCoinLogo: "RallyPoint Coin Logo",
    publicTokenSale: "Public Token Sale – Ends when {tokenTarget} RPT are sold OR in {monthsDuration} months",
    mobileTokenSale: "Sale ends when {tokenTarget} RPT are sold OR in {monthsDuration} months",
    whicheverComesFirst: "whichever comes first",
    urgencyLine: "Now: $0.01 → Next: $0.05. Limited supply.",
    steps: [
    { title: "Sign Up", description: "Create your account with Google, or use email and password." },
    { title: "Connect Wallet", description: "Connect your Solana wallet securely." },
    { title: "Fund Wallet", description: "Make sure your wallet has SOL, USDT, or USDC ready." },
    { title: "Buy RPT", description: "Purchase RPT. Minimum $20, maximum $5,000 per wallet." }
      ],
    tokenProgress: "{tokensSold} / {tokenTarget} ({percentage}%)",
    contractLabel: "Contract",
    contractCopy: "Copy",
    auditLabel: "Audit",
    auditPending: "Pending",
    auditInProgress: "In Progress",
    auditComplete: "Complete"
        
    },
    landing: {
      // faqs Section
      "faqs": {
        "morefaq": "More FAQs",
        "rallyPointLogo": "RallyPoint Logo",
        "rallyPoint": "RallyPoint",
        "title": "Frequently Asked Questions",
        "subtitle": "Everything you need to know about RallyPoint (RPT) and the Rally platform",
        "generalQuestions": {
          "title": "General Questions",
          "whatIsRPT": {
            "question": "What is RallyPoint (RPT)?",
            "answer": "RPT is a utility token on the Solana blockchain created to support the development and rollout of Rally, a mobile-first exchange and crowdfunding platform targeting underserved and underbanked users. It begins as a fundraising mechanism and later functions as a utility token for features such as trading discounts, crowdfunding participation, and engagement incentives."
          },
          "whatIsRally": {
            "question": "What is Rally?",
            "answer": "Rally is a digital finance platform designed to provide mobile-first crypto access, low-cost remittances, and user-driven crowdfunding. It prioritises accessibility, especially in regions with limited banking and internet infrastructure."
          },
          "whoCanParticipate": {
            "question": "Who can participate in the RPT token sale?",
            "answer": "Participation in the public token sale is strictly limited to natural persons located outside of restricted jurisdictions, subject to self-certification of eligibility and enforcement through IP-based access controls. No allocations shall be made to institutional participants, and no private rounds or preferential placements are permitted.."
          },
          "isInvestment": {
            "question": "Is RPT an investment?",
            "answer": "No. RPT does not offer dividends, profit-sharing, ownership rights, or guaranteed returns. It is a non-financial utility token with defined platform functions."
          }
        },
        "tokenSaleAndContribution": {
          "title": "Token Sale and Contribution",
          "tokensSold": {
            "question": "How many RPT tokens will be sold?",
            "answer": "300 million RPT (30% of total supply) will be sold in three public phases."
          },
          "tokenPrices": {
            "question": "What are the token prices during each phase?",
            "answer": "Phase 1: {price1}\nPhase 2: {price2}\nPhase 3: {price3}",
            "price1": "$0.01",
            "price2": "$0.05",
            "price3": "$0.13"
          },
          "contributionLimits": {
            "question": "Is there a minimum or maximum contribution per wallet?",
            "answer": "Participation in the public token sale requires a minimum contribution of {minContribution} in a single transaction. To qualify for referral bonuses, both the referrer and the referred wallet must meet this minimum purchase. A maximum contribution limit of {maxContribution} per wallet applies for the entire public sale in order to promote fair access and decentralised ownership.",
            "minContribution": "$20",
            "maxContribution": "$5,000"
          },
          "kycRequired": {
            "question": "Will I need to complete KYC?",
            "answer": "No document-based KYC is required. A verified email address is sufficient to support referral validation and prevent abusive activity."
          },
          "walletOptions": {
  "question": "Which wallets can I use to participate in the RPT sale?",
  "answer": "You must use a wallet that supports the Solana blockchain. Compatible options include Solana-specific wallets such as Phantom and Solflare, as well as multi-chain wallets that provide Solana support, such as Trust Wallet. Wallets without Solana integration are not supported."
          }
          },
          
"afterBuyRPT": {
          "title": "After I Buy RPT",
          "tokenDistribution": {
            "question": "When will I receive my tokens?",
            "answer": "Tokens purchased in the public sale will be distributed within fourteen (14) days after the public sale concludes, which occurs upon the earlier of (i) the full allocation of 300 million RPT being sold or (ii) the passage of nine months from the commencement of Phase 1."
          },
          "tradingTokens": {
  "question": "Can I trade my RPT tokens immediately?",
  "answer": "Yes. Once Phase 3 has concluded and distribution is complete, RPT will be tradable on decentralised exchanges."
},
          "holdingBenefits": {
            "question": "What benefits do I get by holding RPT?",
            "answer": "Depending on the sale phase, holders may receive:\n- Bonus tokens (up to {bonusPercentage})\n- Temporary trading fee waivers ({feeWaiverPeriod})\n- Access to platform testing, events, and referral tools",
            "bonusPercentage": "20%",
            "feeWaiverPeriod": "1 to 6 months"
          }
        },
        "referralAndBonus": {
          "title": "Referral and Bonus Programmes",
          "referralProgramme": {
            "question": "Is there a referral program?",
            "answer": "Yes. By sharing your referral link, you can earn rewards when a referred wallet makes a purchase of at least the minimum required amount in RPT."
                      },
          "referralEarnings": {
            "question": "How much can I earn through referrals?",
            "answer": "Bonus rewards range from {minReward} to {maxReward} RPT depending on the number of verified referrals. The complete tier structure is published in the referral section of the website.",
            "minReward": "250",
            "maxReward": "35,000"
          },
          "holdBonus": {
            "question": "What is the Hold Bonus?",
            "answer": "To qualify for the holding bonus, you must keep the full amount of RPT purchased in each phase unchanged from distribution until platform launch. If this condition is met, you are eligible for a token bonus of {bonusRange}% calculated on the amount bought in that phase. Any transfer or reduction during this period makes that tranche ineligible..",
            "bonusRange": "10–20%"
          }
        },
        "platformUtility": {
          "title": "Platform Utility and Use Cases",
          "rptRequired": {
            "question": "Do I need RPT to use Rally?",
            "answer": "No. RPT is not required for core platform functions, but it provides discounts, early access, and participation rights for optional features."
          },
          "rptUses": {
            "question": "What can I do with RPT on the platform?",
            "answer": "- Get fee discounts on trades\n- Participate in crowdfunding campaign support\n- Access user campaigns and promotional events\n- Join Launchpad and Launchpool programmes"
          }
        },
        "complianceAndLegal": {
          "title": "Compliance and Legal",
          "compliance": {
            "question": "Is RallyPoint compliant with regulations?",
            "answer": "Yes. RPT is structured as a utility token and excludes restricted jurisdictions. It is not offered as a financial product."
          },
          
          "dataSharing": {
            "question": "Will my data be sold?",
            "answer": "No. Phone and email data collected are stored securely and used only for compliance and internal processes. RallyPoint does not sell or share user data with third parties."
          }
        },
        "postLaunchAndRoadmap": {
          "title": "Post-Launch and Roadmap",
            "unsoldTokens": {
            "question": "What happens if not all tokens are sold?",
            "answer": "At the close of the public sale, any unsold tokens will be transferred to a time-locked reserve and cannot be accessed, reallocated, or repurposed, except through a future public sale under equivalent general conditions. Separately, treasury allocations are locked for twelve (12) months following the sale of 300 million RPT. Regardless of the total funds raised, the project will proceed, with priorities adjusted to match the level of capital secured."
          }
        }
      },

            purchaseModal: {
        title: "Purchase RPT",
        description: "Purchase RallyPoint Tokens (RPT) using your connected wallet",
        livePrices: "Live Prices",
        updatesIn: "Price Updates in",
        walletAddress: "Wallet Address",
        asset: "Select Payment Asset",
        yourBalance: "Your Balance",
        amountToPurchase: "Enter Amount to Spend",
        rptYoullReceive: "You'll Receive:",
        usdValue: "USD Value",
        minimumRequired: "Minimum required: ($20)",
        maximumAllowed: "Maximum allowed: ($5000)",
        usPersonConfirmation: "I confirm that I am eligible to participate in this sale and not a resident of any restricted jurisdiction.",
        disclaimer: "Transactions on the Solana network may include a small fee, which is paid to the network, not to Rally.",
	buyButton: "Buy RPT",
        processing: "Processing...",
        error: {
          usPersonRequired: "You must confirm you are not a US person",
          invalidAmount: "Purchase must be between $20 and $5000 worth of RPT",
          walletNotConnected: "Wallet not connected",
          userNotAuthenticated: "User not authenticated",
          minimumRpt: "Minimum {amount} RPT required",
          exceedsLimit: "Purchase exceeds $5000 limit",
          invalidAmountGeneric: "Invalid amount",
          insufficientBalance: "Insufficient balance",
          walletNotConnectedSolana: "Please connect your wallet",
          tokenMintMissing: "Token mint address is not configured",
          ownerKeypairMissing: "Token owner keypair is not configured",
          insufficientSol: "Insufficient SOL balance. Need {required} SOL, have {balance} SOL",
          simulationFailed: "Transaction simulation failed. Please try again.",
          transactionFailed: "Transaction failed: {message}",
          purchaseFailed: "Failed to process purchase",
          fetchPricesFailed: "Failed to fetch live prices",
        },
        success: {
          purchaseSuccessful: "Purchase successful!",
          transactionConfirmed: "Transaction confirmed",
        },
      },

  // Why RPT Section
whyRPT: {
  badge: "Why RPT",
  title: "What RPT Makes Possible",
  subtitle: "Your purchase builds real tools for everyday needs, from remittances to global access.", 
  fundInfrastructure: {
    title: "Tools That Fit Real Life",
    description:
      "RPT builds Rally with mobile money, quick sign-ups, and low-data access designed for real users.",
  },
  unlockBenefits: {
    title: "Cheaper Remittances",
    description:
      "Every RPT purchase today helps create lower-cost, reliable money transfers tomorrow.",
  },
  driveInclusion: {
    title: "Global Access",
    description:
      "RPT fuels virtual cards and payments so you are never locked out of opportunities online.",
  },
  entrepreneurs: {
    title: "Capital That Counts",
    description:
      "RPT powers crowdfunding so ideas turn into businesses, not just dreams.",
  },
},
 // Allocation Section
allocation: {
  badge: "Token Allocation",
  totalSupply: "1,000,000,000",
  tokenSymbol: "RPT",
  category: "RPT Allocation Breakdown",
  categoryDescription: "Fixed supply with transparent allocation",
  disclaimername: "Important Note on Locks:",
disclaimer: "Locked allocations (team, contributors, treasury, liquidity) begin their countdown only after Phase 3 of the public sale has ended, or after 9 months from the start of the sale, whichever comes first.",


  publicSale: "Public Sale",
  publicSaleNote: "Allocated for public distribution across three phases of the token sale, distributed after Phase 3",

  communityGrowth: "Community Growth Rewards",
  communityGrowthNote: "Reserved for programme-based incentives, including referral rewards, holding bonuses, voluntary lockups, and regional outreach initiatives",

  team: "Team",
  teamNote: "Allocated to team members and future operational hires, 12mth lock + 24mth vesting for team and hires",

  earlyContributor: "Early Contributor Reserve",
  earlyContributorNote: "Set aside for advisors and early backers who helped shape Rally’s foundation. 3mth lock + 6mth vesting.",

  liquidityProvision: "Liquidity Provision",
  liquidityProvisionNote: "Designated for decentralised exchange (DEX) market-making post-sale. 6mth lock",

  treasury: "Treasury & Reserves",
  treasuryNote: "Held for ecosystem expansion, future development milestones, and strategic partnerships. 12mth lock",

  locked: "(locked)",
  allocation: "Allocation",
},

referral: {
  badge: "Referral Program",
  title: "Share. Earn. Rally.",
  subtitle: "Turn your network into RPT rewards. Every successful referral brings you closer to premium tier benefits.",
  claimLink: "Claim Your Referral Link",
  rewardTiers: "Reward Tiers",
  tier: "Tier",
  maxTier: "Max Tier",
  beAmongFirst: "Be Among the First.",
  earlyReferrersDescription: "Each supporter who buys RPT through your link adds to your rewards.",
  maxRPT: "35,000 RPT",
  maxRptReward: "Earn rewards for referrals, up to 35K RPT.",
  minimumamount: "$20 Purchase Required",
  minPurchase: "A referral only counts when they buy RPT.",
  referralsForMax: "Referrals for Max Tier",
  networkAsset: "Your network is your biggest asset. Turn connections into rewards today.",
    tiers: [
    { referrals: 10, reward: "250 RPT", tier: "Tier 1" },
    { referrals: 25, reward: "750 RPT", tier: "Tier 2" },
    { referrals: 50, reward: "2,000 RPT", tier: "Tier 3" },
    { referrals: 100, reward: "5,000 RPT", tier: "Tier 4" },
    { referrals: 250, reward: "15,000 RPT", tier: "Tier 5" },
    { referrals: 500, reward: "35,000 RPT", tier: "Max Tier" }
  ]
},
      // Token Sale Phases
    
  "tokenSalePhases": {
    "badge": "Token Sale Progress",
    "title": "Token Sale Phases & Use of Funds",
    "subtitle": "Track our progress through each funding phase",
    "progressBadge": "Token Sale Progress",
    "totalRaised": "Total Raised",
    "totalTarget": "Total Target",
    "overallProgress": "Overall Progress",
    "refresh": "Refresh",
    "refreshData": "Refresh Data",
    "launchTitle": "Token Sale Launch",
    "start": "START",
    "active": "Active",
    "completed": "Completed",
    "upcoming": "Upcoming",
    "none": "None",
    "phase": "Phase",
    
    
    // Dynamic phases ahead labels
    "phasesAhead": {
      "3phases": "3 Phases Ahead",
      "2phases": "2 Phases Ahead", 
      "1phase": "1 Phase Ahead",
      "allComplete": "All Phases Complete",
      "saleComplete": "Sale Complete"
    },
    
    // Current status with phase info
    "currentPhase": "Current: {currentPhase}",
    "launchOverview": "Launch Overview:",
    "foundationPhase": "Early Pioneers Phase",
    "expansionPhase": "Core Adopters Phase", 
    "launchPhase": "Community Builders Phase",
    "useOfFundsHeading": "Use of Funds",
    "progress": "Progress",
    "milestonesTitle": "Sale Phases & Milestones",
    "milestonesHeading": "Milestones:",
    "progressFormat": "{current} / {total}",
    
    "phase1": {
      "name": "Phase 1",
      "title": "Phase 1 - Early Pioneers",
      "price": "$0.01",
      "tokens": "25M RPT",
      "raiseTarget": "$250,000",
      "progress": "{current} / {total}",
      "useOfFunds": [
        "Smart contract audit",
        "Licensing and regulatory filings in priority jurisdictions", 
        "Core legal and compliance setup",
        "Early community awareness and campaign activation"
      ],
      "milestones": [
        "Smart contract audit completed",
        "Legal foundation established", 
        "VASP and PSP applications filed"
      ]
    },
    "phase2": {
      "name": "Phase 2", 
      "title": "Phase 2 - Core Adopters",
      "price": "$0.05",
      "tokens": "75M RPT", 
      "raiseTarget": "$3,750,000",
      "progress": "{current} / {total}",
      "useOfFunds": [
        "Core platform development for exchange and RallyPay",
        "Crowdfunding interface and admin dashboards",
        "Virtual card systems, subject to regulatory approval",
        "Mobile money licensing processes in key jurisdictions"
      ],
      "milestones": [
        "Core exchange and RallyPay development milestones reached",
        "First educational hubs operational with onboarding campaigns"
      ]
    },
    "phase3": {
      "name": "Phase 3",
      "title": "Phase 3 - Community Builders", 
      "price": "$0.15",
      "tokens": "200M RPT",
      "raiseTarget": "$26,000,000",
      "progress": "{current} / {total}",
      "useOfFunds": [
        "Full exchange build‑out and live trading infrastructure",
        "Remittance and virtual card issuance systems", 
        "Large‑scale onboarding and multilingual support",
        "Liquidity reserves and priority market expansion"
      ],
      "milestones": [
        "Platform Launch",
        "Mobile money, virtual card, and remittance integrations",
        "Liquidity reserves established for trading pairs"
      ]
    },
    
    // Finish line content
    "finishLine": {
      "name": "FINISH",
      "title": "Sale Complete", 
      "description": "All phases completed successfully",
      "nextSteps": "Platform development begins",
      "milestones": [
        "Token distribution initiated",
        "Development roadmap activated", 
        "Community rewards distributed"
      ]
    }
  },
   // Exclusive Benefits
exclusiveBenefits: {
  badge: "Benefits",
  title: "Exclusive Benefits by Phase",
  tableHeaders: {
    phase: "Phase",
    holdBonus: "Hold Bonus",
    tradingBenefits: "Trading Benefits",
    crowdfunding: "Crowdfunding",
    access: "Access",
  },
  phases: {
    ph1: {
      name: "Phase 1 - Founding Supporter",
      holdBonus: "20% Token Bonus",
      tradingBenefits: "6-Month Spot Trading Fee Waiver",
      crowdfunding: "Crowdfunding Priority",
      access: "Early Access to Core Features",
    },
    ph2: {
      name: "Phase 2 - Early Access",
      holdBonus: "15% Token Bonus",
      tradingBenefits: "3-Month Spot Trading Fee Waiver",
      crowdfunding: "Crowdfunding Participation",
      access: "Priority Access to Token Campaigns",
    },
    ph3: {
      name: "Phase 3 - Main Public",
      holdBonus: "10% Token Bonus",
      tradingBenefits: "1-Month Spot Trading Fee Waiver",
      crowdfunding: "Early Supporter Label",
      access: "Access to Educational Content",
    },
  },
  disclaimername: "Holding Bonus:",
disclaimer: "You are not required to hold RPT until launch. Only uninterrupted holdings from distribution to launch qualify for the bonus.",

},

   newToCrypto: {
  "badge": "Getting Started",
  "title": "New to Crypto? Start Here",
  "subtitle": "Learn how to buy RallyPoint (RPT) step by step. Simple setup, secure wallet connection, and clear rewards designed for first-time crypto buyers.",
  "step1": {
    "title": "Register",
    "description": "Sign up with Google or email and a strong password. This creates your RallyPoint sale profile where you can track how much RPT you purchased, how many people you referred, and your potential rewards."
  },
  "step2": {
    "title": "Connect Wallet",
    "description": "A wallet is your digital account for crypto. Download Phantom, Solflare, or another Solana wallet from the App Store or Play Store, or as a browser extension. Always double check you are installing the correct one. This is where your RPT will be delivered after the sale."
  },
  "step3": {
    "title": "Purchase RPT",
    "description": "Top up your wallet with SOL, USDT, or USDC. Choose how much you want (minimum $20, maximum $5,000) and complete the transaction. Tokens are reserved during the sale and distributed after Phase 3."
  },
  "step4": {
    "title": "Referral Rewards",
    "description": "You will receive a personal referral link as soon as you register. Share it. If someone you invite buys at least $20, you earn referral rewards."
  },
  "progressLabel": "Progress",
  "stepsLabel": "steps",
  "getStarted": "Get Started",
  "getStartedNow": "You're ready - Get Started Now",
  "completionMessage": "Perfect! You're all set to begin your crypto journey",
  "markComplete": "Click to mark complete",
  "completionTitle": "All Steps Completed!",
  "instructionText": "Click each step below as you complete it to track your progress",
  "completedLabel": "Completed",
     "trustIndicators": {
    "secure": "Secure",
    "simple": "Simple",
    "beginnerFriendly": "Beginner-Friendly"
  },
},
       "team": {
  "badge": "Team",
  "title": "Meet Our Team",

  "member1Name": "Sam Agyin",
  "member1Role": "Founder & CEO",
  "member1LinkedIn": "https://www.linkedin.com/in/sam-agyin/",

  "member2Name": "A.O Timilehin",
  "member2Role": "Chief Technology Officer",
  "member2LinkedIn": "https://www.linkedin.com/in/ao-nathanael-csc/",

  "member3Name": "Joshua Umoh",
  "member3Role": "Head of Marketing & Growth",
  "member3LinkedIn": "https://www.linkedin.com/in/joshuaumoh/",

  "member4Name": "Clever Sunny",
  "member4Role": "Head of Operations", 
  "member4LinkedIn": "https://www.linkedin.com/in/clever-sunny-05485b220/",

  "member5Name": "Stephen Odu",
  "member5Role": "Head of Token Strategy and Research",
  "member5LinkedIn": "https://www.linkedin.com/in/anyaku3/",

  "member6Name": "Shedrack Ekpegbue",
  "member6Role": "Head of Community and Incentives",
  "member6LinkedIn": "https://www.linkedin.com/in/shedrack-ekpegbue/"
      },
      // FAQ Section
      faq: {
        morefaq: "More FAQs",
        badge: "FAQ",
        title: "Frequently Asked Questions",
        questions: [
          {
            question: "What is RallyPoint (RPT)?",
            answer:
              "RPT is a utility token on the Solana blockchain created to support the development and rollout of Rally, a mobile-first exchange and crowdfunding platform targeting underserved and underbanked users.",
          },
          {
            question: "Who can participate in the RPT token sale?",
            answer:
              "Participation is open to individuals and entities in jurisdictions where the sale of utility tokens is permitted by law. Please consult local regulations.",
          },
          {
            question: "Is RPT an investment?",
            answer:
              "RPT is a utility token designed for use within the Rally ecosystem and is not intended as an investment vehicle. Its value is tied to its utility within the platform.",
          },
          {
            question: "When will I receive my tokens?",
            answer:
              "Tokens will be distributed to eligible participants shortly after the conclusion of the token sale, following all necessary verification processes.",
          },
          {
            question: "What benefits do I get by holding RPT?",
            answer:
              "Holding RPT grants access to various features and benefits within the Rally platform, including reduced transaction fees, staking rewards, and participation in governance.",
          },
          {
            question: "Is there a referral programme?",
            answer:
              "Yes there is a referral program. Share your link, and for every purchase of at least 20 USD in RPT, you earn rewards up to 35 000 RPT.",
          },
        ],
      },
      // Footer
      
      "footer": {
      "Badge":"Learn More",      
      "builtFor": "A Token for Real People, Not Just Traders ",
      "underserved": "For the underserved.",
      "underbanked": "The underbanked.", 
      "overlooked": "The overlooked. ",
      "backedBy": "From the diaspora to those with limited internet access, RPT delivers real utility and fair access for all.",
      "participateNow": "Buy RPT Now",
      "readWhitepaper": "Read the Whitepaper",
      "contactUs": "Contact Us",
      "privacyPolicy": "Privacy Policy",
      "terms": "Terms",
      "tokenSaleAgreement": "Token Sale Agreement",
      "riskDisclosure": "Risk Disclosure",
      "cookiePolicy": "Cookie Policy",
      "chooseLanguage": "Choose Language",
      "cancel": "Cancel",
      "companyName": "RallyPoint",
      "companyDescription": "If the old system worked, we wouldn’t be here.",
      "companyDescription2": "Rally is the answer and RPT is your way in.",
      "resources": "Resources",
      "litepaper": "RPT Litepaper",
      "tokenSaleRoadmap": "RallyPoint Token Sale & Roadmap",
      "platformOverview": "Rally Litepaper",
      "aboutRally": "Rally 2025 Overview Deck",
      "useOfFunds": "Use of Funds",
      "faq": "FAQ",
      "legal": "Legal",
      "storytellingContest": "Storytelling Contest",
      "followUs": "Follow Us",
      "copyright": "© {year} RallyPoint. All rights reserved."
    },
  // Cycle Content
cycleContent: {
  rallyPoint: "RallyPoint",
  tickerItems: [
    "RPT ● A Token With a Purpose",
    "RPT ● From Africa to the World. This Time, It’s Us.",
    "RPT ● Fueling Rally, the Mobile-First Exchange",
    "RPT ● {tokensSold} Sold. {tokensLeft} Left."
  ],
  // Fallback tagline (in case component still expects it)
  tagline: "RPT ● A Token With a Purpose"
},
    },
    dashboard: {
      dashboard: "Dashboard",
      welcome: "Welcome back to RallyPoint",
      connectWallet: "Connect Wallet",
      connectedWallet: "Connected Wallet (Primary)",
      disconnectWallet: "Disconnect Wallet",
      yourBalance: "Your Balance",
      referralBonus: "Referral Bonus",
      buy: "Buy",
      invite: "Invite",
      RequestWithdrawal: "Request Withdrawal",
      recentPurchases: "Recent Purchases",
      transactionHistory: "Transaction History",
      connectWalletCta: "Connect your Solana wallet to view your balance, make purchases, and track your transactions.",
      amount: "Amount",
      price: "Price",
      date: "Date",
      type: "Type",
      txHash: "Tx Hash",
      status: "Status",
      purchase: "Purchase",
      referralBonusType: "Referral Bonus",
      walletAssets: "Wallet Assets",
      show: "Show",
      hide: "Hide",
      noAssetsFound: "No assets found",
      noTransactionsFound: "No transactions found",
      noPurchasesFound: "No purchases found",
      connectWalletToView: "Connect wallet to view",
      errorAmountLimit: "Amount exceeds limit (200 SOL or $5000)",
      errorInvalidAmount: "Invalid amount",
      errorInsufficientBalance: "Insufficient balance",
      purchaseSuccess: "Purchase successful!",
      errorPurchaseFailed: "Failed to process purchase",
      leaderboard: "Leaderboard",
      viewLeaderboard: "View Leaderboard",
      requestWithdrawalTitle: "Request Bonus Withdrawal",
      requestWithdrawalDesc: "Enter the amount of RPT to withdraw from your referral bonus.",
      withdrawalAmount: "Withdrawal Amount (RPT)",
      enterAmount: "Enter amount",
      minimumWithdrawal: "Minimum withdrawal: {min} RPT",
      availableBalance: "Available balance",
      submitting: "Submitting...",
      submitWithdrawal: "Submit Withdrawal Request",
      errorNoWallet: "No wallet connected. Please connect a wallet first.",
      errorMinimumWithdrawal: "Amount must be at least {min} RPT",
      errorInsufficientBonusBalance: "Insufficient referral bonus balance",
      withdrawalRequestSuccess: "Withdrawal request submitted successfully!",
      withdrawalRequestFailed: "Failed to submit withdrawal request",
      walletAddress: "Wallet Address",
      noWithdrawalRequests: "No withdrawal requests found",
      withdrawalRequests: "Withdrawal Requests",
    },
    leaderboard: {
      title: "Leaderboard",
      subtitle: "Top contributors to the RallyPoint token sale",
      rank: "Rank",
      userId: "User ID",
      amount: "Amount",
      referrals: "Referrals",
      usersReferred: "users referred",
      emptyTitle: "Leaderboard is empty",
      emptyDescription: "No users have qualified for the leaderboard yet. Be the first to invite friends!",
      inviteFriends: "Invite Friends",
      participants: "participants",
      completeRankings: "Complete Rankings",
    },
    referrals: {
      title: "Referrals",
      subtitle: "Invite friends and earn bonus tokens",
      yourReferralLink: "Your Referral Link",
      copy: "Copy",
      copied: "Copied!",
      shareText: "Share this link with friends to earn of their token purchases as bonus",
      referralStats: "Referral Stats",
      totalReferrals: "Total Referrals",
      totalEarned: "Estimated Total Earned",
      referralHistory: "Referral History",
      name: "Name",
      amount: "Amount",
      date: "Date",
      status: "Status",
      completed: "Completed",
      generateQR: "Generate QR",
      downloadQR: "Download QR",
    },
    settings: {
      title: "Settings",
      subtitle: "Manage your account settings and preferences",
      accountSettings: "Account Settings",
      email: "Email",
      referralUrl: "Referral URL",
      language: "Language",
      connectedWallets: "Connected Wallets",
      wallet: "Wallet",
      address: "Address",
      network: "Network",
      status: "Status",
      actions: "Actions",
      primary: "Primary",
      connected: "Connected",
      setPrimary: "Set Primary",
      disconnect: "Disconnect",
      noWallets: "No wallets connected",
      connectAnotherWallet: "Connect Another Wallet",
    },
    
  "auth": {
    "signIn": "Sign In",
    "signUp": "Sign Up",
    "email": "Email Address",
    "password": "Password",
    "forgotPassword": "Forgot password?",
    "rememberMe": "Remember me",
    "continueWithGoogle": "Continue with Google",
    "dontHaveAccount": "Don't have an account?",
    "alreadyHaveAccount": "Already have an account?",
    "orContinueWith": "Or continue with",
    "fullName": "Full Name",
    "referralCode": "Referral Code (Optional)",
    "createAccount": "Create Account",
    "termsOfService": "Terms of Service",
    "privacyPolicy": "Privacy Policy",
    "welcomeToRallyPoint": "Welcome to RallyPoint",
    "signUpToParticipate": "Sign up to participate in the token sale",
    "language": "Language",
    "welcomeBack": "Welcome Back",
    "signInToAccount": "Enter your credentials to sign in to your account",
    "signingIn": "Signing in...",
    "signedInSuccess": "Signed in successfully!",
    "googleSignInFailed": "Google sign-in failed",
    "tryAgain": "Please try again later.",
    "emailPlaceholder": "Enter your email",
    "passwordPlaceholder": "Enter your password",
    "resetPassword": "Reset Your Password",
    "enterNewPassword": "Enter your new password below. Make sure it's strong and secure.",
    "newPassword": "New Password",
    "confirmNewPassword": "Confirm New Password",
    "newPasswordPlaceholder": "Enter new password",
    "confirmNewPasswordPlaceholder": "Confirm new password",
    "passwordRequirements": "Password must contain:",
    "passwordRequirementList": [
      "At least 12 characters",
      "One uppercase letter",
      "One lowercase letter",
      "One number",
      "One special character",
      "No common passwords",
      "No dictionary words",
      "No sequential characters (123, abc)",
      "No repeated characters",
      "No keyboard patterns",
      "Sufficient randomness"
    ],
    "passwordStrength": "Password Strength",
    "passwordStrengthVeryWeak": "Very Weak",
    "passwordStrengthWeak": "Weak",
    "passwordStrengthMedium": "Medium", 
    "passwordStrengthStrong": "Strong",
    "passwordStrengthVeryStrong": "Very Strong",
    "passwordTooWeak": "Password is too weak. Please make it stronger.",
    "passwordNotStrongEnough": "Password is not strong enough. Please address the issues below before continuing.",
    "pleaseFix": "Please fix the following:",
    "passwordsDoNotMatch": "Passwords do not match",
    "invalidResetLink": "The reset link is invalid or has expired",
    "updatePassword": "Update Password",
    "updatingPassword": "Updating Password...",
    "passwordResetSuccess": "Password Reset Successful!",
    "passwordResetSuccessMessage": "Your password has been successfully updated. You can now sign in with your new password.",
    "signInNow": "Sign In Now",
    "backToSignIn": "Back to Sign In",
    "enterEmailForReset": "Enter your email address and we'll send you a link to reset your password.",
    "sendResetLink": "Send Reset Link",
    "sending": "Sending...",
    "checkYourEmail": "Check Your Email",
    "resetLinkSent": "Reset link sent!",
    "resetLinkSentMessage": "If an account exists with this email, you will receive a password reset link.",
    "didntReceiveEmail": "Didn't receive the email?",
    "emailTroubleshootingList": [
      "Check your spam/junk folder",
      "Make sure you entered the correct email",
      "Wait a few minutes for the email to arrive"
    ],
    "tryDifferentEmail": "Try Different Email",
    "error": "Error",
    "success": "Success",
    "jurisdiction": {
      "title": "Jurisdictional Restrictions",
      "description": "Please confirm your jurisdiction status to proceed with registration.",
      "confirmation": "I certify that I am not a resident of, or located in, any jurisdiction where participation in this token sale is restricted.",
      "cancel": "Cancel",
      "proceed": "OK, Proceed",
      "processing": "Processing..."
    },
    "connecting": "Connecting...",
    "creatingAccount": "Creating Account...",
    "turnstileChallengeFailed": "Human verification didn't work. Please try again.",
    "turnstileExpired": "Your human verification session has timed out. Please try again.",
    "browserFingerprintError": "Browser fingerprint not available. Please try again.",
    "invalidTurnstile": "Please verify you are human by completing the security check.",
    "validationError": "Validation error occurred. Please try again.",
    "unexpectedError": "Unexpected error occurred during sign up.",
    "referralFailed": "Referral failed: {error}",
    "turnstileBrowserCompatibility": "Browser compatibility issue detected. Please try refreshing the page or using a different browser.",
    "turnstileJavaScriptDisabled": "JavaScript is disabled. Please enable JavaScript to continue.",
    "turnstileNetworkError": "Network error. Please check your internet connection.",
    "resendVerificationEmail": "Resend Verification Email",
    "resendingVerification": "Sending...",
    "verificationEmailSent": "Verification email sent!",
    "verificationEmailSentMessage": "Please check your inbox and spam folder.",
    "verificationEmailFailed": "Failed to send verification email. Please try again.",
    "emailVerificationRequired": "Email verification required",
    "emailVerificationRequiredMessage": "Please verify your email address to continue. Check your inbox for a verification link.",
    "resendVerificationFromSignIn": "Didn't receive the verification email?",
    "verificationLinkExpired": "Verification link expired",
    "verificationLinkExpiredMessage": "This verification link has expired. We've sent you a new one!",
    "verificationLinkInvalid": "Invalid verification link",
    "verificationLinkInvalidMessage": "This verification link is invalid or has already been used.",
    "turnstileAdBlocker": "Ad blocker detected. Please disable ad blockers for this site.",
    "turnstileTimeout": "Security verification timed out. Please try again.",
    "turnstileSecurityVerificationFailed": "Security verification failed. Please try again.",
    "referralCodePlaceholder": "Enter referral code",
    "fullNamePlaceholder": "Enter your full name",
    "bySigningUp": "By signing up, you agree to our",
    "bySigningUpwithGoogle": "By continuing with Google, you agree to our",
    "and": "and",
    "tokenSaleAgreement": "Token Sale Agreement",
    "noAccountFound": "No account found with this email address.",
    "noAccountFoundDescription": "Would you like to create an account instead?",
    "signUpButton": "Sign Up",
    "invalidPassword": "Invalid password. Please try again."
  }
,
    onboarding: {
      welcome: "Welcome to RallyPoint",
      connectWallet: "Connect Existing Wallet",
      connectWalletDesc: "Link your existing Solana wallet to manage your assets.",
      connectWalletPrompt: "Select your wallet provider to connect.",
      connectWalletDetails:
        "Connect your existing Solana wallet to securely manage your RallyPoint tokens. This allows you to view your token balances, participate in token sales, and track your transactions. Supported wallets include Phantom, Solflare, Backpack, and others. Ensure your wallet is installed and ready to connect.",
      createWallet: "Create New Wallet",
      createWalletDesc: "Generate a new Solana wallet to start managing your assets.",
      createWalletPrompt: "Follow these steps to create a new wallet:",
      createWalletStep1: "Generate a new keypair for your wallet",
      createWalletStep2: "Securely store your private key or seed phrase",
      createWalletStep3: "Confirm wallet creation to activate it",
      createWalletDetails:
        "Create a new Solana wallet to start fresh with RallyPoint. This process will generate a new keypair, which you'll need to store securely. Use this wallet to manage your tokens, make purchases, and engage with our decentralized platform. Follow the steps carefully to ensure your wallet is set up correctly.",
      back: "Back",
      selectStageDesc:
        "To begin your journey with RallyPoint, you need to set up a Solana wallet. Choose between connecting an existing wallet or creating a new one. A wallet is essential for managing your tokens, participating in our token sale, and earning rewards through our referral program. Let's get started!",
      connectStageDesc:
        "You're about to connect your Solana wallet to RallyPoint. This step enables you to access your dashboard, view your token balances, make purchases, and track your transactions securely. Select your wallet provider and follow the prompts to establish a secure connection.",
      createStageDesc:
        "You're ready to create a new Solana wallet for RallyPoint. This wallet will allow you to securely store and manage your tokens. Follow the guided steps to generate your wallet, store your private key safely, and confirm its creation. Let's set up your wallet now!",
    },
       "terms": {
      "rallyPointLogo": "RallyPoint Logo",
      "rallyPoint": "RallyPoint",
      "navigation": {
        "terms": "Terms & Conditions",
        "privacy": "Privacy Policy",
        "cookies": "Cookie Policy",
        "disclaimer": "Disclaimer Notice",
        "tokenSale": "Token Sale Agreement",
        "mobileMenuHeading": "Legal Documents"
      },
      "common": {
        "effectiveDate": "22 July 2025",
        "lastUpdated": "Last updated: {effectiveDate}",
        "restrictedJurisdictions": "the United States, Canada, China, Iran, North Korea, and Syria"
      },
      "termsSection": {
        "title": "Terms & Conditions",
        "subheading": "Terms and Conditions of Use",
        "content": {
          "introduction": "These Terms and Conditions of Use (\"Terms\") constitute a binding legal agreement between you (the \"User\") and Rally Technologies LLC (\"Rally,\" \"we,\" \"us,\" or \"our\"), a limited liability company organised under the laws of the State of New Mexico, United States of America. These Terms govern your access to and use of the website located at https://rallypointtoken.com (the \"Site\"), including all subdomains, associated services, and any content, tools, or materials made available therein in connection with the RallyPoint token (\"RPT\").",
          "acceptance": "By accessing or using the Site, you affirm that you have read, understood, and agree to be legally bound by these Terms in their entirety. If you do not accept any part of these Terms, you must not access or use the Site or any of its associated materials or services.",
          "rallyPointClarification": "RallyPoint (RPT) is a utility token offered and administered by Rally Technologies LLC. The token sale, website content, and all associated services are operated solely by Rally Technologies LLC. For the avoidance of doubt, RallyPoint is not a separate legal entity and is not independently incorporated or registered.",
          "eligibilityTitle": "1. Eligibility and Jurisdictional Restrictions",
          "eligibilityIntro": "Use of the Site is strictly limited to individuals who meet all of the following criteria:",
          "eligibilityCriteria": [
            "they are at least eighteen (18) years of age or have reached the age of majority in their jurisdiction of residence, whichever is greater;",
            "they possess the full legal capacity and authority to enter into binding legal agreements;",
            "they are not subject to any restriction or prohibition under applicable law that would preclude them from accessing the Site, acquiring digital assets, or engaging in blockchain-based transactions."
          ],
          "ageRestriction": "The Site is not directed to or intended for use by individuals under the age of thirteen (13), and Rally does not knowingly collect data from such individuals.",
          "jurisdictionRestriction": "Participation in the RallyPoint token sale is expressly prohibited in the following jurisdictions: {restrictedJurisdictions}. Due to recent regulatory changes, individuals accessing the Site from Nigeria will also be restricted from participating through geo-blocking and other access controls. This measure is implemented solely to comply with local securities laws and does not reflect a strategic exclusion of Nigerian users.",
          "circumvention": "Users located in or accessing the Site from these jurisdictions are not permitted to participate directly or indirectly. Circumvention of these restrictions, including through the use of VPNs or proxy services, constitutes a material breach of these Terms.",
          "complianceResponsibility": "You represent and warrant that your use of the Site is in full compliance with all applicable laws, regulations, and rules, including any requirements pertaining to the acquisition, custody, transfer, or disposal of cryptographic assets. You assume all responsibility for ensuring such compliance and agree to indemnify and hold harmless Rally from any liability, claim, or expense arising from your non-compliance.",
          "prohibitedConductTitle": "2. Prohibited Conduct",
          "prohibitedConductIntro": "You agree not to engage in any activity that may:",
          "prohibitedConductItems": [
            "Interfere with or disrupt the Site or any servers or networks connected to the Site;",
            "Attempt to gain unauthorised access to any portion of the Site or its underlying systems;",
            "Circumvent, disable, or otherwise interfere with security-related features;",
            "Use the Site in any manner that may damage, disable, or overburden Rally's infrastructure;",
            "Use spiders, robots, or other automated data extraction methods;",
            "Upload or transmit viruses, malware, or harmful code;",
            "Use the Site for any illegal, abusive, harassing, defamatory, or fraudulent purpose;",
            "Impersonate any individual or misrepresent your affiliation with any person or entity."
          ],
          "violationConsequences": "Violation of these rules may result in immediate termination of access and legal liability."
        }
      },
      "privacySection": {
        "title": "Privacy Policy",
        "subheading": "Privacy Policy",
        "content": {
          "introduction": "This Privacy Policy explains how Rally Technologies LLC (\"Rally\", \"we\", \"us\", or \"our\"), a limited-liability company organised under the laws of the State of New Mexico, United States of America, collects, uses, stores, and protects personal data in connection with the RallyPoint public token sale and related activities. RallyPoint refers exclusively to the token-sale mechanism and its associated smart contracts. It is not a separate legal entity and does not process data in its own right.",
          "definitionsTitle": "1. Definitions",
          "personalDataDefinition": "\"Personal data\" means any information that identifies, relates to, or could reasonably identify an individual.",
          "processingDefinition": "\"Processing\" refers to any operation performed on personal data, whether automated or not, including collection, storage, use, disclosure, or deletion.",
          "scopeTitle": "2. Scope and Eligibility",
          "scopeContent": "This Policy applies to all visitors and purchasers who interact with RallyPoint materials or submit personal data to Rally. RallyPoint is not directed at, and we do not knowingly collect data from, persons under eighteen (18) years of age.",
          "dataControllerTitle": "3. Data Controller",
          "dataControllerContent": "Rally Technologies LLC acts as the sole data controller for all information collected in relation to the RallyPoint token sale, including onboarding, referral validation, and sale communications.",
          "personalDataTitle": "4. Personal Data We Collect",
          "personalDataIntro": "We collect the minimum information needed to administer the sale:",
          "personalDataItems": [
            "Email address",
            "Mobile phone number"
          ],
          "noAdditionalData": "We do not request government-issued identification, source-of-funds information, or financial account details."
        }
      },
      "cookiesSection": {
        "title": "Cookie Policy",
        "subheading": "Cookie Policy",
        "content": {
          "introduction": "This Cookie Policy explains how Rally Technologies LLC (\"Rally,\" \"we,\" \"us,\" or \"our\") uses cookies and similar technologies when you visit websites associated with the RallyPoint public token sale. This includes the primary domain and any associated subdomains or referral pages linked to the token sale.",
          "privacyCommitment": "We are committed to protecting your privacy and providing transparency about how we collect and use data.",
          "cookiesDefinitionTitle": "1. What Are Cookies?",
          "cookiesDefinition": "Cookies are small text files stored on your device when you visit a website. They support essential site functions, remember user preferences, and collect analytics data. Some cookies are placed by Rally (first-party cookies), while others originate from third-party services we use (third-party cookies).",
          "cookieTypesTitle": "2. Types of Cookies We Use",
          "cookieTable": {
            "headers": {
              "category": "Category",
              "purpose": "Purpose",
              "lifespan": "Typical Lifespan",
              "example": "Example Cookie"
            },
            "rows": [
              {
                "category": "Strictly Necessary",
                "purpose": "Enable site security, session management, and referral tracking.",
                "lifespan": "Session or up to 30 days",
                "example": "__secure_session"
              },
              {
                "category": "Performance & Analytics",
                "purpose": "Measure site usage and support performance improvements.",
                "lifespan": "1 day to 14 months",
                "example": "_ga, _gid"
              },
              {
                "category": "Functionality",
                "purpose": "Store user preferences such as language or referral codes.",
                "lifespan": "Up to 6 months",
                "example": "site_lang"
              }
            ]
          },
          "tableUpdateNote": "This table may be updated as new cookies are introduced.",
          "fingerprintingTitle": "3. Device Fingerprinting",
          "fingerprintingIntro": "We may use browser fingerprinting technologies (such as FingerprintJS) to generate pseudonymous identifiers for fraud prevention purposes. These identifiers help:",
          "fingerprintingItems": [
            "Detect duplicate or automated wallet registrations",
            "Prevent manipulation of referral or rewards programmes",
            "Mitigate abuse during the token sale"
          ],
          "fingerprintingStorage": "Identifiers are stored for up to 30 days or longer if required for a security investigation. They are not used for behavioural profiling or targeted advertising.",
          "consentTitle": "4. Consent and Control",
          "consentIntro": "Where legally required, a cookie consent banner will appear on your first visit. You may:",
          "consentItems": [
            "Accept all non-essential cookies",
            "Reject all non-essential cookies",
            "Customise your preferences"
          ],
          "consentSettings": "You can return to your Cookie Settings via the footer at any time. Your browser may also allow you to manage or block cookies directly. Please note that disabling cookies may impair some site functionality.",
          "googleAnalyticsOptOut": "To opt out of Google Analytics specifically, visit: <br /><a href=\"https://tools.google.com/dlpage/gaoptout\" class=\"text-[#FA9B51] hover:underline\">https://tools.google.com/dlpage/gaoptout</a>"
        }
      },
      "disclaimerSection": {
        "title": "Disclaimer Notice",
        "subheading": "Disclaimer Notice",
        "content": {
          "introduction": "This website provides access to information related to the RallyPoint public token sale conducted by Rally Technologies LLC (\"Rally\"). The content presented herein is for informational purposes only.",
          "utilityTokenTitle": "RPT is a utility token. It is not an investment.",
          "utilityTokenContent": "RallyPoint Token (RPT) is not structured or offered as a financial instrument. It does not grant ownership, profit-sharing, dividends, or any form of passive income. Participation in the token sale does not constitute an investment.",
          "noFinancialAdviceTitle": "This site does not offer financial advice.",
          "noFinancialAdviceContent": "Nothing on this website or in any associated documents should be interpreted as financial, legal, or tax advice. Participants are advised to consult independent professionals before engaging in any token-related activity.",
          "restrictedJurisdictionsTitle": "Participation is restricted in certain jurisdictions.",
          "restrictedJurisdictionsContent": "Access to the token sale is limited to individuals located in jurisdictions where such participation is lawful. RallyPoint expressly prohibits participation by residents of {restrictedJurisdictions}.",
          "noSolicitationTitle": "Nothing on this site constitutes a solicitation or offer in any restricted jurisdiction.",
          "noSolicitationContent": "No part of this website constitutes an offer, solicitation, or promotion of any kind to individuals located in jurisdictions where such activities are restricted or prohibited by law.",
          "readDocuments": "Participants must read the full Token Sale Agreement, Privacy Policy, and Risk Disclosure Statement before contributing. All participation is voluntary and subject to self-certification and technical access controls.",
          "asIsContent": "The information on this site is provided \"as is\" and may be updated, corrected, or withdrawn at any time without prior notice.",
          "noWarranties": "Rally makes no representations or warranties of any kind, express or implied, regarding the accuracy, reliability, or availability of the content.",
          "noLiability": "To the fullest extent permitted by law, Rally shall not be liable for any indirect, incidental, or consequential loss arising from use of this site or participation in the token sale.",
          "forwardLooking": "Any forward-looking statements on this site are subject to change and actual results may differ materially.",
          "nonRefundable": "All token purchases are final and non-refundable.",
          "thirdPartyLinks": "Links to third-party sites are provided for convenience only and do not constitute endorsement. Rally accepts no responsibility for external content."
        }
      },
      "tokenSaleSection": {
        "title": "Token Sale Agreement",
        "subheading": "Token Sale Agreement",
        "content": {
          "introduction": "This Token Sale Agreement (\"Agreement\") is entered into between Rally Technologies LLC (\"Rally,\" \"we,\" \"us,\" or \"our\"), a limited-liability company organised under the laws of the State of New Mexico, United States of America, and the purchaser (\"Purchaser\" or \"you\") participating in the RallyPoint public token sale (\"Token Sale\"). By participating in the Token Sale, you acknowledge, understand, and agree to be legally bound by this Agreement and all documents expressly incorporated by reference.",
          "rolesClarification": "\"RallyPoint\" refers to the token-based fundraising initiative and its associated smart contracts; \"Rally\" refers to the financial platform under development on which the RallyPoint Token (RPT) will operate as a utility token. RallyPoint is not a separate legal entity.",
          "tokenDescriptionTitle": "1. Token Description",
          "tokenDescriptionContent": "RallyPoint Token (\"RPT\") is a utility token issued on the Solana blockchain. RPT grants holders access to non-essential functionalities within the Rally platform, including fee discounts, participation in crowdfunding-visibility features, and eligibility in user-engagement programmes. RPT does not confer any equity interest, ownership rights, or claims to profits, dividends, revenue sharing, or governance.",
          "utilityFramework": "All uses of RPT are structured in accordance with recognised utility-token frameworks and do not constitute a financial product.",
          "deliveryTimeline": "Purchased RPT will be delivered {deliveryPeriod}. No interim distributions occur during the sale period. All vesting, lock-up, and bonus conditions are enforced by immutable smart contracts, as detailed in the whitepaper.",
          "deliveryPeriod": "within fourteen (14) calendar days following the conclusion of Phase 3 of the public sale or the expiration of the nine-month sale period, whichever occurs first"
        }
      }
    },
  },
 
  fr: {
  nav: {
    tokenomics: "Tokenomics",
    faqs: "FAQ",
    terms: "Conditions d'utilisation",
    signUp: "S'inscrire maintenant",
  },
  hero: {
    badge: "Le jeton qui alimente Rally",
    titleStart: "Achetez des RPT dès aujourd'hui.",
    titleHighlight1: "",
    titleMiddle: " Développez Rally.",
    titleHighlight2: "",
    subtitle: "Frais réduits. Transferts plus rapides. Accès réel aux paiements.",
    cta: "Acheter maintenant",
    finalCta: "Achète ton premier RPT",
    whitepaper: "Consultez le livre blanc",
    participateNow: "Acheter RPT maintenant",
    signUp: "Commencer",    
    readWhitepaper: "Lisez le livre blanc",
    thisTime: "Cette Fois,",
    itsUs: " C'est Nous",
    rptDescription: "Frais réduits. Transferts plus rapides. Accès réel aux paiements.",
    africa: "Votre achat finance Rally",
    rulesLine: "Achat minimum de 20 $ | Plafond de 5 000 $ par portefeuille | Les mêmes règles s'appliquent à tous",
    referralNote: "Chaque acheteur reçoit un lien de parrainage. Parrainez vos amis, gagnez des récompenses.",
    lowerFees: "Frais réduits. Transferts plus rapides.",
    realAccess: "Accès réel aux paiements.",
    yourPurchase: "Votre achat finance Rally.",
    getStarted: "Commencez en 4 étapes simples.",
    followSteps: "Suivez ces étapes pour acheter du RPT et rejoindre Rally dès aujourd'hui.",
    followStepsMobile: "Suivez ces étapes pour acheter du RPT et rejoindre Rally dès aujourd'hui.",

    inMind: "",
    timeEnds: "Fin",
    home: "Accueil",
    whyRPT: "Pourquoi RPT",
    howItWorks: "Comment ça marche",
    roadMap: "Feuille de route",
    newToCrypto: "Nouveau dans le monde des cryptomonnaies",
    rallyPointLogo: "Logo RallyPoint",
    rallyPointCoinLogo: "Logo RallyPoint Coin",
    publicTokenSale: "Vente publique de jetons – Se termine lorsque {tokenTarget} RPT sont vendus OU dans {monthsDuration} mois",
    mobileTokenSale: "La vente se termine lorsque {tokenTarget} RPT sont vendus OU dans {monthsDuration} mois",
    whicheverComesFirst: "selon la première éventualité",
    urgencyLine: "Maintenant : 0,01 $ → Ensuite : 0,05 $. Offre limitée.",
    steps: [
      { title: "S'inscrire", description: "Créez votre compte avec Google ou utilisez votre adresse e-mail et votre mot de passe." },
      { title: "Connecter le portefeuille", description: "Connectez votre portefeuille Solana en toute sécurité." },
      { title: "Approvisionner le portefeuille", description: "Assurez-vous que votre portefeuille contient des SOL, USDT ou USDC." },
      { title: "Achetez des RPT", description: "Achetez des RPT. Minimum 20 $, maximum 5 000 $ par portefeuille." }
    ],
    tokenProgress: "{tokensSold} / {tokenTarget} ({percentage}%)",
    contractLabel: "Contrat",
    contractCopy: "Copier",
    auditLabel: "Audit",
    auditPending: "En attente",
    auditInProgress: "En cours",
    auditComplete: "Terminé"
  },
  landing: {
    // Section FAQ
    faqs: {
      morefaq: "Plus de FAQ",
      rallyPointLogo: "Logo RallyPoint",
      rallyPoint: "RallyPoint",
      title: "Foire aux questions",
      subtitle: "Tout ce que vous devez savoir sur RallyPoint (RPT) et la plateforme Rally",
      generalQuestions: {
        title: "Questions générales",
        whatIsRPT: {
          question: "Qu'est-ce que RallyPoint (RPT) ?",
          answer: "RPT est un jeton utilitaire sur la blockchain Solana créé pour soutenir le développement et le déploiement de Rally, une plateforme d'échange et de financement participatif axée sur les appareils mobiles et destinée aux utilisateurs mal desservis et sous-bancarisés. Il commence comme un mécanisme de collecte de fonds, puis fonctionne comme un jeton utilitaire pour des fonctionnalités telles que des remises sur les transactions, la participation au financement participatif et des incitations à l'engagement."
        },
        whatIsRally: {
          question: "Qu'est-ce que Rally ?",
          answer: "Rally est une plateforme financière numérique conçue pour fournir un accès cryptographique mobile, des transferts d'argent à faible coût et un financement participatif axé sur l'utilisateur. Elle privilégie l'accessibilité, en particulier dans les régions où les infrastructures bancaires et Internet sont limitées."
        },
        whoCanParticipate: {
          question: "Qui peut participer à la vente de jetons RPT ?",
          answer: "La participation à la vente publique de jetons est strictement réservée aux personnes physiques résidant en dehors des juridictions soumises à restriction, sous réserve d’une auto-certification d’éligibilité et d’une application effective au moyen de contrôles d’accès fondés sur l’adresse IP. Aucune allocation ne sera effectuée au bénéfice de participants institutionnels, et aucun tour de table privé ni placement préférentiel n’est autorisé."
        },
        isInvestment: {
          question: "Le RPT est-il un investissement ?",
          answer: "Non. RPT n'offre pas de dividendes, de participation aux bénéfices, de droits de propriété ou de rendements garantis. Il s'agit d'un jeton utilitaire non financier avec des fonctions de plateforme définies."
        }
      },
      tokenSaleAndContribution: {
        title: "Vente et contribution de jetons",
        tokensSold: {
          question: "Combien de jetons RPT seront vendus ?",
          answer: "300 millions de RPT (30 % de l'offre totale) seront vendus en trois phases publiques."
        },
        tokenPrices: {
          question: "Quels sont les prix des jetons pendant chaque phase ?",
          answer: "Phase 1 : {price1}\nPhase 2 : {price2}\nPhase 3 : {price3}",
          price1: "0,01 $",
          price2: "0,05 $",
          price3: "0,13 $"
        },
        contributionLimits: {
          question: "Y a-t-il une contribution minimale ou maximale par portefeuille ?",
          answer: "La participation à la vente publique de jetons requiert une contribution minimale de {minContribution} en une seule transaction. Pour bénéficier des primes de parrainage, le parrain et le filleul doivent chacun respecter ce montant minimum d'achat. Une limite maximale de {maxContribution} par portefeuille s’applique à l’ensemble de la vente publique afin de garantir un accès équitable et une répartition décentralisée.",
          minContribution: "20 $",
          maxContribution: "5 000 $"
        },
        kycRequired: {
          question: "Dois-je remplir une procédure KYC ?",
          answer: "Aucun document KYC n'est requis. Une adresse e-mail vérifiée est suffisante pour valider les recommandations et prévenir les activités abusives."
        },
        walletOptions: {
          question: "Quels portefeuilles puis-je utiliser pour participer à la vente RPT ?",
          answer: "Vous devez utiliser un portefeuille compatible avec la blockchain Solana. Les options incluent des portefeuilles dédiés comme Phantom et Solflare, ainsi que des portefeuilles multi-chaînes prenant en charge Solana, tels que Trust Wallet. Les portefeuilles sans intégration Solana ne sont pas acceptés."
        }
      },
      afterBuyRPT: {
        title: "Après avoir acheté des RPT",
        tokenDistribution: {
          question: "Quand vais-je recevoir mes jetons ?",
          answer: "Les jetons achetés lors de la vente publique seront distribués dans un délai de quatorze (14) jours après la clôture de la vente publique. Celle-ci interviendra à la première des deux échéances suivantes : (i) l’attribution complète des 300 millions de RPT mis en vente, ou (ii) l’expiration d’un délai de neuf mois à compter du début de la phase 1."
        },
        tradingTokens: {
          question: "Puis-je échanger mes jetons RPT immédiatement ?",
          answer: "Oui. Une fois la phase 3 terminée et la distribution achevée, RPT sera négociable sur les bourses décentralisées."
        },
        holdingBenefits: {
          question: "Quels sont les avantages de conserver des RPT ?",
          answer: "En fonction de la phase de vente, les détenteurs peuvent recevoir :\n- Des jetons bonus (jusqu'à {bonusPercentage})\n- Des exonérations temporaires des frais de trading ({feeWaiverPeriod})\n- L'accès aux tests de la plateforme, aux événements et aux outils de parrainage",
          bonusPercentage: "20%",
          feeWaiverPeriod: "1 à 6 mois"
        }
      },
      referralAndBonus: {
        title: "Programmes de parrainage et de bonus",
        referralProgramme: {
          question: "Existe-t-il un programme de parrainage ?",
          answer: "Oui. En partageant votre lien de parrainage, vous recevez des récompenses chaque fois qu’un portefeuille parrainé réalise un achat d’au moins le montant minimum requis en RPT."
        },
        referralEarnings: {
          question: "Combien puis-je gagner grâce aux parrainages ?",
          answer: "Les récompenses bonus varient entre {minReward} et {maxReward} RPT en fonction du nombre de parrainages vérifiés. La structure complète des niveaux est publiée dans la section “Parrainage” du site web.",
          minReward: "250",
          maxReward: "25 000"
        },
        holdBonus: {
          question: "Qu'est-ce que le bonus de conservation ?",
          answer: "Pour être éligible à la prime de détention, vous devez conserver, sans modification, l’intégralité du montant de RPT acheté lors de chaque phase, depuis la distribution jusqu’au lancement de la plateforme. Si cette condition est remplie, vous devenez éligible à une prime en jetons de {bonusRange} %, calculée sur le montant acheté pour la phase concernée. Tout transfert ou toute réduction pendant cette période rend la tranche inéligible.",
          bonusRange: "10–20%"
        }
      },
      platformUtility: {
        title: "Utilité de la plateforme et cas d'utilisation",
        rptRequired: {
          question: "Ai-je besoin de RPT pour utiliser Rally ?",
          answer: "Non. Le RPT n'est pas nécessaire pour les fonctions principales de la plateforme, mais il offre des réductions, un accès anticipé et des droits de participation à des fonctionnalités optionnelles."
        },
        rptUses: {
          question: "Que puis-je faire avec le RPT sur la plateforme ?",
          answer: "- Bénéficier de réductions sur les frais de transaction\n- Participer au financement participatif de campagnes\n- Accéder aux campagnes des utilisateurs et aux événements promotionnels\n- Rejoindre les programmes Launchpad et Launchpool"
        }
      },
      complianceAndLegal: {
        title: "Conformité et mentions légales",
        compliance: {
          question: "RallyPoint est-il conforme à la réglementation ?",
          answer: "Oui. RPT est structuré comme un jeton utilitaire et exclut les juridictions restreintes. Il n’est pas un produit financier."
        },        
        dataSharing: {
          question: "Mes données seront-elles vendues ?",
          answer: "Non. Les données téléphoniques et électroniques collectées sont stockées de manière sécurisée et utilisées uniquement à des fins de conformité et pour des processus internes. RallyPoint ne vend ni ne partage les données des utilisateurs avec des tiers."
        }
      },
      "postLaunchAndRoadmap": {
          "title": "Après le lancement et feuille de route",
        unsoldTokens: {
          question: "Que se passe-t-il si tous les jetons ne sont pas vendus ?",
          answer: "À la clôture de la vente publique, tous les jetons invendus seront transférés vers une réserve à verrouillage temporel et ne pourront être ni transférés, ni réattribués, ni réutilisés, sauf dans le cadre d’une future vente publique menée à des conditions équivalentes. Par ailleurs, les allocations de trésorerie resteront bloquées pendant douze (12) mois à compter de la vente de 300 millions de RPT via les contrats de vente autorisés. Quel que soit le montant total levé, le projet se poursuivra, avec des priorités ajustées en fonction du capital disponible."
        }
      }
      },

    purchaseModal: {
      title: "Acheter des RPT",
      description: "Veuillez acheter des RallyPoint Tokens (RPT) directement à partir de votre portefeuille connecté.",
      livePrices: "Prix en direct",
      updatesIn: "Mises à jour des prix dans",
      walletAddress: "Adresse du portefeuille",
      asset: "Sélectionnez le moyen de paiement",
      yourBalance: "Votre solde",
      amountToPurchase: "Entrez le montant à dépenser",
      rptYoullReceive: "Vous Recevrez :",
      usdValue: "Valeur en USD",
      minimumRequired: "Montant minimum requis : (20 $)",
      maximumAllowed: "Montant maximum autorisé : (5 000 $)",
      usPersonConfirmation: "Je confirme être éligible à cette vente et ne pas résider dans une juridiction restreinte.",
      disclaimer: "Les transactions sur le réseau Solana peuvent inclure des frais minimes, qui sont versés au réseau et non à Rally.",      
      buyButton: "Acheter RPT",
      processing: "Traitement...",
      error: {
        usPersonRequired: "Vous devez confirmer que vous n'êtes pas une personne américaine",
        invalidAmount: "L'achat doit être compris entre 20 et 5000 $ en RPT",
        walletNotConnected: "Portefeuille non connecté",
        userNotAuthenticated: "Utilisateur non authentifié",
        minimumRpt: "Montant minimum de {amount} RPT requis",
        exceedsLimit: "L'achat dépasse la limite de 5000 $",
        invalidAmountGeneric: "Montant non valide",
        insufficientBalance: "Solde insuffisant",
        walletNotConnectedSolana: "Veuillez connecter votre portefeuille",
        tokenMintMissing: "L'adresse de création du jeton n'est pas configurée",
        ownerKeypairMissing: "La paire de clés du propriétaire du jeton n'est pas configurée",
        insufficientSol: "Solde SOL insuffisant. Vous avez besoin de {required} SOL, vous disposez de {balance} SOL",
        simulationFailed: "Échec de la simulation de la transaction. Veuillez réessayer.",
        transactionFailed: "Échec de la transaction : {message}",
        purchaseFailed: "Échec du traitement de l'achat",
        fetchPricesFailed: "Échec de la récupération des prix en temps réel",
      },
      success: {
        purchaseSuccessful: "Achat réussi !",
        transactionConfirmed: "Transaction confirmée",
      },
    },

    // Section « Pourquoi RPT »
    whyRPT: {
      badge: "Pourquoi RPT",
      title: "Ce que RPT rend possible",
      subtitle: "Votre achat contribue à la création d'outils concrets pour les besoins quotidiens, des transferts d'argent à l'accès mondial.",
      fundInfrastructure: {
        title: "Des outils adaptés à la vie réelle",
        description: "RPT développe Rally avec de l'argent mobile, des inscriptions rapides et un accès à faible consommation de données conçu pour les utilisateurs réels.",
      },
      unlockBenefits: {
        title: "Des transferts d'argent moins chers",
        description: "Chaque achat RPT aujourd'hui contribue à créer des transferts d'argent fiables et moins coûteux demain.",
      },
      driveInclusion: {
        title: "Accès mondial",
        description: "RPT alimente les cartes virtuelles et les paiements afin que vous ne soyez jamais privé d'opportunités en ligne.",
      },
      entrepreneurs: {
        title: "Un capital qui compte",
        description: "RPT alimente le financement participatif afin que les idées se transforment en entreprises, et non restent de simples rêves.",
      },
    },
    
    // Section allocation
    allocation: {
      badge: "Allocation des jetons",
      totalSupply: "1 000 000 000",
      tokenSymbol: "RPT",
      category: "Répartition de l'allocation RPT",
      categoryDescription: "Offre fixe avec allocation transparente",
      disclaimername: "Remarque importante sur les périodes de verrouillage:",
      disclaimer: "Les allocations verrouillées (équipe, contributeurs, trésorerie, liquidités) ne commencent leur période de décompte qu’à l’issue de la phase 3 de la vente publique, ou après neuf mois à compter du début de la vente, selon la première échéance atteinte.",

      publicSale: "Vente publique",
      publicSaleNote: "Alloué à la distribution publique en trois phases de la vente de jetons, distribué après la phase 3",

      communityGrowth: "Récompenses pour la croissance de la communauté",
      communityGrowthNote: "Réservé aux incitations liées au programme, y compris les récompenses de parrainage, les primes de détention, les blocages volontaires et les initiatives de sensibilisation régionale",

      team: "Équipe",
      teamNote: "Alloué aux membres de l'équipe et aux futurs employés opérationnels, blocage de 12 mois + acquisition progressive sur 24 mois pour l'équipe et les employés",

      earlyContributor: "Réserve pour les premiers contributeurs",
      earlyContributorNote: "Réservé aux conseillers et aux premiers soutiens qui ont contribué à la création de Rally. Blocage de 3 mois + acquisition progressive sur 6 mois.",

      liquidityProvision: "Provision de liquidité",
      liquidityProvisionNote: "Destinée à la création de marché sur les bourses décentralisées (DEX) après la vente. Blocage de 6 mois",

      treasury: "Trésorerie et réserves",
      treasuryNote: "Détenue pour l'expansion de l'écosystème, les étapes futures du développement et les partenariats stratégiques. Blocage de 12 mois",

      locked: "(bloqué)",
      allocation: "Allocation",
    },

//Programme de parrainage
referral: {
  badge: "Programme de parrainage",
  title: "Partager. Gagner. Rally.",
  subtitle: "Transformez votre réseau en récompenses RPT. Chaque parrainage réussi vous rapproche des avantages du niveau premium.",
  claimLink: "Soyez parmi les premiers",
  rewardTiers: "Niveaux de récompense",
  tier: "Niveau",
  maxTier: "Niveau maximal",
  beAmongFirst: "Parrainez des amis. Gagnez des récompenses.",
  earlyReferrersDescription: "Chaque supporter qui achète des RPT via votre lien augmente vos récompenses.",
  maxRPT: "35 000 RPT",
  maxRptReward: "Gagnez des récompenses pour vos parrainages, jusqu'à 35 000 RPT.",
  minimumamount: "Achat minimum de 20 $ requis",
  minPurchase: "Un parrainage n'est valable que lorsque la personne parrainée achète des RPT.",
  referralsForMax: "Parrainages pour le niveau maximal",
  networkAsset: "Votre réseau est votre plus grand atout. Transformez dès aujourd'hui vos relations en récompenses.",
  tiers: [
    { referrals: 10, reward: "250 RPT", tier: "Niveau 1" },
    { referrals: 25, reward: "750 RPT", tier: "Niveau 2" },
    { referrals: 50, reward: "2 000 RPT", tier: "Niveau 3" },
    { referrals: 100, reward: "5 000 RPT", tier: "Niveau 4" },
    { referrals: 250, reward: "15 000 RPT", tier: "Niveau 5" },
    { referrals: 500, reward: "35 000 RPT", tier: "Niveau maximal" }
  ]
},

    
    // Phases de vente des jetons
    tokenSalePhases: {
      badge: "Progression de la vente de jetons",
      title: "Phases de la vente de jetons et utilisation des fonds",
      subtitle: "Suivez nos progrès à chaque étape du financement.",
      progressBadge: "Progression de la vente de jetons",
      totalRaised: "Total levé",
      totalTarget: "Objectif total",
      overallProgress: "Progression globale",
      refresh: "Actualiser",
      refreshData: "Actualiser les données",
      launchTitle: "Lancement de la vente de jetons",
      start: "DÉMARRER",
      active: "Actif",
      completed: "Terminé",
      upcoming: "À venir",
      none: "Aucun",
      phase: "Phase",

      // Étiquettes des phases dynamiques à venir
      phasesAhead: {
        "3phases": "3 phases à venir",
        "2phases": "2 phases à venir", 
        "1phase": "1 phase à venir",
        "allComplete": "Toutes les phases terminées",
        "saleComplete": "Vente terminée"
      },

      // Statut actuel avec informations sur la phase
      currentPhase: "Actuel : {currentPhase}",
      launchOverview: "Aperçu du lancement :",
      foundationPhase: "Phase de les pionniers précurseurs",
      expansionPhase: "Phase de les adopteurs clés",
      launchPhase: "Les bâtisseurs de communauté",
      useOfFundsHeading: "Utilisation des fonds",
      progress: "Progression",
      milestonesTitle: "Phases de vente et étapes importantes",
      milestonesHeading: "Étapes importantes :",
      progressFormat: "{current} / {total}",

      phase1: {
        name: "Phase 1",
        title: "Phase 1 - Les pionniers précurseurs",
        price: "0,08 $",
        tokens: "25 millions de jetons RPT",
        raiseTarget: "2 000 000 $",
        progress: "{current} / {total}",
        useOfFunds: [
          "Audit du contrat intelligent",
          "Licences et dépôts réglementaires dans les juridictions prioritaires",
          "Mise en place des éléments juridiques et de conformité essentiels",
          "Sensibilisation précoce de la communauté et activation de la campagne"
        ],
        milestones: [
          "Audit du contrat intelligent terminé",
          "Fondements juridiques établis",
          "Demandes VASP et PSP déposées"
        ]
      },
      phase2: {
        name: "Phase 2",
        title: "Phase 2 - Les adopteurs clés",
        price: "0,12 $",
        tokens: "75 millions de jetons RPT",
        raiseTarget: "9 000 000 $",
        progress: "{current} / {total}",
        useOfFunds: [
          "Développement de la plateforme principale pour l'échange et RallyPay",
          "Interface de financement participatif et tableaux de bord d'administration",
          "Systèmes de cartes virtuelles, sous réserve d'approbation réglementaire",
          "Processus d'obtention de licences pour les services de paiement mobile dans les principales juridictions"
        ],
        milestones: [
          "Étapes importantes du développement de la plateforme d'échange et de RallyPay franchies",
          "Premiers centres éducatifs opérationnels avec campagnes d'intégration"
        ]
      },
      phase3: {
        name: "Phase 3",
        title: "Phase 3 - Les bâtisseurs de communauté",
        price: "0,15 $",
        tokens: "200 millions de jetons RPT",
        raiseTarget: "30 000 000 $",
        progress: "{current} / {total}",
        useOfFunds: [
          "Développement complet de la bourse et de l'infrastructure de trading en direct",
          "Systèmes de transfert d'argent et d'émission de cartes virtuelles",
          "Intégration à grande échelle et assistance multilingue",
          "Réserves de liquidités et expansion prioritaire du marché"
        ],
        milestones: [
          "Lancement de la plateforme",
          "Intégration du mobile money, des cartes virtuelles et des transferts d'argent",
          "Réserves de liquidités établies pour les paires de trading"
        ]
      },

      // Contenu de la ligne d'arrivée
      finishLine: {
        name: "FINISH",
        title: "Vente terminée",
        description: "Toutes les phases ont été menées à bien",
        nextSteps: "Début du développement de la plateforme",
        milestones: [
          "Distribution des jetons lancée",
          "Feuille de route du développement activée",
          "Récompenses distribuées à la communauté"
        ]
      }
    },

    // Avantages exclusifs
    exclusiveBenefits: {
      badge: "Avantages",
      title: "Avantages exclusifs par phase",
      tableHeaders: {
        phase: "Phase",
        holdBonus: "Bonus de conservation",
        tradingBenefits: "Avantages de trading",
        crowdfunding: "Financement participatif",
        access: "Accès",
      },
      phases: {
        ph1: {
          name: "Phase 1 - Soutien fondateur",
          holdBonus: "Bonus de 20 % sur les jetons",
          tradingBenefits: "Exonération des frais de trading au comptant pendant 6 mois",
          crowdfunding: "Priorité au financement participatif",
          access: "Accès anticipé aux fonctionnalités principales",
        },
        ph2: {
          name: "Phase 2 - Accès anticipé",
          holdBonus: "Bonus de 15 % sur les jetons",
          tradingBenefits: "Exemption des frais de trading au comptant pendant 3 mois",
          crowdfunding: "Participation au financement participatif",
          access: "Accès prioritaire aux campagnes de jetons",
        },
        ph3: {
          name: "Phase 3 - Grand public",
          holdBonus: "Bonus de 10 % sur les jetons",
          tradingBenefits: "1 mois de frais de trading spot offerts",
          crowdfunding: "Label de contributeur précoce",
          access: "Accès au contenu éducatif",
        },
      },
     disclaimername: "Bonus de détention:",
disclaimer: "Il n'est pas nécessaire de conserver le RPT jusqu'au lancement. Toutefois, seules les détentions ininterrompues entre la distribution et le lancement sont éligibles pour la prime."

    },

    newToCrypto: {
      badge: "Pour commencer",
      title: "Nouveau dans la cryptomonnaie? Commencez ici",
      subtitle: "Apprenez à acheter des RallyPoint (RPT) étape par étape. Configuration simple, connexion sécurisée au portefeuille et récompenses claires conçues pour les acheteurs de cryptomonnaie novices.",
      step1: {
        title: "S'inscrire",
        description: "Inscrivez-vous avec Google ou votre adresse e-mail et un mot de passe fort. Cela créera votre profil de vente RallyPoint, où vous pourrez suivre le nombre de RPT que vous avez achetés, le nombre de personnes que vous avez parrainées et vos récompenses potentielles."
      },
      step2: {
        title: "Connecter un portefeuille",
        description: "Un portefeuille est votre compte numérique pour les cryptomonnaies. Téléchargez Phantom, Solflare ou un autre portefeuille Solana depuis l'App Store ou le Play Store, ou sous forme d'extension de navigateur. Vérifiez toujours que vous installez le bon. C'est là que vos RPT seront livrés après la vente."
      },
      step3: {
        title: "Achetez des RPT",
        description: "Approvisionnez votre portefeuille avec des SOL, des USDT ou des USDC. Choisissez le montant souhaité (minimum 20 $, maximum 5 000 $) et terminez la transaction. Les jetons sont réservés pendant la vente et distribués après la phase 3."
      },
      step4: {
        title: "Récompenses de parrainage",
        description: "Vous recevrez un lien de parrainage personnel dès votre inscription. Partagez-le. Si une personne que vous invitez achète pour au moins 20 $, vous gagnez des récompenses de parrainage."
      },
      progressLabel: "Progression",
      stepsLabel: "étapes",
      getStarted: "Commencer",
      getStartedNow: "Vous êtes prêt - Commencez maintenant",
      completionMessage: "Parfait ! Vous êtes prêt à commencer votre aventure dans le monde des cryptomonnaies",
      markComplete: "Cliquez pour marquer comme terminé",
      completionTitle: "Toutes les étapes sont terminées !",
      instructionText: "Cliquez sur chaque étape ci-dessous au fur et à mesure que vous la terminez pour suivre votre progression",
      completedLabel: "Terminé",
      trustIndicators: {
        secure: "Sécurisé",
        simple: "Simple",
        beginnerFriendly: "Adapté aux débutants"
      },
    },

    team: {
      badge: "Équipe",
      title: "Rencontrez notre équipe",

      member1Name: "Sam Agyin",
      member1Role: "Fondateur et PDG",
      member1LinkedIn: "https://www.linkedin.com/in/sam-agyin/",

      member2Name: "A.O Timilehin",
      member2Role: "Directeur technique",
      member2LinkedIn: "https://www.linkedin.com/in/ao-nathanael-csc/",

      member3Name: "Joshua Umoh",
      member3Role: "Responsable du marketing et de la croissance",
      member3LinkedIn: "https://www.linkedin.com/in/joshuaumoh/",

      member4Name: "Clever Sunny",
      member4Role: "Responsable des opérations",
      member4LinkedIn: "https://www.linkedin.com/in/clever-sunny-05485b220/",

      member5Name: "Stephen Odu",
      member5Role: "Responsable de la stratégie et de la recherche en matière de jetons",
      member5LinkedIn: "https://www.linkedin.com/in/anyaku3/",

      member6Name: "Shedrack Ekpegbue",
      member6Role: "Responsable de la communauté et des incitations",
      member6LinkedIn: "https://www.linkedin.com/in/shedrack-ekpegbue/"
    },

    // Section FAQ
    faq: {
      morefaq: "Plus de FAQ",
      badge: "FAQ",
      title: "Foire aux questions",
      questions: [
        {
          question: "Qu'est-ce que RallyPoint (RPT) ?",
          answer: "RPT est un jeton utilitaire sur la blockchain Solana créé pour soutenir le développement et le déploiement de Rally, une plateforme d'échange et de financement participatif axée sur les appareils mobiles et destinée aux utilisateurs mal desservis et sous-bancarisés.",
        },
        {
          question: "Qui peut participer à la vente de jetons RPT ?",
          answer: "La participation est ouverte aux personnes physiques et morales dans les juridictions où la vente de jetons utilitaires est autorisée par la loi. Veuillez consulter la réglementation locale.",
        },
        {
          question: "Le RPT est-il un investissement ?",
          answer: "RPT est un jeton utilitaire conçu pour être utilisé au sein de l'écosystème Rally et n'est pas destiné à servir de véhicule d'investissement. Sa valeur est liée à son utilité au sein de la plateforme.",
        },
        {
          question: "Quand vais-je recevoir mes jetons ?",
          answer: "Les jetons seront distribués aux participants éligibles peu après la fin de la vente de jetons, après tous les processus de vérification nécessaires.",
        },
        {
          question: "Quels avantages puis-je tirer de la détention de RPT ?",
          answer: "La détention de RPT donne accès à diverses fonctionnalités et avantages au sein de la plateforme Rally, notamment des frais de transaction réduits, des récompenses de mise en jeu et la participation à la gouvernance.",
        },
        {
          question: "Existe-t-il un programme de parrainage ?",
          answer: "Oui, il existe un programme de parrainage. Partagez votre lien et, pour chaque achat d'au moins 20 USD en RPT, vous pouvez gagner jusqu'à 35 000 RPT.",
        },
      ],
    },

    // Footer
    footer: {
      Badge: "En savoir plus",
      builtFor: "Un jeton pour les personnes réelles, pas seulement pour les traders",
      "underserved": "Pour les défavorisés.",
      "underbanked": "Les sous-bancarisés.",
      "overlooked": "Les oubliés.",
      backedBy: "De la diaspora aux personnes ayant un accès limité à Internet, RPT offre une utilité réelle et un accès équitable pour tous.",
      participateNow: "Achetez RPT maintenant",
      readWhitepaper: "Lisez le livre blanc",
      contactUs: "Contactez-nous",
      privacyPolicy: "Politique de confidentialité",
      terms: "Conditions générales",
      tokenSaleAgreement: "Contrat de vente de jetons",
      riskDisclosure: "Divulgation des risques",
      cookiePolicy: "Politique en matière de cookies",
      chooseLanguage: "Choisissez votre langue",
      cancel: "Annuler",
      companyName: "RallyPoint",
      companyDescription: "Si l'ancien système fonctionnait, nous ne serions pas ici.",
      companyDescription2: "Rally est la solution et RPT est votre moyen d'y accéder.",
      resources: "Ressources",
      litepaper: "RPT Litepaper",
      tokenSaleRoadmap: "Vente de jetons RallyPoint et feuille de route",
      platformOverview: "Rally Litepaper",
      aboutRally: "Présentation de Rally 2025",
      useOfFunds: "Utilisation des fonds",
      faq: "FAQ",
      legal: "Mentions légales",
      storytellingContest: "Concours de Narration",
      followUs: "Suivez-nous",
      copyright: "© {year} RallyPoint. Tous droits réservés."
    },

    // Cycle Content
    cycleContent: {
      rallyPoint: "RallyPoint",
      tickerItems: [
        "RPT ● Un jeton avec un objectif",
        "RPT ● De l'Afrique au monde entier. Cette fois, C'est Nous.",
        "RPT ● Alimenter Rally, la bourse mobile",
        "RPT ● {tokensSold} vendus. {tokensLeft} restants."
      ],
      // Slogan de secours (au cas où le composant l'attendrait toujours)
      tagline: "RPT ● Un jeton qui a un but"
    },
  },
  dashboard: {
    dashboard: "Tableau de bord",
    welcome: "Bienvenue à nouveau sur RallyPoint",
    connectWallet: "Connecter le portefeuille",
    connectedWallet: "Portefeuille connecté (principal)",
    disconnectWallet: "Déconnecter le portefeuille",
    yourBalance: "Votre solde",
    referralBonus: "Bonus de parrainage",
    buy: "Acheter",
    invite: "Inviter",
    RequestWithdrawal: "Demander un retrait",
    recentPurchases: "Achats récents",
    transactionHistory: "Historique des transactions",
    connectWalletCta: "Connectez votre portefeuille Solana pour consulter votre solde, effectuer des achats et suivre vos transactions.",
    amount: "Montant",
    price: "Prix",
    date: "Date",
    type: "Type",
    txHash: "Hachage de la transaction",
    status: "Statut",
    purchase: "Achat",
    referralBonusType: "Bonus de parrainage",
    walletAssets: "Actifs du portefeuille",
    show: "Afficher",
    hide: "Masquer",
    noAssetsFound: "Aucun actif trouvé",
    noTransactionsFound: "Aucune transaction trouvée",
    noPurchasesFound: "Aucun achat trouvé",
    connectWalletToView: "Connecter le portefeuille pour afficher",
    errorAmountLimit: "Montant dépassé (200 SOL ou 5 000 $)",
    errorInvalidAmount: "Montant invalide",
    errorInsufficientBalance: "Solde insuffisant",
    purchaseSuccess: "Achat réussi !",
    errorPurchaseFailed: "Échec du traitement de l'achat",
    leaderboard: "Classement",
    viewLeaderboard: "Afficher le classement",
    requestWithdrawalTitle: "Demander le retrait du bonus",
    requestWithdrawalDesc: "Veuillez saisir le montant de RPT à retirer de votre bonus de parrainage.",
    withdrawalAmount: "Montant du retrait (RPT)",
    enterAmount: "Veuillez saisir le montant",
    minimumWithdrawal: "Retrait minimum : {min} RPT",
    availableBalance: "Solde disponible",
    submitting: "Soumission...",
    submitWithdrawal: "Soumettre la demande de retrait",
    errorNoWallet: "Aucun portefeuille connecté. Veuillez connecter un portefeuille",
    errorMinimumWithdrawal: "Le montant doit être d'au moins {min} RPT",
    errorInsufficientBonusBalance: "Solde de bonus de parrainage insuffisant",
    withdrawalRequestSuccess: "Demande de retrait soumise avec succès !",
    withdrawalRequestFailed: "Échec de la soumission de la demande de retrait",
    walletAddress: "Adresse du portefeuille",
    noWithdrawalRequests: "Aucune demande de retrait trouvée",
    withdrawalRequests: "Demandes de retrait",
  },
  leaderboard: {
    title: "Classement",
    subtitle: "Principaux contributeurs à la vente de jetons RallyPoint",
    rank: "Classement",
    userId: "Identifiant utilisateur",
    amount: "Montant",
    referrals: "Parrainages",
    usersReferred: "utilisateurs parrainés",
    emptyTitle: "Le classement est vide",
    emptyDescription: "Aucun utilisateur ne s'est encore qualifié pour le classement. Soyez le premier à inviter vos amis !",
    inviteFriends: "Inviter des amis",
    participants: "participants",
    completeRankings: "Classements complets",
  },
  referrals: {
    title: "Parrainages",
    subtitle: "Invitez vos amis et gagnez des jetons bonus",
    yourReferralLink: "Votre lien de parrainage",
    copy: "Copier",
    copied: "Copié !",
    shareText: "Partagez ce lien avec vos amis pour gagner un bonus sur leurs achats de jetons",
    referralStats: "Statistiques de parrainage",
    totalReferrals: "Total des parrainages",
    totalEarned: "Total estimé gagné",
    referralHistory: "Historique des parrainages",
    name: "Nom",
    amount: "Montant",
    date: "Date",
    status: "Statut",
    completed: "Terminé",
    generateQR: "Générer un QR",
    downloadQR: "Télécharger le QR",
  },
  settings: {
    title: "Paramètres",
    subtitle: "Gérer les paramètres et préférences de votre compte",
    accountSettings: "Paramètres du compte",
    email: "E-mail",
    referralUrl: "URL de parrainage",
    language: "Langue",
    connectedWallets: "Portefeuilles connectés",
    wallet: "Portefeuille",
    address: "Adresse",
    network: "Réseau",
    status: "Statut",
    actions: "Actions",
    primary: "Principal",
    connected: "Connecté",
    setPrimary: "Définir comme principal",
    disconnect: "Déconnecter",
    noWallets: "Aucun portefeuille connecté",
    connectAnotherWallet: "Connecter un autre portefeuille",
  },

  auth: {
    signIn: "Se connecter",
    signUp: "S'inscrire",
    email: "Adresse e-mail",
    password: "Mot de passe",
    forgotPassword: "Mot de passe oublié ?",
    rememberMe: "Se souvenir de moi",
    continueWithGoogle: "Continuer avec Google",
    dontHaveAccount: "Vous n'avez pas de compte ?",
    alreadyHaveAccount: "Vous avez déjà un compte ?",
    orContinueWith: "Ou continuer avec",
    fullName: "Nom complet",
    referralCode: "Code de parrainage (facultatif)",
    createAccount: "Créer un compte",
    termsOfService: "Conditions d'utilisation",
    privacyPolicy: "Politique de confidentialité",
    welcomeToRallyPoint: "Bienvenue sur RallyPoint",
    signUpToParticipate: "Inscrivez-vous pour participer à la vente de jetons",
    language: "Langue",
    welcomeBack: "Bienvenue",
    signInToAccount: "Entrez vos identifiants pour vous connecter à votre compte",
    signingIn: "Connexion...",
    signedInSuccess: "Connexion réussie !",
    googleSignInFailed: "Échec de la connexion Google",
    tryAgain: "Veuillez réessayer plus tard.",
    emailPlaceholder: "Veuillez saisir votre adresse e-mail",
    passwordPlaceholder: "Veuillez saisir votre mot de passe",
    resetPassword: "Réinitialiser votre mot de passe",
    enterNewPassword: "Veuillez saisir votre nouveau mot de passe ci-dessous. Veuillez vous assurer qu'il est fort et sécurisé.",
    newPassword: "Nouveau mot de passe",
    confirmNewPassword: "Confirmez votre nouveau mot de passe",
    newPasswordPlaceholder: "Entrez votre nouveau mot de passe",
    confirmNewPasswordPlaceholder: "Confirmez votre nouveau mot de passe",
    passwordRequirements: "Le mot de passe doit contenir :",
    passwordRequirementList: [
      "Au moins 8 caractères",
      "Une lettre majuscule",
      "Une lettre minuscule",
      "Un chiffre",
      "Un caractère spécial"
    ],
    passwordStrength: "Force du mot de passe",
    passwordStrengthVeryWeak: "Très Faible",
    passwordStrengthWeak: "Faible",
    passwordStrengthMedium: "Moyen",
    passwordStrengthStrong: "Fort",
    passwordStrengthVeryStrong: "Très Fort",
    passwordTooWeak: "Le mot de passe est trop faible. Veuillez le renforcer.",
    pleaseFix: "Veuillez corriger les éléments suivants :",
    passwordsDoNotMatch: "Les mots de passe ne correspondent pas",
    invalidResetLink: "Le lien de réinitialisation n'est pas valide ou a expiré",
    updatePassword: "Mettre à jour le mot de passe",
    updatingPassword: "Mise à jour du mot de passe...",
    passwordResetSuccess: "Réinitialisation du mot de passe réussie !",
    passwordResetSuccessMessage: "Votre mot de passe a été mis à jour. Vous pouvez désormais vous connecter avec votre nouveau mot de passe.",
    signInNow: "Se connecter maintenant",
    backToSignIn: "Retour à la connexion",
    enterEmailForReset: "Veuillez saisir votre adresse e-mail et nous vous enverrons un lien pour réinitialiser votre mot de passe.",
    sendResetLink: "Envoyer le lien de réinitialisation",
    sending: "Envoi...",
    checkYourEmail: "Vérifiez votre messagerie",
    resetLinkSent: "Lien de réinitialisation envoyé !",
    resetLinkSentMessage: "Si un compte existe avec cette adresse e-mail, vous recevrez un lien pour réinitialiser votre mot de passe.",
    didntReceiveEmail: "Vous n'avez pas reçu l'e-mail ?",
    emailTroubleshootingList: [
      "Vérifiez votre dossier spam/courrier indésirable",
      "Veuillez vérifier que vous avez saisi la bonne adresse e-mail",
      "Veuillez patienter quelques minutes pour que l'e-mail arrive"
    ],
    tryDifferentEmail: "Essayer une autre adresse e-mail",
    error: "Erreur",
    success: "Réussite",
    jurisdiction: {
      title: "Restrictions juridictionnelles",
      description: "Veuillez confirmer votre statut juridictionnel pour poursuivre l'inscription.",
      confirmation: "Je certifie que je ne réside pas et ne me trouve pas dans une juridiction où la participation à cette vente de jetons est restreinte.",
      cancel: "Annuler",
      proceed: "OK, continuer",
      processing: "Traitement..."
    },
    connecting: "Connexion...",
    creatingAccount: "Création du compte...",
    turnstileChallengeFailed: "La vérification humaine n'a pas fonctionné. Veuillez réessayer.",
    turnstileExpired: "Votre session de vérification humaine a expiré. Veuillez réessayer.",
    browserFingerprintError: "Empreinte digitale du navigateur non disponible. Veuillez réessayer.",
    invalidTurnstile: "Veuillez vérifier que vous êtes bien un être humain en effectuant le contrôle de sécurité.",
    validationError: "Une erreur de validation s'est produite. Veuillez réessayer.",
    unexpectedError: "Une erreur inattendue s'est produite lors de l'inscription.",
    referralFailed: "Échec de la recommandation : {error}",
    turnstileBrowserCompatibility: "Problème de compatibilité du navigateur détecté. Veuillez actualiser la page ou utiliser un autre navigateur.",
    turnstileJavaScriptDisabled: "JavaScript est désactivé. Veuillez activer JavaScript pour continuer.",
    turnstileNetworkError: "Erreur réseau. Veuillez vérifier votre connexion internet.",
    resendVerificationEmail: "Renvoyer l'email de vérification",
    resendingVerification: "Envoi en cours...",
    verificationEmailSent: "Email de vérification envoyé !",
    verificationEmailSentMessage: "Veuillez vérifier votre boîte de réception et votre dossier spam.",
    verificationEmailFailed: "Échec de l'envoi de l'email de vérification. Veuillez réessayer.",
    emailVerificationRequired: "Vérification d'email requise",
    emailVerificationRequiredMessage: "Veuillez vérifier votre adresse email pour continuer. Vérifiez votre boîte de réception pour un lien de vérification.",
    resendVerificationFromSignIn: "Vous n'avez pas reçu l'email de vérification ?",
    verificationLinkExpired: "Lien de vérification expiré",
    verificationLinkExpiredMessage: "Ce lien de vérification a expiré. Nous vous avons envoyé un nouveau !",
    verificationLinkInvalid: "Lien de vérification invalide",
    verificationLinkInvalidMessage: "Ce lien de vérification est invalide ou a déjà été utilisé.",
    turnstileAdBlocker: "Bloqueur de publicité détecté. Veuillez désactiver les bloqueurs de publicité pour ce site.",
    turnstileTimeout: "La vérification de sécurité a expiré. Veuillez réessayer.",
    turnstileSecurityVerificationFailed: "Échec de la vérification de sécurité. Veuillez réessayer.",
    referralCodePlaceholder: "Entrez le code de recommandation",
    fullNamePlaceholder: "Entrez votre nom complet",
    bySigningUp: "En vous inscrivant, vous acceptez nos",
    bySigningUpwithGoogle: "En continuant avec Google, vous acceptez nos",
    and: "et",
    tokenSaleAgreement: "Contrat de vente de jetons",
    noAccountFound: "Aucun compte trouvé avec cette adresse e-mail.",
    noAccountFoundDescription: "Souhaitez-vous créer un compte à la place ?",
    signUpButton: "S'inscrire",
    invalidPassword: "Mot de passe invalide. Veuillez réessayer."
  },

  onboarding: {
    welcome: "Bienvenue sur RallyPoint",
    connectWallet: "Connecter un portefeuille existant",
    connectWalletDesc: "Connectez votre portefeuille Solana existant pour gérer vos actifs.",
    connectWalletPrompt: "Sélectionnez votre fournisseur de portefeuille à connecter.",
    connectWalletDetails: "Connectez votre portefeuille Solana existant pour gérer vos jetons RallyPoint en toute sécurité. Cela vous permettra de consulter le solde de vos jetons, de participer à des ventes de jetons et de suivre vos transactions. Les portefeuilles pris en charge incluent Phantom, Solflare, Backpack et d'autres. Assurez-vous que votre portefeuille est installé et prêt à être connecté.",
    createWallet: "Créer un nouveau portefeuille",
    createWalletDesc: "Générez un nouveau portefeuille Solana pour commencer à gérer vos actifs.",
    createWalletPrompt: "Suivez ces étapes pour créer un nouveau portefeuille :",
    createWalletStep1: "Générez une nouvelle paire de clés pour votre portefeuille",
    createWalletStep2: "Stockez votre clé privée ou votre phrase de récupération en toute sécurité",
    createWalletStep3: "Confirmez la création du portefeuille pour l'activer",
    createWalletDetails: "Créez un nouveau portefeuille Solana pour démarrer avec RallyPoint. Ce processus générera une nouvelle paire de clés, que vous devrez conserver en lieu sûr. Utilisez ce portefeuille pour gérer vos jetons, effectuer des achats et interagir avec notre plateforme décentralisée. Suivez attentivement les étapes pour vous assurer que votre portefeuille est correctement configuré.",
    back: "Retour",
    selectStageDesc: "Pour commencer votre aventure avec RallyPoint, vous devez configurer un portefeuille Solana. Choisissez entre connecter un portefeuille existant ou en créer un nouveau. Un portefeuille est essentiel pour gérer vos jetons, participer à notre vente de jetons et gagner des récompenses grâce à notre programme de parrainage. Commençons !",
    connectStageDesc: "Vous êtes sur le point de connecter votre portefeuille Solana à RallyPoint. Cette étape vous permettra d'accéder à votre tableau de bord, de consulter le solde de vos jetons, d'effectuer des achats et de suivre vos transactions en toute sécurité. Sélectionnez votre fournisseur de portefeuille et suivez les instructions pour établir une connexion sécurisée.",
    createStageDesc: "Vous êtes prêt à créer un nouveau portefeuille Solana pour RallyPoint. Ce portefeuille vous permettra de stocker et de gérer vos jetons en toute sécurité. Suivez les étapes guidées pour générer votre portefeuille, stocker votre clé privée en toute sécurité et confirmer sa création. Configurons votre portefeuille dès maintenant !",
  },

  terms: {
    rallyPointLogo: "Logo RallyPoint",
    rallyPoint: "RallyPoint",
    navigation: {
      terms: "Conditions générales",
      privacy: "Politique de confidentialité",
      cookies: "Politique en matière de cookies",
      disclaimer: "Avertissement",
      tokenSale: "Contrat de vente de jetons",
      mobileMenuHeading: "Documents juridiques"
    },
    common: {
      effectiveDate: "22 juillet 2025",
      lastUpdated: "Dernière mise à jour : {effectiveDate}",
      restrictedJurisdictions: "États-Unis, Canada, Chine, Iran, Corée du Nord et Syrie"
    },
    termsSection: {
      title: "Conditions générales",
      subheading: "Conditions générales d'utilisation",
      content: {
        introduction: "Les présentes conditions générales d'utilisation (« Conditions ») constituent un accord juridique contraignant entre vous (l'« Utilisateur ») et Rally Technologies LLC (« Rally », « nous », « notre » ou « nos »), une société à responsabilité limitée constituée en vertu des lois de l'État du Nouveau-Mexique, aux États-Unis d'Amérique. Les présentes Conditions régissent votre accès et votre utilisation du site web situé à l'adresse https://rallypointtoken.com (le « Site »), y compris tous les sous-domaines, services associés et tout contenu, outil ou matériel mis à disposition sur celui-ci en relation avec le jeton RallyPoint (« RPT »).",
        acceptance: "En accédant au Site ou en l'utilisant, vous reconnaissez avoir lu, compris et accepté d'être légalement lié par les présentes Conditions dans leur intégralité. Si vous n'acceptez pas une partie quelconque des présentes Conditions, vous ne devez pas accéder au Site ni utiliser celui-ci ou tout matériel ou service associé.",
        rallyPointClarification: "RallyPoint (RPT) est un jeton utilitaire proposé et géré par Rally Technologies LLC. La vente de jetons, le contenu du site web et tous les services associés sont exploités exclusivement par Rally Technologies LLC. Pour éviter toute ambiguïté, RallyPoint n'est pas une entité juridique distincte et n'est pas constituée ou enregistrée de manière indépendante.",
        eligibilityTitle: "1. Admissibilité et restrictions juridictionnelles",
        eligibilityIntro: "L'utilisation du Site est strictement réservée aux personnes qui remplissent tous les critères suivants :",
        eligibilityCriteria: [
          "ils sont âgés d'au moins dix-huit (18) ans ou ont atteint l'âge de la majorité dans leur juridiction de résidence, selon l'âge le plus élevé ;",
          "ils possèdent la pleine capacité juridique et l'autorité nécessaire pour conclure des accords juridiques contraignants ;",
          "ils ne sont soumis à aucune restriction ou interdiction en vertu de la loi applicable qui les empêcherait d'accéder au site, d'acquérir des actifs numériques ou de s'engager dans des transactions basées sur la blockchain."
        ],
        ageRestriction: "Le Site n'est pas destiné à être utilisé par des personnes âgées de moins de treize (13) ans, et Rally ne collecte pas sciemment de données auprès de ces personnes.",
        jurisdictionRestriction: "La participation à la vente de jetons RallyPoint est expressément interdite dans les juridictions suivantes : {restrictedJurisdictions}. En raison de récentes modifications réglementaires, les personnes accédant au Site depuis le Nigeria se verront également interdire la participation par le biais du géoblocage et d'autres contrôles d'accès. Cette mesure est mise en œuvre uniquement pour se conformer aux lois locales sur les valeurs mobilières et ne reflète pas une exclusion stratégique des utilisateurs nigérians.",
        circumvention: "Les utilisateurs situés dans ces juridictions ou accédant au Site depuis ces juridictions ne sont pas autorisés à participer directement ou indirectement. Le contournement de ces restrictions, y compris par l'utilisation de VPN ou de services proxy, constitue une violation substantielle des présentes Conditions.",
        complianceResponsibility: "Vous déclarez et garantissez que votre utilisation du Site est en totale conformité avec toutes les lois, réglementations et règles applicables, y compris toutes les exigences relatives à l'acquisition, la conservation, le transfert ou la cession d'actifs cryptographiques. Vous assumez l'entière responsabilité de garantir cette conformité et acceptez d'indemniser et de dégager Rally de toute responsabilité, réclamation ou dépense découlant de votre non-conformité.",
        prohibitedConductTitle: "2. Conduite interdite",
        prohibitedConductIntro: "Vous acceptez de ne vous livrer à aucune activité susceptible de :",
        prohibitedConductItems: [
          "Interférer avec ou perturber le Site ou tout serveur ou réseau connecté au Site ;",
          "Tenter d'obtenir un accès non autorisé à toute partie du Site ou à ses systèmes sous-jacents ;",
          "Contourner, désactiver ou interférer de toute autre manière avec les fonctionnalités liées à la sécurité ;",
          "Utiliser le Site de toute manière susceptible d'endommager, de désactiver ou de surcharger l'infrastructure de Rally ;",
          "Utiliser des araignées, des robots ou d'autres méthodes automatisées d'extraction de données ;",
          "Télécharger ou transmettre des virus, des logiciels malveillants ou des codes nuisibles ;",
          "Utiliser le Site à des fins illégales, abusives, harcelantes, diffamatoires ou frauduleuses ;",
          "Usurper l'identité d'une personne ou présenter de manière inexacte votre affiliation avec une personne ou une entité."
        ],
        violationConsequences: "La violation de ces règles peut entraîner la résiliation immédiate de l'accès et engager la responsabilité juridique."
      }
    },
    privacySection: {
      title: "Politique de confidentialité",
      subheading: "Politique de confidentialité",
      content: {
        introduction: "La présente politique de confidentialité explique comment Rally Technologies LLC (« Rally », « nous », « notre » ou « nos »), une société à responsabilité limitée constituée en vertu des lois de l'État du Nouveau-Mexique, aux États-Unis d'Amérique, collecte, utilise, stocke et protège les données personnelles dans le cadre de la vente publique de jetons RallyPoint et des activités connexes. RallyPoint fait exclusivement référence au mécanisme de vente de jetons et aux contrats intelligents associés. Il ne s'agit pas d'une entité juridique distincte et ne traite pas de données en son nom propre.",
        definitionsTitle: "1. Définitions",
        personalDataDefinition: "Les « données personnelles » désignent toute information qui identifie, concerne ou pourrait raisonnablement identifier une personne physique.",
        processingDefinition: "Le « traitement » désigne toute opération effectuée sur des données personnelles, qu'elle soit automatisée ou non, y compris la collecte, le stockage, l'utilisation, la divulgation ou la suppression.",
        scopeTitle: "2. Portée et éligibilité",
        scopeContent: "La présente politique s'applique à tous les visiteurs et acheteurs qui interagissent avec les documents RallyPoint ou soumettent des données personnelles à Rally. RallyPoint ne s'adresse pas aux personnes âgées de moins de dix-huit (18) ans et ne collecte pas sciemment de données les concernant.",
        dataControllerTitle: "3. Responsable du traitement",
        dataControllerContent: "Rally Technologies LLC agit en tant que seul responsable du traitement de toutes les informations collectées dans le cadre de la vente de jetons RallyPoint, y compris l'intégration, la validation des parrainages et les communications relatives à la vente.",
        personalDataTitle: "4. Données personnelles que nous collectons",
        personalDataIntro: "Nous collectons le minimum d'informations nécessaires à la gestion de la vente :",
        personalDataItems: [
          "Adresse e-mail",
          "Numéro de téléphone portable"
        ],
        noAdditionalData: "Nous ne demandons pas de pièce d'identité officielle, d'informations sur l'origine des fonds ou de détails sur les comptes financiers."
      }
    },
    cookiesSection: {
      title: "Politique en matière de cookies",
      subheading: "Politique en matière de cookies",
      content: {
        introduction: "La présente politique en matière de cookies explique comment Rally Technologies LLC (« Rally », « nous », « notre » ou « nos ») utilise des cookies et des technologies similaires lorsque vous visitez des sites web associés à la vente publique de jetons RallyPoint. Cela inclut le domaine principal et tous les sous-domaines associés ou les pages de renvoi liées à la vente de jetons.",
        privacyCommitment: "Nous nous engageons à protéger votre vie privée et à faire preuve de transparence quant à la manière dont nous collectons et utilisons les données.",
        cookiesDefinitionTitle: "1. Que sont les cookies ?",
        cookiesDefinition: "Les cookies sont de petits fichiers texte stockés sur votre appareil lorsque vous visitez un site web. Ils prennent en charge les fonctions essentielles du site, mémorisent les préférences des utilisateurs et collectent des données analytiques. Certains cookies sont placés par Rally (cookies propriétaires), tandis que d'autres proviennent de services tiers que nous utilisons (cookies tiers).",
        cookieTypesTitle: "2. Types de cookies que nous utilisons",
        cookieTable: {
          headers: {
            category: "Catégorie",
            purpose: "Finalité",
            lifespan: "Durée de vie type",
            example: "Exemple de cookie"
          },
          rows: [
            {
              category: "Strictement nécessaires",
              purpose: "Activer la sécurité du site, la gestion des sessions et le suivi des références.",
              lifespan: "Session ou jusqu'à 30 jours",
              example: "__secure_session"
            },
            {
              category: "Performance et analyse",
              purpose: "Mesurer l'utilisation du site et améliorer ses performances.",
              lifespan: "1 jour à 14 mois",
              example: "_ga, _gid"
            },
            {
              category: "Fonctionnalité",
              purpose: "Stocker les préférences de l'utilisateur telles que la langue ou les codes de référence.",
              lifespan: "Jusqu'à 6 mois",
              example: "site_lang"
            }
          ]
        },
        tableUpdateNote: "Ce tableau peut être mis à jour à mesure que de nouveaux cookies sont introduits.",
        fingerprintingTitle: "3. Empreinte digitale de l'appareil",
        fingerprintingIntro: "Nous pouvons utiliser des technologies d'empreinte digitale du navigateur (telles que FingerprintJS) pour générer des identifiants pseudonymes à des fins de prévention de la fraude. Ces identifiants permettent de :",
        fingerprintingItems: [
          "Détecter les inscriptions en double ou automatisées sur le portefeuille",
          "Empêcher la manipulation des programmes de parrainage ou de récompenses",
          "Limiter les abus lors de la vente de jetons"
        ],
        fingerprintingStorage: "Les identifiants sont conservés pendant 30 jours maximum ou plus longtemps si nécessaire pour une enquête de sécurité. Ils ne sont pas utilisés pour établir des profils comportementaux ou diffuser des publicités ciblées.",
        consentTitle: "4. Consentement et contrôle",
        consentIntro: "Lorsque la loi l'exige, une bannière de consentement aux cookies s'affiche lors de votre première visite. Vous pouvez :",
        consentItems: [
          "Accepter tous les cookies non essentiels",
          "Refuser tous les cookies non essentiels",
          "Personnaliser vos préférences"
        ],
        consentSettings: "Vous pouvez revenir à tout moment à vos paramètres de cookies via le pied de page. Votre navigateur peut également vous permettre de gérer ou de bloquer directement les cookies. Veuillez noter que la désactivation des cookies peut nuire à certaines fonctionnalités du site.",
        googleAnalyticsOptOut: "Pour désactiver spécifiquement Google Analytics, veuillez vous rendre sur : <br /><a href=\"https://tools.google.com/dlpage/gaoptout\" class=\"text-[#FA9B51] hover:underline\">https://tools.google.com/dlpage/gaoptout</a>"
      }
    },
    disclaimerSection: {
      title: "Avis de non-responsabilité",
      subheading: "Avis de non-responsabilité",
      content: {
        introduction: "Ce site Web donne accès à des informations relatives à la vente publique de jetons RallyPoint organisée par Rally Technologies LLC (« Rally »). Le contenu présenté ici est fourni à titre informatif uniquement.",
        utilityTokenTitle: "RPT est un jeton utilitaire. Il ne s'agit pas d'un investissement.",
        utilityTokenContent: "Le jeton RallyPoint (RPT) n'est pas structuré ni proposé en tant qu'instrument financier. Il ne confère aucun droit de propriété, aucun droit à une participation aux bénéfices, aucun droit à des dividendes ni aucune forme de revenu passif. La participation à la vente de jetons ne constitue pas un investissement.",
        noFinancialAdviceTitle: "Ce site n'offre pas de conseils financiers.",
        noFinancialAdviceContent: "Aucune information contenue sur ce site web ou dans tout document associé ne doit être interprétée comme un conseil financier, juridique ou fiscal. Il est conseillé aux participants de consulter des professionnels indépendants avant de s'engager dans toute activité liée aux jetons.",
        restrictedJurisdictionsTitle: "La participation est restreinte dans certaines juridictions.",
        restrictedJurisdictionsContent: "L'accès à la vente de jetons est limité aux personnes situées dans les juridictions où une telle participation est légale. RallyPoint interdit expressément la participation des résidents de {restrictedJurisdictions}.",
        noSolicitationTitle: "Aucun élément de ce site ne constitue une sollicitation ou une offre dans une juridiction soumise à des restrictions.",
        noSolicitationContent: "Aucune partie de ce site web ne constitue une offre, une sollicitation ou une promotion de quelque nature que ce soit à l'égard des personnes situées dans des juridictions où de telles activités sont restreintes ou interdites par la loi.",
        readDocuments: "Les participants doivent lire l'intégralité du contrat de vente de jetons, de la politique de confidentialité et de la déclaration de divulgation des risques avant de contribuer. Toute participation est volontaire et soumise à une auto-certification et à des contrôles d'accès techniques.",
        asIsContent: "Les informations figurant sur ce site sont fournies « telles quelles » et peuvent être mises à jour, corrigées ou retirées à tout moment sans préavis.",
        noWarranties: "Rally ne fait aucune déclaration et n'offre aucune garantie, expresse ou implicite, quant à l'exactitude, la fiabilité ou la disponibilité du contenu.",
        noLiability: "Dans toute la mesure permise par la loi, Rally ne peut être tenu responsable de toute perte indirecte, accessoire ou consécutive résultant de l'utilisation de ce site ou de la participation à la vente de jetons.",
        forwardLooking: "Toutes les déclarations prospectives figurant sur ce site sont susceptibles d'être modifiées et les résultats réels peuvent différer sensiblement.",
        nonRefundable: "Tous les achats de jetons sont définitifs et non remboursables.",
        thirdPartyLinks: "Les liens vers des sites tiers sont fournis à titre informatif uniquement et ne constituent pas une recommandation. Rally décline toute responsabilité quant au contenu externe."
      }
    },
    tokenSaleSection: {
      title: "Contrat de vente de jetons",
      subheading: "Contrat de vente de jetons",
      content: {
        introduction: "Le présent contrat de vente de jetons (« Contrat ») est conclu entre Rally Technologies LLC (« Rally », « nous », « nous » ou « notre »), une société à responsabilité limitée constituée en vertu des lois de l'État du Nouveau-Mexique, aux États-Unis d'Amérique, et l'acheteur (« l'acheteur » ou « vous ») participant à la vente publique de jetons RallyPoint (« vente de jetons »). En participant à la vente de jetons, vous reconnaissez, comprenez et acceptez d'être légalement lié par le présent contrat et tous les documents expressément incorporés par référence.",
        rolesClarification: "« RallyPoint » désigne l'initiative de financement par jetons et les contrats intelligents associés ; « Rally » désigne la plateforme financière en cours de développement sur laquelle le jeton RallyPoint (RPT) fonctionnera comme un jeton utilitaire. RallyPoint n'est pas une entité juridique distincte.",
        tokenDescriptionTitle: "1. Description du jeton",
        tokenDescriptionContent: "Le jeton RallyPoint (« RPT ») est un jeton utilitaire émis sur la blockchain Solana. Le RPT donne à ses détenteurs accès à des fonctionnalités non essentielles de la plateforme Rally, notamment des réductions sur les frais, la participation à des fonctionnalités de visibilité du financement participatif et l'éligibilité à des programmes d'engagement des utilisateurs. Le RPT ne confère aucun droit de participation, droit de propriété ou droit à des bénéfices, dividendes, partage des revenus ou gouvernance.",
        utilityFramework: "Toutes les utilisations du RPT sont structurées conformément aux cadres reconnus pour les jetons utilitaires et ne constituent pas un produit financier.",
        deliveryTimeline: "Les RPT achetés seront livrés {deliveryPeriod}. Aucune distribution intermédiaire n'aura lieu pendant la période de vente. Toutes les conditions d'acquisition, de blocage et de bonus sont appliquées par des contrats intelligents immuables, comme détaillé dans le livre blanc.",
        deliveryPeriod: "dans les quatorze (14) jours civils suivant la fin de la phase 3 de la vente publique ou l'expiration de la période de vente de neuf mois, selon la première éventualité"
      }
    }
  },
},
    }
export function getTranslation(locale: Locale) {
  return translations[locale] || translations.en
}

export const languageNames = {
  en: "English",
  fr: "Français",
}
