"use client";

import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import {
  GraduationCap,
  Certificate,
  Medal,
  PaintBrush,
  ChartPieSlice,
  LockKey,
  UsersThree,
} from "@phosphor-icons/react";

const education = [
  {
    icon: GraduationCap,
    degree: "Bachelor in Industrial Technology",
    major: "Major in Electronics",
    school: "University of Southeastern Philippines",
    period: "2016 — 2018",
  },
  {
    icon: Certificate,
    degree: "Diploma of Technology",
    major: "",
    school: "University of Southeastern Philippines",
    period: "2013 — 2016",
  },
];

const certifications = [
  {
    icon: PaintBrush,
    name: "Graphics Design with AI-Powered Canva",
    date: "August 2025",
  },
  {
    icon: ChartPieSlice,
    name: "BIR Year-End Adjustment & Periodic Report",
    date: "December 2024",
  },
  {
    icon: LockKey,
    name: "Cybersecurity Competency Framework",
    date: "March 2024",
  },
  {
    icon: UsersThree,
    name: "Gender and Development Seminar",
    date: "April 2025",
  },
];

export function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el) => {
              el.classList.add("visible");
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="education" ref={sectionRef} className="py-20 bg-paper">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-12">
          <p className="reveal section-label flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-accent mb-4">
            <span className="w-6 h-0.5 bg-accent" />
            Background
          </p>
          <h2 className="reveal text-[clamp(1.8rem,3vw,2.6rem)] font-serif text-ink mb-4 tracking-tight">
            Education & Certifications
          </h2>
          <p className="reveal text-slate max-w-[560px] font-light leading-relaxed">
            Academic foundation in technology paired with continuous professional
            development.
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12 reveal stagger-1">
          {education.map((edu) => (
            <Card
              key={edu.degree}
              className="p-8 bg-white border-divider hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <edu.icon size={32} className="text-accent mb-4" />
              <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-2">
                {edu.period}
              </p>
              <h4 className="text-lg font-serif text-ink mb-1">{edu.degree}</h4>
              {edu.major && (
                <p className="text-slate text-sm">{edu.major}</p>
              )}
              <p className="text-slate text-sm">{edu.school}</p>
            </Card>
          ))}
        </div>

        {/* Certifications */}
        <h3 className="reveal text-xl font-serif text-ink mb-5 flex items-center gap-2">
          <Medal size={24} className="text-accent" />
          Certifications & Training
        </h3>
        <div className="grid md:grid-cols-2 gap-4 reveal stagger-2">
          {certifications.map((cert) => (
            <Card
              key={cert.name}
              className="p-5 bg-white border-divider hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-warm flex items-center justify-center shrink-0">
                <cert.icon size={20} className="text-accent" weight="fill" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-ink mb-0.5">
                  {cert.name}
                </h4>
                <p className="text-slate text-xs">{cert.date}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
