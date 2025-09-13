"use client";

import type React from "react";
import { useEffect, useState, useTransition } from "react";
import {
  QrCode,
  Download,
  Wallet,
  Shield,
  UserIcon,
  Globe,
  Save,
} from "lucide-react";
import DashboardLayout from "@/components/dashboard/layout";
import WalletButton from "@/components/dashboard/connect-wallet-button";
import { useLanguage } from "@/contexts/language-context";
import { useWalletConnection } from "@/hooks/use-wallet-connection";
import { type Locale, locales, languageNames } from "@/lib/i18n";
import {
  getUserSettingsData,
  updateUserSettings,
} from "@/actions/settingsAction";
import { getReferralData, generateAndSaveReferralId } from "@/actions/refferalAction"; // Import referral actions
import type { User } from "better-auth";
import type { User as PrismaUser } from "@/types/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { extractReferralCode } from "@/lib/utils"; // Import utility to extract referral code

type SettingsClientProps = {
  user: User;
  initialSettingsData: PrismaUser | null;
  initialWalletAddress?: string;
};

export default function SettingsClient({
  user,
  initialSettingsData,
  initialWalletAddress,
}: SettingsClientProps) {
  const { t, locale, setLocale } = useLanguage();
  const {
    isWalletConnected,
    walletAddress,
    connecting,
    handleDisconnectWallet,
  } = useWalletConnection(initialWalletAddress);

  const [isPending, startTransition] = useTransition();
  const [isLoading, setIsLoading] = useState(!initialSettingsData);
  const [isGenerating, setIsGenerating] = useState(false); // State for generating referral code
  const [referralUrl, setReferralUrl] = useState(
    initialSettingsData?.referralCode
      ? `https://rallypointtoken.com/auth/signup?refid=${initialSettingsData.referralCode}`
      : "",
  );
  const [referralCode, setReferralCode] = useState(
    initialSettingsData?.referralCode || "",
  );
  const [email, setEmail] = useState(initialSettingsData?.email || "");
  const [showQRCode, setShowQRCode] = useState(false);
  const [name, setName] = useState(initialSettingsData?.name || "");
  // const [phone, setPhone] = useState(initialSettingsData?.phone || "");
  const [saveMessage, setSaveMessage] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [error, setError] = useState<string | null>(null); // State for referral errors

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      try {
        const data = await getUserSettingsData(user.id);
        setEmail(data.email);
        setName(data.name || "");
        // setPhone(data.phone || "");

        // Check if referral code exists
        if (!data.referralCode) {
          // Generate referral code if none exists
          setIsGenerating(true);
          const response = await generateAndSaveReferralId();
          if (!response.success) {
            setError(response.error || "Failed to generate referral code");
            setIsGenerating(false);
            setIsLoading(false);
            return;
          }
          const referralResponse = await getReferralData();
          setIsGenerating(false);
          if (!referralResponse.success || !referralResponse.data) {
            setError(referralResponse.error || "Failed to load referral data");
            setIsLoading(false);
            return;
          }
          setReferralCode(extractReferralCode(referralResponse.data.referralLink || ""));
          setReferralUrl(referralResponse.data.referralLink);
        } else {
          setReferralCode(data.referralCode);
          setReferralUrl(
            `https://rallypointtoken.com/auth/signup?refid=${data.referralCode}`,
          );
        }
        setIsLoading(false);
      } catch (err) {
        console.error("Error fetching settings or referral data:", err);
        setError("An unexpected error occurred");
        setIsLoading(false);
        setIsGenerating(false);
      }
    }

    if (initialSettingsData) {
      setEmail(initialSettingsData.email);
      setName(initialSettingsData.name || "");
      // setPhone(initialSettingsData.phone || "");
      if (!initialSettingsData.referralCode) {
        // Generate referral code if none exists in initial data
        fetchData();
      } else {
        setReferralCode(initialSettingsData.referralCode);
        setReferralUrl(
          `https://rallypointtoken.com/auth/signup?refid=${initialSettingsData.referralCode}`,
        );
        setIsLoading(false);
      }
    } else {
      fetchData();
    }
  }, [initialSettingsData, user.id]);

  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) {
      return "Email is required";
    }
    if (!emailRegex.test(value)) {
      return "Please enter a valid email address";
    }
    return "";
  };

  // const validatePhone = (value: string) => {
  //   const phoneRegex = /^\d{1,13}$/;
  //   if (value && !phoneRegex.test(value)) {
  //     return "Phone number must contain only numbers and be up to 13 digits";
  //   }
  //   return "";
  // };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError(validateEmail(value));
  };

  // const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const value = e.target.value;
  //   // setPhone(value);
  //   setPhoneError(validatePhone(value));
  // };

  const handleFormSubmit = async (formData: FormData) => {
    const emailValue = formData.get("email") as string;
    const phoneValue = formData.get("phone") as string;

    const emailValidation = validateEmail(emailValue);
    // const phoneValidation = validatePhone(phoneValue);

    if (emailValidation ) {
      setEmailError(emailValidation);
      // setPhoneError(phoneValidation);
      setSaveMessage({
        type: "error",
        message: "Please correct the errors in the form",
      });
      setTimeout(() => setSaveMessage(null), 5000);
      return;
    }

    startTransition(async () => {
      try {
        const result = await updateUserSettings(formData);
        setSaveMessage({
          type: "success",
          message: "Settings updated successfully!",
        });
        setTimeout(() => setSaveMessage(null), 3000);
      } catch (error) {
        console.error("Error updating settings:", error);
        setSaveMessage({
          type: "error",
          message: "Failed to update settings. Please try again.",
        });
        setTimeout(() => setSaveMessage(null), 5000);
      }
    });
  };

  // const handleLanguageChange = (value: string) => {
  //   const newLocale = value as Locale;
  //   setLocale(newLocale);
  // };

  const generateQRCode = () => {
    if (typeof window !== "undefined") {
      const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
        referralUrl,
      )}`;

      const link = document.createElement("a");
      link.href = qrCodeUrl;
      link.download = "rally-point-referral-qr.png";
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (isLoading || connecting || isGenerating) {
    return (
      <DashboardLayout activeTab="settings" user={user}>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="w-16 h-16 border-4 border-[#FA9B51] border-t-transparent rounded-full animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  if (error && !referralCode) {
    return (
      <DashboardLayout activeTab="settings" user={user}>
        <div className="p-6">
          <Alert className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
          <div className="flex justify-center">
            <Button
              onClick={async () => {
                setIsGenerating(true);
                setError(null);
                try {
                  const response = await generateAndSaveReferralId();
                  if (!response.success) {
                    setError(response.error || "Failed to generate referral code");
                    setIsGenerating(false);
                    return;
                  }
                  const referralResponse = await getReferralData();
                  setIsGenerating(false);
                  if (!referralResponse.success || !referralResponse.data) {
                    setError(referralResponse.error || "Failed to load referral data");
                    return;
                  }
                  setReferralCode(extractReferralCode(referralResponse.data.referralLink || ""));
                  setReferralUrl(referralResponse.data.referralLink);
                } catch (err) {
                  console.error("Error generating referral code:", err);
                  setError("An unexpected error occurred");
                  setIsGenerating(false);
                }
              }}
              disabled={isGenerating}
              className="bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] hover:from-[#FF8A3D] hover:to-[#FA9B51] text-white px-6 py-3 rounded-md text-sm font-medium flex items-center"
            >
              {isGenerating ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              ) : null}
              {isGenerating ? "Generating..." : "Generate Referral Code"}
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activeTab="settings" user={user}>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2">
            {t.settings?.title || "Settings"}
          </h1>
          <p className="text-gray-400">
            {t.settings?.subtitle ||
              "Manage your account settings and preferences"}
          </p>
        </div>

        {saveMessage && (
          <Alert
            className={`mb-6 p-4 rounded-lg ${
              saveMessage.type === "success"
                ? "bg-green-500/20 border border-green-500/30 text-green-400"
                : "bg-red-500/20 border border-red-500/30 text-red-400"
            }`}
          >
            <AlertDescription>{saveMessage.message}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 gap-8 max-w-6xl">
          {/* Account Settings Card */}
          <Card className="bg-gradient-to-br from-[#1A1D2E]/80 to-[#000000]/80 backdrop-blur-md border border-[#323232]/50 rounded-lg overflow-hidden">
            <CardHeader className="border-b border-[#323232]/50 bg-gradient-to-r from-[#FA9B51]/10 to-[#3B82F6]/10">
              <div className="flex items-center">
                <UserIcon className="w-6 h-6 text-[#FA9B51] mr-3" />
                <CardTitle className="text-xl font-bold text-white">
                  {t.settings?.accountSettings || "Account Settings"}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <form action={handleFormSubmit}>
                <input type="hidden" name="userId" value={user.id} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Field */}
                  <div>
                    <Label className="block text-sm font-medium text-gray-300 mb-2">
                      Name
                    </Label>
                    <Input
                      type="text"
                      name="name"
                      defaultValue={name}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-[#171616]/80 backdrop-blur-sm border border-[#323232]/50 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-[#FA9B51]/50 focus:border-[#FA9B51] transition-all duration-300"
                    />
                  </div>
                  {/* Email Field */}
                  <div>
                    <Label className="block text-sm font-medium text-gray-300 mb-2">
                      {t.settings?.email || "Email"}
                    </Label>
                    <Input
                      type="email"
                      name="email"
                      value={email}
                      disabled
                      onChange={handleEmailChange}
                      required
                      className={`w-full px-4 py-3 bg-[#171616]/80 backdrop-blur-sm border ${
                        emailError ? "border-red-500/50" : "border-[#323232]/50"
                      } rounded-md text-white focus:outline-none focus:ring-2 focus:ring-[#FA9B51]/50 focus:border-[#FA9B51] transition-all duration-300`}
                    />
                    {emailError && (
                      <p className="mt-1 text-sm text-red-400">{emailError}</p>
                    )}
                  </div>
                </div>

                {/* Referral Section */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="block text-sm font-medium text-gray-300 mb-2">
                      Referral Code
                    </Label>
                    <Input
                      type="text"
                      value={referralCode as string}
                      disabled
                      className="w-4/5 px-4 py-3 bg-[#171616]/60 border border-[#323232]/50 rounded-md text-gray-400 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-gray-300 mb-2">
                      {t.settings?.referralUrl || "Referral URL"}
                    </Label>
                    <div className="flex">
                      <Input
                        type="text"
                        value={referralUrl}
                        readOnly
                        className="flex-1 px-4 py-3 bg-[#171616]/80 border border-[#323232]/50 rounded-l-md text-white focus:outline-none"
                      />
                      <Button
                        type="button"
                        onClick={() => setShowQRCode(!showQRCode)}
                        className="px-4 py-3 bg-[#171616]/80 border-t border-r border-b border-[#323232]/50 text-gray-400 hover:text-[#FA9B51] rounded-r-md transition-colors"
                        title={t.referrals?.generateQR || "Generate QR"}
                      >
                        <QrCode size={20} />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* QR Code Preview */}
                {showQRCode && (
                  <div className="mt-6 flex flex-col items-center p-6 bg-white rounded-lg">
                    <div className="mb-4">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
                          referralUrl,
                        )}`}
                        alt="Referral QR Code"
                        className="border border-gray-300 rounded"
                      />
                    </div>
                    <Button
                      type="button"
                      onClick={generateQRCode}
                      className="flex items-center gap-2 bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] hover:from-[#FF8A3D] hover:to-[#FA9B51] text-white px-4 py-2 rounded-md transition-all duration-300"
                    >
                      <Download size={16} />
                      {t.referrals?.downloadQR || "Download QR"}
                    </Button>
                  </div>
                )}

                {/* Save Button */}
                <div className="mt-8">
                  <Button
                    type="submit"
                    disabled={isPending || !!emailError || !!phoneError}
                    className="bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] hover:from-[#FF8A3D] hover:to-[#FA9B51] text-black px-6 py-3 rounded-md font-medium shadow-lg shadow-[#FA9B51]/25 transition-all duration-300 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {isPending ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Wallet Connection Card */}
          <Card className="bg-gradient-to-br from-[#1A1D2E]/80 to-[#000000]/80 backdrop-blur-md border border-[#323232]/50 rounded-lg overflow-hidden">
            <CardHeader className="border-b border-[#323232]/50 bg-gradient-to-r from-[#3B82F6]/10 to-[#10B981]/10">
              <div className="flex items-center">
                <Wallet className="w-6 h-6 text-[#3B82F6] mr-3" />
                <CardTitle className="text-xl font-bold text-white">
                  {t.settings?.wallet || "Wallet"}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              {isWalletConnected ? (
                <Card className="bg-[#171616]/80 border border-[#323232]/50 rounded-lg">
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-300">
                        Connected Wallet
                      </Label>
                      <p className="text-[#FA9B51] font-mono mt-1 break-all">
                        {walletAddress}
                      </p>
                    </div>
                    <div className="flex justify-end">
                      <Button
                        onClick={handleDisconnectWallet}
                        className="bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] hover:from-[#FF8A3D] hover:to-[#FA9B51] text-black px-4 py-2 rounded-md font-medium shadow-lg shadow-[#FA9B51]/25 transition-all duration-300"
                      >
                        Disconnect Wallet
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="text-center py-12">
                  <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400 mb-6 text-lg">
                    {t.settings?.noWallet || "No wallet connected"}
                  </p>
                  <WalletButton />
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}