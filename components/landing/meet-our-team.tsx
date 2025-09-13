"use client"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export function TeamSection() {
  const { t } = useLanguage()
  const teamMembers = [
    { 
      name: t.landing.team.member1Name, 
      role: t.landing.team.member1Role, 
      linkedin: t.landing.team.member1LinkedIn,
      image: "/images/Sam.jpg",
      dotColor: "bg-gradient-to-r from-orange-500 to-red-500" 
    },
    { 
      name: t.landing.team.member2Name, 
      role: t.landing.team.member2Role, 
      linkedin: t.landing.team.member2LinkedIn,
      image: "/images/Timmy.jpg",
      dotColor: "bg-gradient-to-r from-blue-500 to-cyan-500" 
    },
    { 
      name: t.landing.team.member3Name, 
      role: t.landing.team.member3Role, 
      linkedin: t.landing.team.member3LinkedIn,
      image: "/images/Joshua.jpg",
      dotColor: "bg-gradient-to-r from-purple-500 to-pink-500" 
    },
    { 
      name: t.landing.team.member4Name, 
      role: t.landing.team.member4Role, 
      linkedin: t.landing.team.member4LinkedIn,
      image: "/images/Sunny.jpg",
      dotColor: "bg-gradient-to-r from-green-500 to-teal-500" 
    },
    { 
      name: t.landing.team.member5Name, 
      role: t.landing.team.member5Role, 
      linkedin: t.landing.team.member5LinkedIn,
      image: "/images/Anyaku.jpg",
      dotColor: "bg-gradient-to-r from-yellow-500 to-orange-500" 
    },
    { 
      name: t.landing.team.member6Name, 
      role: t.landing.team.member6Role, 
      linkedin: t.landing.team.member6LinkedIn,
      image: "/images/Shedrack.jpg",
      dotColor: "bg-gradient-to-r from-indigo-500 to-purple-500" 
    },
  ]

  const handleLinkedInClick = (linkedin) => {
    window.open(linkedin, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="bg-black text-white py-16 px-4 max-w-6xl mx-auto">
      {/* Section Header - Perfectly Centered */}
      <div className="w-full flex flex-col items-center justify-center text-center mb-12">
        <div className="flex justify-center mb-4">
          <span className="inline-flex items-center gap-2 rounded-full text-sm px-3.5 py-1.5 bg-[#1A1A1A] text-[#FF9853] ring-1 ring-inset ring-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-[#FF9853]/60">
            {t.landing.team.badge}
          </span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-bold mb-4 max-w-4xl mx-auto">
          {t.landing.team.title}
        </h2>
      </div>

      {/* Team Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="group relative bg-gradient-to-br from-neutral-900/80 to-neutral-800/80 backdrop-blur-sm rounded-2xl p-6 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20 border border-neutral-700/50 hover:border-orange-500/30"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Image container */}
            <div className="relative mb-6">
              <div 
                className="aspect-square w-full rounded-xl overflow-hidden cursor-pointer relative group/image"
                onClick={() => handleLinkedInClick(member.linkedin)}
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  width={280}
                  height={280}
                  className="object-cover w-full h-full transition-all duration-500 group-hover/image:scale-110 group-hover/image:brightness-110"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <span className="text-white text-sm font-medium">View LinkedIn</span>
                </div>
              </div>
              
              {/* Status dot */}
              <div className={`absolute -bottom-2 -right-2 w-6 h-6 ${member.dotColor} rounded-full border-4 border-neutral-900 shadow-lg`}></div>
            </div>

            {/* Member info */}
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors duration-300">
                {member.name}
              </h3>
              <p className="text-neutral-300 text-sm leading-relaxed">
                {member.role}
              </p>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-4 right-4 w-2 h-2 bg-orange-500/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute top-6 right-6 w-1 h-1 bg-orange-500/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </div>
        ))}
      </div>

      {/* Bottom decorative line */}
      <div className="mt-16 flex justify-center">
        <div className="w-32 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent"></div>
      </div>
    </div>
  )
}
