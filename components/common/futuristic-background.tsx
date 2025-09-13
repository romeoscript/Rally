// "use client"

// import { motion } from "framer-motion"
// import { useEffect, useState } from "react"

// export function FuturisticBackground() {
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
//   const [windowSize, setWindowSize] = useState({ width: 1920, height: 1080 })

//   useEffect(() => {
//     // Set initial window size
//     if (typeof window !== "undefined") {
//       setWindowSize({ width: window.innerWidth, height: window.innerHeight })

//       const handleMouseMove = (e: MouseEvent) => {
//         setMousePosition({ x: e.clientX, y: e.clientY })
//       }

//       const handleResize = () => {
//         setWindowSize({ width: window.innerWidth, height: window.innerHeight })
//       }

//       window.addEventListener("mousemove", handleMouseMove)
//       window.addEventListener("resize", handleResize)

//       return () => {
//         window.removeEventListener("mousemove", handleMouseMove)
//         window.removeEventListener("resize", handleResize)
//       }
//     }
//   }, [])

//   return (
//     <div className="fixed inset-0 overflow-hidden pointer-events-none">
//       {/* Animated gradient background */}
//       <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#000000] to-[#1a1a2e]" />

//       {/* Floating particles */}
//       {Array.from({ length: 50 }).map((_, i) => (
//         <motion.div
//           key={i}
//           className="absolute w-1 h-1 bg-white rounded-full opacity-30"
//           initial={{
//             x: Math.random() * windowSize.width,
//             y: Math.random() * windowSize.height,
//           }}
//           animate={{
//             y: [null, Math.random() * windowSize.height],
//             opacity: [0.3, 0.8, 0.3],
//           }}
//           transition={{
//             duration: Math.random() * 10 + 10,
//             repeat: Number.POSITIVE_INFINITY,
//             ease: "linear",
//           }}
//         />
//       ))}

//       {/* Glowing orbs */}
//       <motion.div
//         className="absolute w-96 h-96 rounded-full opacity-20"
//         style={{
//           background: "radial-gradient(circle, #FA9B51 0%, transparent 70%)",
//           x: mousePosition.x * 0.02,
//           y: mousePosition.y * 0.02,
//         }}
//         animate={{
//           scale: [1, 1.2, 1],
//           opacity: [0.1, 0.3, 0.1],
//         }}
//         transition={{
//           duration: 8,
//           repeat: Number.POSITIVE_INFINITY,
//           ease: "easeInOut",
//         }}
//       />

//       <motion.div
//         className="absolute w-64 h-64 rounded-full opacity-15 top-1/4 right-1/4"
//         style={{
//           background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)",
//         }}
//         animate={{
//           scale: [1.2, 1, 1.2],
//           opacity: [0.1, 0.25, 0.1],
//         }}
//         transition={{
//           duration: 6,
//           repeat: Number.POSITIVE_INFINITY,
//           ease: "easeInOut",
//         }}
//       />

//       {/* Geometric shapes */}
//       <motion.div
//         className="absolute top-20 right-20"
//         animate={{
//           rotate: 360,
//         }}
//         transition={{
//           duration: 20,
//           repeat: Number.POSITIVE_INFINITY,
//           ease: "linear",
//         }}
//       >
//         <svg width="100" height="100" viewBox="0 0 100 100" className="opacity-20">
//           <polygon points="50,10 90,30 90,70 50,90 10,70 10,30" fill="none" stroke="#FA9B51" strokeWidth="2" />
//           <polygon points="50,25 75,35 75,65 50,75 25,65 25,35" fill="none" stroke="#3B82F6" strokeWidth="1" />
//         </svg>
//       </motion.div>

//       <motion.div
//         className="absolute bottom-20 left-20"
//         animate={{
//           rotate: -360,
//           y: [-10, 10, -10],
//         }}
//         transition={{
//           rotate: { duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
//           y: { duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
//         }}
//       >
//         <svg width="80" height="80" viewBox="0 0 80 80" className="opacity-25">
//           <circle cx="40" cy="40" r="30" fill="none" stroke="#FA9B51" strokeWidth="2" />
//           <circle cx="40" cy="40" r="20" fill="none" stroke="#3B82F6" strokeWidth="1" />
//           <circle cx="40" cy="40" r="10" fill="none" stroke="#10B981" strokeWidth="1" />
//         </svg>
//       </motion.div>

//       {/* Grid pattern */}
//       <div className="absolute inset-0 opacity-5">
//         <svg width="100%" height="100%">
//           <defs>
//             <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
//               <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#FA9B51" strokeWidth="1" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#grid)" />
//         </svg>
//       </div>

//       {/* Floating 3D elements */}
//       <motion.div
//         className="absolute top-1/3 left-1/4"
//         animate={{
//           y: [-20, 20, -20],
//           rotateY: [0, 180, 360],
//         }}
//         transition={{
//           duration: 8,
//           repeat: Number.POSITIVE_INFINITY,
//           ease: "easeInOut",
//         }}
//       >
//         <div className="w-16 h-16 bg-gradient-to-br from-[#FA9B51] to-[#3B82F6] opacity-30 transform rotate-45 rounded-lg" />
//       </motion.div>

//       <motion.div
//         className="absolute top-2/3 right-1/3"
//         animate={{
//           x: [-15, 15, -15],
//           rotateX: [0, 180, 360],
//         }}
//         transition={{
//           duration: 10,
//           repeat: Number.POSITIVE_INFINITY,
//           ease: "easeInOut",
//         }}
//       >
//         <div className="w-12 h-12 bg-gradient-to-br from-[#10B981] to-[#3B82F6] opacity-25 rounded-full" />
//       </motion.div>
//     </div>
//   )
// }
