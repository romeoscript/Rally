    "use client"
    import { useState, useEffect } from "react"
    import { motion } from "framer-motion"
    import { Button } from "@/components/ui/button"
    import { AlertCircle, Linkedin, Twitter, Send, Youtube, Users, Globe } from "lucide-react"
    import Image from "next/image"
    import { useRouter } from "next/navigation"
    import { checkBlockedCountry } from "@/actions/geoBlockAction"

    // Pre-defined positions to avoid hydration mismatch
    const particlePositions = [
    { left: 10, top: 20 },
    { left: 80, top: 15 },
    { left: 25, top: 70 },
    { left: 90, top: 60 },
    { left: 15, top: 45 },
    { left: 70, top: 30 },
    { left: 40, top: 80 },
    { left: 60, top: 10 },
    { left: 30, top: 90 },
    { left: 85, top: 40 },
    { left: 5, top: 65 },
    { left: 95, top: 25 },
    { left: 50, top: 5 },
    { left: 20, top: 85 },
    { left: 75, top: 55 },
    { left: 35, top: 35 },
    { left: 65, top: 75 },
    { left: 45, top: 50 },
    { left: 55, top: 95 },
    { left: 12, top: 12 },
    ]

    export default function ServiceUnavailablePage() {


    const [isMounted, setIsMounted] = useState(false);
    const router = useRouter();


    const socialLinks = [
        { icon: Linkedin, href: "https://www.linkedin.com/company/rallyexchange/", label: "LinkedIn" },
        { icon: Twitter, href: "https://twitter.com/Rallybt", label: "Twitter" },
        { icon: Send, href: "https://t.me/RallyEnglish", label: "Telegram" },
        { icon: Youtube, href: "https://youtube.com/@rallyexchange?si=om1zwqa6DMmXyfSC", label: "YouTube" },
        { icon: Users, href: "https://bsky.app/profile/rallyexchange.bsky.social", label: "Bluesky" },
    ]

    return (
        <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center font-plex">
        {/* Sunset Light from Top Right Corner */}
        <div className="absolute inset-0">
            <div
            className="absolute top-0 right-0 w-full h-full opacity-20"
            style={{
                background: `
                radial-gradient(ellipse 800px 600px at 100% 0%, 
                    rgba(250, 155, 81, 0.4) 0%, 
                    rgba(255, 140, 0, 0.3) 25%, 
                    rgba(255, 69, 0, 0.2) 50%, 
                    transparent 70%
                )
                `,
            }}
            />
        </div>

        {/* Enhanced Grid Background Pattern */}
        <div className="absolute inset-0 opacity-[0.08]">
            <div
            className="w-full h-full"
            style={{
                backgroundImage: `
                linear-gradient(rgba(250, 155, 81, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(250, 155, 81, 0.3) 1px, transparent 1px)
                `,
                backgroundSize: "40px 40px",
            }}
            />
        </div>

        {/* Additional Grid Overlay for More Visibility */}
        <div className="absolute inset-0 opacity-[0.05]">
            <div
            className="w-full h-full"
            style={{
                backgroundImage: `
                linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
                `,
                backgroundSize: "80px 80px",
            }}
            />
        </div>

        {/* Animated Background Elements - Only render after mount */}
        {isMounted && (
            <div className="absolute inset-0">
            {/* Floating Particles with predefined positions */}
            {particlePositions.map((position, i) => (
                <motion.div
                key={i}
                className="absolute w-1 h-1 bg-orange rounded-full opacity-60"
                animate={{
                    x: [0, (i % 2 === 0 ? 1 : -1) * 30],
                    y: [0, (i % 3 === 0 ? 1 : -1) * 30],
                    opacity: [0.6, 0.2, 0.6],
                }}
                transition={{
                    duration: 2 + (i % 3),
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "reverse",
                    delay: i * 0.1,
                }}
                style={{
                    left: `${position.left}%`,
                    top: `${position.top}%`,
                }}
                />
            ))}

            {/* Gradient Orbs */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10"
                style={{
                background: `radial-gradient(circle, #FA9B51 0%, transparent 70%)`,
                }}
                animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1],
                }}
                transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                }}
            />

            <motion.div
                className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10"
                style={{
                background: `radial-gradient(circle, #FA9B51 0%, transparent 70%)`,
                }}
                animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.2, 0.1, 0.2],
                }}
                transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                }}
            />

            {/* Light Rays */}
            <motion.div
                className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-orange via-transparent to-transparent opacity-20"
                animate={{
                opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                }}
            />
            </div>
        )}

        {/* Main Content */}
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 w-full max-w-md mx-auto px-6"
        >
            {/* Logo/Icon */}
            <motion.div
            className="text-center mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            >
            <motion.div
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-inputFill border border-strokeBox mb-6"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <Image 
                  src="/rt-logo.svg" 
                  alt="RallyPoint Logo" 
                  width={48} 
                  height={48} 
                  className="w-12 h-12" 
                  unoptimized
                  style={{ width: '48px', height: '48px' }}
                />
            </motion.div>
            </motion.div>

            {/* Service Unavailable Message */}
            <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            >
            {/* Alert Icon */}
            <motion.div
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 mb-6"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
            >
                <AlertCircle className="w-8 h-8 text-red-400" />
            </motion.div>

            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">Service Not Available</h1>

            <motion.div
                className="space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
            >
                <p className="text-gray-400 text-lg">
                We're sorry, but{" "}
                <motion.span
                    className="text-orange font-semibold"
                    animate={{
                    textShadow: ["0 0 10px #FA9B51", "0 0 20px #FA9B51", "0 0 10px #FA9B51"],
                    }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                    RallyPoint
                </motion.span>{" "}
                is not currently available in your country.
                </p>
            </motion.div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
            className="space-y-4 mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, duration: 0.5 }}
            >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                onClick={() => window.location.reload()}
                className="w-full h-12 bg-inputFill hover:bg-inputFill/80 text-white border border-strokeBox font-semibold text-base relative overflow-hidden group"
                >
                <Globe className="w-5 h-5 mr-2" />
                Check Again
                {/* Button Shine Effect */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full"
                    transition={{ duration: 0.6 }}
                />
                </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                onClick={() => window.history.back()}
                variant="outline"
                className="w-full h-12 bg-transparent hover:bg-orange/10 text-orange border-orange font-semibold text-base"
                >
                Go Back
                </Button>
            </motion.div>
            </motion.div>

            {/* Additional Info */}
            <motion.div
            className="text-center mb-8 p-4 bg-inputFill/30 border border-strokeBox rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            >
            <h3 className="text-white font-semibold mb-2">Need Help?</h3>
            <p className="text-gray-400 text-sm">
                If you believe this is an error or have questions about availability in your region, please contact our
                support team.
            </p>
            </motion.div>

            {/* Social Media Links */}
            <motion.div
            className="flex justify-center gap-4 flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            >
            {socialLinks.map((social, index) => (
                <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-inputFill border border-strokeBox rounded-full flex items-center justify-center text-gray-400 hover:text-orange hover:border-orange transition-colors"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.7 + index * 0.1 }}
                >
                <social.icon className="w-4 h-4" />
                </motion.a>
            ))}
            </motion.div>
        </motion.div>
        </div>
    )
}