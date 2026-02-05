"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Wrench, DesktopTower, Handshake } from "@phosphor-icons/react";

const technicalSkills = [
  { name: "Microsoft Excel", level: 90 },
  { name: "Data Entry & Encoding", level: 95 },
  { name: "Payroll Processing", level: 90 },
  { name: "Canva Design", level: 75 },
  { name: "Government Systems (e-NGAS/AMS)", level: 85 },
];

const toolsAndSoftware = [
  "Microsoft Word",
  "Microsoft Excel",
  "PowerPoint",
  "NGA e-NGAS",
  "AMS",
  "Canva",
  "Google Docs",
  "Google Sheets",
  "Email Management",
  "Data Privacy",
];

const softSkills = [
  "Time Management",
  "Attention to Detail",
  "Communication",
  "Team Coordination",
  "Problem Solving",
  "Confidentiality",
  "Deadline-Driven",
  "Adaptability",
];

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            entry.target.querySelectorAll(".reveal").forEach((el) => {
              el.classList.add("visible");
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-warm">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-12">
          <p className="reveal section-label flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-accent mb-4">
            <span className="w-6 h-0.5 bg-accent" />
            Proficiencies
          </p>
          <h2 className="reveal text-[clamp(1.8rem,3vw,2.6rem)] font-serif text-ink mb-4 tracking-tight">
            Skills & Tools
          </h2>
          <p className="reveal text-slate max-w-[560px] font-light leading-relaxed">
            A mix of technical tools and professional competencies built from
            years of hands-on experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div className="reveal stagger-1">
            <h3 className="text-xl font-serif text-ink mb-6 flex items-center gap-2">
              <Wrench size={20} className="text-accent" />
              Technical Skills
            </h3>
            <div className="space-y-5">
              {technicalSkills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-ink">
                      {skill.name}
                    </span>
                    <span className="text-sm text-slate">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-white/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: isVisible ? `${skill.level}%` : "0%",
                        transitionDelay: `${index * 150}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Soft Skills */}
          <div className="reveal stagger-2">
            <h3 className="text-xl font-serif text-ink mb-6 flex items-center gap-2">
              <DesktopTower size={20} className="text-accent" />
              Tools & Software
            </h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {toolsAndSoftware.map((tool) => (
                <Badge
                  key={tool}
                  variant="outline"
                  className="px-4 py-2 text-sm font-medium bg-white/70 border-divider text-ink hover:border-accent hover:text-accent hover:bg-accent/5 transition-all cursor-default"
                >
                  {tool}
                </Badge>
              ))}
            </div>

            <h3 className="text-xl font-serif text-ink mb-6 flex items-center gap-2">
              <Handshake size={20} className="text-accent" />
              Soft Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {softSkills.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="px-4 py-2 text-sm font-medium bg-white/70 border-divider text-ink hover:border-accent hover:text-accent hover:bg-accent/5 transition-all cursor-default"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
