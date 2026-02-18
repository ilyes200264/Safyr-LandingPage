"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BeamsBackground } from "@/components/ui/beams-background";
import { siteConfig } from "@/config/site";

import type { Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f172a]"
    >
      {/* Beams background */}
      <BeamsBackground className="absolute inset-0" intensity="medium" />

      {/* Radial gradient center glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(34,211,238,0.07) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(to right, #22d3ee 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center pt-24 pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <Badge variant="cyan" className="gap-1.5">
              <Sparkles size={11} className="text-[#22d3ee]" />
              {siteConfig.hero.badge}
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#f1f5f9] leading-[1.1]"
          >
            {siteConfig.hero.headline
              .split(" ")
              .reduce<React.ReactNode[]>((acc, word, i, arr) => {
                // Highlight "RH" and "Opérations"
                const highlighted = ["RH", "Opérations", "Gardiennage"];
                const el = highlighted.includes(word) || highlighted.some(h => word.startsWith(h)) ? (
                  <span key={i} className="text-[#22d3ee]">
                    {word}
                    {i < arr.length - 1 ? " " : ""}
                  </span>
                ) : (
                  <span key={i}>
                    {word}
                    {i < arr.length - 1 ? " " : ""}
                  </span>
                );
                acc.push(el);
                return acc;
              }, [])}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-[#94a3b8] max-w-2xl leading-relaxed"
          >
            {siteConfig.hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 items-center mt-2"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => handleScroll(siteConfig.hero.ctaHref)}
              className="group"
            >
              {siteConfig.hero.cta}
              <ArrowRight
                size={18}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => handleScroll(siteConfig.hero.secondaryCtaHref)}
              className="group"
            >
              <Play size={16} className="fill-current" />
              {siteConfig.hero.secondaryCta}
            </Button>
          </motion.div>

          {/* Social proof count */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 mt-4"
          >
            <div className="flex -space-x-2.5">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-[#1e293b] bg-gradient-to-br from-[#22d3ee]/30 to-[#0f172a] flex items-center justify-center text-xs text-[#94a3b8] font-medium"
                  style={{ backgroundImage: `url(https://i.pravatar.cc/32?img=${10 + i})` }}
                />
              ))}
            </div>
            <p className="text-sm text-[#94a3b8]">
              Approuvé par{" "}
              <span className="text-[#f1f5f9] font-semibold">plus de 200 sociétés de gardiennage</span>{" "}
              en France
            </p>
          </motion.div>
        </motion.div>

        {/* Hero dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-16 relative"
        >
          {/* Glow behind mockup */}
          <div className="absolute -inset-4 bg-[#22d3ee]/5 rounded-3xl blur-2xl pointer-events-none" />
          <div className="relative rounded-2xl border border-[#2d4160]/80 bg-[#1a2d45]/60 backdrop-blur-sm overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.6)] p-1">
            {/* Mockup top bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#2d4160]/60">
              <div className="w-3 h-3 rounded-full bg-[#ef4444]/60" />
              <div className="w-3 h-3 rounded-full bg-[#f59e0b]/60" />
              <div className="w-3 h-3 rounded-full bg-[#10b981]/60" />
              <div className="ml-3 flex-1 bg-[#1e293b] rounded-full h-5 max-w-xs" />
            </div>
            {/* Dashboard content */}
            <div className="grid grid-cols-4 gap-3 p-5">
              {[
                { label: "Agents actifs", value: "1,284", change: "+12%" },
                { label: "Paie traitée", value: "$2.4M", change: "+8%" },
                { label: "Taux de conformité", value: "99.2%", change: "+2%" },
                { label: "Sites surveillés", value: "247", change: "+15" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="bg-[#1e293b]/80 rounded-xl p-3 border border-[#2d4160]/60"
                >
                  <p className="text-[10px] text-[#64748b] mb-1">{card.label}</p>
                  <p className="text-xl font-bold text-[#f1f5f9]">{card.value}</p>
                  <p className="text-[10px] text-[#22d3ee] mt-1">{card.change}</p>
                </div>
              ))}
            </div>
            {/* Chart placeholder */}
            <div className="mx-5 mb-5 h-32 bg-[#1e293b]/80 rounded-xl border border-[#2d4160]/60 flex items-end gap-1 px-4 pb-3 overflow-hidden">
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 68].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    background: `linear-gradient(to top, #22d3ee, #06b6d4)`,
                    opacity: 0.7 + i * 0.02,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Bottom fade */}
          <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#0f172a] to-transparent pointer-events-none rounded-b-2xl" />
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#0f172a] to-transparent pointer-events-none" />
    </section>
  );
}
