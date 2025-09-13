// components/dashboard/SmartContractStatusPopup.tsx
"use client";

import React, { useState, useEffect, useMemo } from "react";
import { X, ExternalLink, Heart, Zap, Copy, Check, QrCode } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { dashboardTranslations, type DashboardLanguage } from "@/lib/dashboard-translations";
import { DONATION_TIERS, DONATION_WALLET, validateDonationAmount } from "@/lib/crypto-donation-config";
import { useWalletConnection } from "@/hooks/use-wallet-connection";
import { toast } from "sonner";

interface SmartContractStatusPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onAcknowledge?: () => void;
  onDonate?: (amount: number) => void;
  showOnFirstLogin?: boolean;
}

type Tier = {
  id: string;
  amount: number;
  emoji?: string;
  label: string;
  color?: string;
};

const COLOR_PALETTE = [
  "from-amber-500 to-orange-600",
  "from-blue-500 to-purple-600",
  "from-pink-500 to-rose-600",
  "from-green-500 to-emerald-600",
  "from-cyan-500 to-blue-600",
];

const SmartContractStatusPopup: React.FC<SmartContractStatusPopupProps> = ({
  isOpen,
  onClose,
  onAcknowledge,
  onDonate,
  showOnFirstLogin = false,
}) => {
  // hooks first
  const { locale } = useLanguage();
  useWalletConnection(); // reserved for future on-chain flows

  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [copiedAddress, setCopiedAddress] = useState(false);

  // translations
  const t = useMemo(() => {
    try {
      return dashboardTranslations[locale as DashboardLanguage] || dashboardTranslations.en;
    } catch {
      return dashboardTranslations.en;
    }
  }, [locale]);

  // donation tiers: prefer translations (support.options), then fallback to config
  const donationTiers: Tier[] = useMemo(() => {
    try {
      const tx = t?.smartContractPopup?.support;
      const opts = Array.isArray(tx?.options) ? tx!.options : null;

      // 1) translations supply amount/label/emoji
      if (opts && opts.length > 0) {
        return opts.map((opt: any, idx: number) => ({
          id: opt.id ?? `tier_${idx}`,
          amount: Number(opt.amount) || Number(DONATION_TIERS?.[idx]?.amount) || 5,
          emoji: opt.emoji,
          label: String(opt.label ?? DONATION_TIERS?.[idx]?.label ?? "Support"),
          color: String(opt.color ?? COLOR_PALETTE[idx % COLOR_PALETTE.length]),
        }));
      }

      // 2) fallback to config
      if (Array.isArray(DONATION_TIERS) && DONATION_TIERS.length > 0) {
        return DONATION_TIERS.map((d, idx) => ({
          id: d.id,
          amount: d.amount,
          emoji: (d as any).emoji,
          label: d.label,
          color: (d as any).color ?? COLOR_PALETTE[idx % COLOR_PALETTE.length],
        }));
      }
    } catch (e) {
      console.warn("Donation tiers build failed, using minimal fallback:", e);
    }

    // 3) last resort
    return [{ id: "support", amount: 10, emoji: "💖", label: "Support", color: COLOR_PALETTE[0] }];
  }, [t]);

  // donation wallet
  const donationWallet = useMemo(() => {
    try {
      return DONATION_WALLET || "";
    } catch {
      return "";
    }
  }, []);

  // first-login auto close if acknowledged
  useEffect(() => {
    if (showOnFirstLogin && isOpen) {
      try {
        const hasAcknowledged = localStorage.getItem("smart-contract-popup-acknowledged");
        if (hasAcknowledged) onClose();
      } catch {
        // ignore
      }
    }
  }, [isOpen, showOnFirstLogin, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    try {
      onAcknowledge?.();
      onClose();
    } catch {
      onClose();
    }
  };

  const handleDonationSelect = (tierId: string, amount: number) => {
    try {
      setSelectedTier(tierId);
      setCustomAmount(amount.toString());
      onDonate?.(amount);
    } catch (error) {
      console.error("Error selecting donation:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  const copyDonationAddress = async (address: string, networkName: string) => {
    try {
      if (!address) {
        toast.error(`${networkName} address not available yet`);
        return;
      }
      await navigator.clipboard.writeText(address);
      setCopiedAddress(true);
      toast.success(`${networkName} address copied to clipboard!`);
      setTimeout(() => setCopiedAddress(false), 3000);
    } catch (err) {
      console.error("Failed to copy address:", err);
      toast.error("Failed to copy address");
    }
  };

  const handleCustomDonation = () => {
    try {
      const amount = parseFloat(customAmount);
      const validation = validateDonationAmount(amount);
      if (!validation.valid) {
        toast.error(validation.error || "Invalid donation amount");
        return;
      }
      onDonate?.(amount);
    } catch (error) {
      console.error("Error processing custom donation:", error);
      toast.error("Invalid amount entered");
    }
  };

  const saveAcknowledgment = () => {
    try {
      if (showOnFirstLogin) {
        localStorage.setItem("smart-contract-popup-acknowledged", "true");
      }
      handleClose();
    } catch {
      handleClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="relative max-w-md w-full max-h-[90vh] overflow-hidden bg-gradient-to-br from-gray-900 via-gray-900 to-black border border-gray-700 rounded-xl shadow-2xl">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white transition-colors z-10 p-1"
          aria-label="Close popup"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="p-5 text-center border-b border-gray-700">
          <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center animate-pulse">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold text-white mb-1 font-syne">{t.smartContractPopup.title}</h2>
          <p className="text-gray-400 text-sm">{t.smartContractPopup.subtitle}</p>
        </div>

        {/* Main Content */}
        <div className="p-4 space-y-3 max-h-[70vh] overflow-y-auto">
          {/* Status Message */}
          <div className="text-center space-y-2">
            <p className="text-gray-300 leading-relaxed text-sm">
              {t.smartContractPopup.greeting} {t.smartContractPopup.statusMessage}{" "}
              <span className="text-orange-400 font-semibold">{t.smartContractPopup.rptNotAvailable}</span>{" "}
              {t.smartContractPopup.atThisMoment}
            </p>
            {t.smartContractPopup.updatePromise && (
              <p className="text-gray-300 text-sm">{t.smartContractPopup.updatePromise}</p>
            )}
          </div>

          {/* Suggestions Box */}
          <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
            <p className="text-sm text-gray-300 mb-2 font-medium">{t.smartContractPopup.whileYouWait}</p>
            <div className="space-y-1">
              {t.smartContractPopup.suggestions?.map((suggestion: string, index: number) => (
                <div key={index} className="flex items-center text-sm text-gray-300">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2 flex-shrink-0"></span>
                  {suggestion}
                </div>
              ))}
            </div>
          </div>

          {/* Donation Section */}
          <div className="border-t border-gray-700 pt-3">
            <div className="text-center mb-3">
              <h3 className="text-base font-semibold text-white mb-1">
                {t.smartContractPopup.support.title}
              </h3>
              <p className="text-gray-300 text-sm">
                {t.smartContractPopup.support.subtitle}
              </p>
            </div>

            {/* Donation Tiers */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              {donationTiers.map((tier) => {
                const isSelected = selectedTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    onClick={() => handleDonationSelect(tier.id, tier.amount)}
                    className={`relative p-2 rounded-lg bg-gradient-to-br ${tier.color ?? "from-gray-600 to-gray-700"} hover:scale-105 transition-all duration-200 group overflow-hidden ${
                      isSelected ? "ring-2 ring-white ring-opacity-50" : ""
                    }`}
                  >
                    <div className="relative z-10">
                      <div className="text-base mb-1">{tier.emoji ?? "💠"}</div>
                      <div className="text-white font-bold text-sm">${tier.amount}</div>
                      <div className="text-white/90 text-xs leading-tight">{tier.label}</div>
                    </div>
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                  </button>
                );
              })}
            </div>

            {/* Custom Amount */}
            <div className="space-y-2">
              <div className="flex space-x-2">
                <div className="flex-1 relative">
                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400">$</span>
                  <input
                    type="number"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder={t.smartContractPopup.support.customAmount}
                    className="w-full pl-6 pr-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-orange-500 focus:outline-none transition-colors text-sm"
                    min="1"
                    max="10000"
                    step="0.01"
                  />
                </div>
                <button
                  onClick={handleCustomDonation}
                  disabled={!customAmount || parseFloat(customAmount) <= 0}
                  className="px-3 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center space-x-1 text-sm"
                >
                  <Heart size={14} />
                  <span>Send</span>
                </button>
              </div>

              {/* Fallback addresses */}
              <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
                <h4 className="text-white font-semibold mb-2 flex items-center text-sm">
                  <QrCode className="w-4 h-4 mr-1 text-orange-400" />
                  Or copy an address
                </h4>
                <div className="space-y-2">
                  {(
                    [
                      { label: "Solana", addr: donationWallet },
                    ] as const
                  ).map((n) => (
                    <div key={n.label} className="bg-gray-900 rounded p-2 border border-gray-600">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-gray-300">{n.label}</span>
                        <button
                          onClick={() => copyDonationAddress(n.addr as string, n.label)}
                          className="p-1 hover:bg-gray-700 rounded transition-colors"
                          disabled={!n.addr}
                        >
                          {copiedAddress ? <Check size={12} className="text-green-400" /> : <Copy size={12} className="text-gray-400" />}
                        </button>
                      </div>
                      <code className="text-xs text-gray-300 font-mono break-all block">{(n.addr as string) || "Coming soon..."}</code>
                    </div>
                  ))}
                </div>
                <div className="text-xs text-gray-400 mt-2 space-y-1">
                  <p>• Send equivalent USD value in any crypto above</p>
                  <p>• Double-check address before sending</p>
                  <p>• Your support accelerates development!</p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-2 pt-2 border-t border-gray-700">
            <button
              onClick={saveAcknowledgment}
              className="flex-1 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors duration-200 font-medium text-sm"
            >
              {showOnFirstLogin ? t.smartContractPopup.actions.acknowledge : t.smartContractPopup.actions.gotIt}
            </button>
            <button
              onClick={() => {
                try {
                  window.open("/dashboard/referrals", "_blank");
                } catch (error) {
                  console.error("Error opening referral page:", error);
                  toast.error("Could not open referral page");
                }
              }}
              className="flex-1 px-3 py-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white rounded-lg transition-all duration-200 flex items-center justify-center space-x-1 font-medium text-sm"
            >
              <Heart size={14} />
              <span>Refer Friends</span>
              <ExternalLink size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartContractStatusPopup;
