"use client";

import { motion } from "framer-motion";
import { 
  SiPython, SiDjango, SiLangchain, SiOpenai, SiSupabase, 
  SiPostgresql, SiMongodb, SiReact, SiNextdotjs, SiTailwindcss, 
  SiTypescript, SiNodedotjs, SiExpress, SiPnpm, SiFramer, SiInstagram
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { AiOutlineRobot } from "react-icons/ai"; // Custom placeholder for internal AI agents
// Keeping generic icons or text for LangGraph, CrewAI, Antigravity if distinct icons aren't standard in Si

export default function Arsenal() {
  const row1 = [
    { name: "Meta Ads", icon: <SiInstagram className="text-[#E4405F]" /> },
    { name: "Google Ads", icon: <SiOpenai className="text-[#4285F4]" /> },
    { name: "Google Analytics", icon: <SiSupabase className="text-[#E37400]" /> },
    { name: "SEO Optimization", icon: <AiOutlineRobot className="text-[#3B82F6]" /> },
    { name: "Content Strategy", icon: <SparklesIcon className="text-cyan-400" /> },
    { name: "Canva", icon: <SiTailwindcss className="text-[#00C4CC]" /> },
    { name: "Mailchimp", icon: <SiNodedotjs className="text-[#FFE01B]" /> },
    { name: "Brand Building", icon: <SiFramer className="text-white" /> },
  ];

  const row2 = [
    { name: "Instagram Marketing", icon: <SiInstagram className="text-[#E4405F]" /> },
    { name: "LinkedIn Growth", icon: <FaLinkedin className="text-[#0A66C2]" /> },
    { name: "Facebook Ads", icon: <SiInstagram className="text-[#1877F2]" /> },
    { name: "Copywriting", icon: <SiNextdotjs className="text-white" /> },
    { name: "Email Marketing", icon: <SiExpress className="text-[#EA4335]" /> },
    { name: "Market Research", icon: <SiPostgresql className="text-[#4169E1]" /> },
    { name: "Performance Tracking", icon: <SiMongodb className="text-[#47A248]" /> },
    { name: "Project Management", icon: <SiPnpm className="text-[#F69220]" /> },
  ];

  return (
    <section className="bg-[#121212] py-20 overflow-hidden relative z-20">
      
      {/* Gradients to fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#121212] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#121212] to-transparent z-10" />

      <div className="flex flex-col gap-8 w-[200%] md:w-[150%] lg:w-[120%]">
        
        {/* Row 1 - Moves Left */}
        <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
            className="flex gap-6"
        >
          {/* Double array to create seamless loop */}
          {[...row1, ...row1, ...row1].map((tech, idx) => (
            <div key={`r1-${idx}`} className="flex items-center gap-3 px-6 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm whitespace-nowrap group hover:border-[#3B82F6]/50 transition-colors">
              <span className="text-2xl group-hover:scale-110 transition-transform">{tech.icon}</span>
              <span className="text-sm font-medium text-white/90">{tech.name}</span>
            </div>
          ))}
        </motion.div>

        {/* Row 2 - Moves Right */}
        <motion.div 
            animate={{ x: ["-50%", "0%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
            className="flex gap-6 relative left-[-200px]"
        >
          {[...row2, ...row2, ...row2].map((tech, idx) => (
            <div key={`r2-${idx}`} className="flex items-center gap-3 px-6 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm whitespace-nowrap group hover:border-[#06B6D4]/50 transition-colors">
              <span className="text-2xl group-hover:scale-110 transition-transform">{tech.icon}</span>
              <span className="text-sm font-medium text-white/90">{tech.name}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

function SparklesIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M10.1 2.182a1.5 1.5 0 0 1 2.8 0l1.417 4.542a1.5 1.5 0 0 0 1.059 1.059l4.542 1.417a1.5 1.5 0 0 1 0 2.8l-4.542 1.417a1.5 1.5 0 0 0-1.059 1.059l-1.417 4.542a1.5 1.5 0 0 1-2.8 0l-1.417-4.542a1.5 1.5 0 0 0-1.059-1.059l-4.542-1.417a1.5 1.5 0 0 1 0-2.8l4.542-1.417a1.5 1.5 0 0 0 1.059-1.059l1.417-4.542z"/>
        </svg>
    )
}
