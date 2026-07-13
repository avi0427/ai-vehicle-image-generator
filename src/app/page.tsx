"use client";

import { HeroSection } from "@/components/hero/HeroSection";
import { motion } from "framer-motion";
import { Sparkles, Sliders, ImageIcon, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const features = [
  {
    icon: Sliders,
    title: "Deep Customization",
    description:
      "Configure every detail from body color and wheel design to engine type and ambient lighting. Over 30 adjustable parameters.",
  },
  {
    icon: Sparkles,
    title: "AI Prompt Engineering",
    description:
      "Your selections are automatically transformed into optimized diffusion model prompts by Gemini AI for perfect results.",
  },
  {
    icon: ImageIcon,
    title: "Instant Generation",
    description:
      "Watch as AI renders your dream vehicle in stunning photorealistic quality with cinematic lighting and composition.",
  },
  {
    icon: Zap,
    title: "Ultra Realistic Output",
    description:
      "8K resolution, HDR, ray tracing, and professional automotive photography techniques for gallery-worthy results.",
  },
];

const stats = [
  { label: "Configuration Options", value: "30+" },
  { label: "Rendering Styles", value: "10+" },
  { label: "Vehicle Types", value: "14" },
  { label: "Environments", value: "12" },
];

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <HeroSection />

      {/* Features Section */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-600/5 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <SectionHeading
            title="Configure. Generate. Inspire."
            subtitle="Every detail matters. Our AI transforms your vision into automotive art."
            className="text-center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <GlassCard className="p-6 h-full" hover>
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-red-600/30 to-orange-500/30 border border-red-500/30 mb-4">
                      <Icon className="w-6 h-6 text-red-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed">
                      {feature.description}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-white/40">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-600/5 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <SectionHeading
            title="How It Works"
            subtitle="Three simple steps to create your dream vehicle visualization."
            className="text-center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {[
              {
                step: "01",
                title: "Configure",
                description:
                  "Select your vehicle type, colors, wheels, body kit, engine, interior, and environment from 30+ options.",
              },
              {
                step: "02",
                title: "AI Generation",
                description:
                  "Our AI engine crafts a cinematic prompt and renders your vehicle in photorealistic quality using advanced diffusion models.",
              },
              {
                step: "03",
                title: "Download & Share",
                description:
                  "Download your high-resolution image, share it with friends, or refine the configuration and generate again.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative"
              >
                <GlassCard className="p-6 h-full" hover>
                  <div className="text-5xl font-bold bg-gradient-to-br from-red-600/20 to-orange-500/20 bg-clip-text text-transparent mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-white/50 leading-relaxed">
                    {item.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 via-transparent to-orange-500/10 pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Create Your
              <br />
              <span className="bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent">
                Masterpiece?
              </span>
            </h2>
            <p className="text-lg text-white/50 max-w-2xl mx-auto mb-10">
              No design skills needed. Just choose your specifications and let AI
              handle the rest.
            </p>
            <Link href="/configurator">
              <Button size="lg" icon={ArrowRight} iconPosition="right">
                Start Building Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            ForgeAI — AI-Powered Vehicle Visualization
          </p>
          <p className="text-sm text-white/20">
            Powered by Gemini AI & Next.js
          </p>
        </div>
      </footer>
    </main>
  );
}
