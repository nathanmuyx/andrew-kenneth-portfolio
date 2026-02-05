"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ChartBar,
  Buildings,
  CheckCircle,
  ClockCountdown,
  PaperPlaneTilt,
  ArrowDown,
} from "@phosphor-icons/react";

const stats = [
  {
    number: "5+",
    label: "Years of Professional Experience",
    icon: ChartBar,
  },
  {
    number: "2",
    label: "Government Agencies Served",
    icon: Buildings,
  },
  {
    number: "100%",
    label: "Payroll Accuracy Record",
    icon: CheckCircle,
  },
  {
    number: "3yr",
    label: "Data Collection & Encoding",
    icon: ClockCountdown,
  },
];

export function Hero() {
  const handleScrollToAbout = () => {
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-paper">
      {/* Background blobs */}
      <div className="hero-blob hero-blob-1 animate-float" />
      <div className="hero-blob hero-blob-2 animate-float-delayed" />

      <div className="max-w-[1200px] mx-auto px-6 py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <Badge
              variant="secondary"
              className="bg-accent text-white hover:bg-accent-light border-0 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest inline-flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 bg-accent-glow rounded-full animate-pulse" />
              Available for Remote Work
            </Badge>

            <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-serif text-ink leading-[1.1] tracking-tight">
              Data Specialist &{" "}
              <em className="text-accent italic">Virtual Assistant</em>
            </h1>

            <p className="text-lg text-slate max-w-[480px] leading-relaxed font-light">
              I turn raw data into accuracy and systems into efficiency. With 5+ years
              in government data management, accounting, and public health — I bring
              precision, compliance, and reliability to every task.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent-light text-white px-7 shadow-lg shadow-accent/25 hover:shadow-accent/35 hover:-translate-y-0.5 transition-all"
                asChild
              >
                <a href="#contact" className="inline-flex items-center gap-2">
                  <PaperPlaneTilt size={18} />
                  Hire Me
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-divider text-ink hover:border-accent hover:text-accent px-7 hover:-translate-y-0.5 transition-all"
                asChild
              >
                <a href="#about" className="inline-flex items-center gap-2">
                  <ArrowDown size={18} />
                  Learn More
                </a>
              </Button>
            </div>
          </div>

          {/* Right content - Stat cards */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <Card
                key={stat.label}
                className={`relative p-6 bg-white border-divider hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden group hover:border-accent-glow ${
                  index === 1 ? "translate-y-6" : ""
                } ${index === 2 ? "-translate-y-4" : ""}`}
              >
                <stat.icon
                  className="absolute -right-2 -top-2 text-accent/10 group-hover:text-accent/15 transition-colors"
                  size={88}
                  weight="fill"
                />
                <div className="relative z-10">
                  <p className="text-[2.5rem] font-serif text-accent leading-none mb-1">
                    {stat.number}
                  </p>
                  <p className="text-slate text-sm leading-snug">{stat.label}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
