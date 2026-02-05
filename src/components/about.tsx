"use client";

import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import {
  MapPin,
  GlobeHemisphereEast,
  Translate,
  Laptop,
} from "@phosphor-icons/react";

const personalInfo = [
  { icon: MapPin, label: "Location", value: "Davao City, PH" },
  { icon: GlobeHemisphereEast, label: "Timezone", value: "GMT+8 (PHT)" },
  { icon: Translate, label: "Languages", value: "English, Filipino" },
  { icon: Laptop, label: "Work Setup", value: "Remote / Hybrid" },
];

const experience = [
  {
    period: "Feb 2023 — Jun 2025",
    role: "Accounting Staff",
    company: "Department of Health",
    description: [
      "Processed employee payroll with 100% accuracy and on-time disbursement",
      "Encoded tax remittance data and prepared BIR compliance documents",
      "Managed disbursement vouchers using NGA e-NGAS and AMS",
      "Prepared year-end adjustment reports and periodic financial statements",
    ],
  },
  {
    period: "Oct 2020 — Dec 2022",
    role: "Contact Tracer",
    company: "Department of Interior & Local Government",
    description: [
      "Collected and encoded health data for thousands of individuals across multiple barangays",
      "Maintained accurate databases and generated daily/weekly monitoring reports",
      "Coordinated with local health units to ensure data integrity and compliance",
      "Handled confidential personal and medical information under strict privacy protocols",
    ],
  },
];

export function About() {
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
    <section
      id="about"
      ref={sectionRef}
      className="py-20 bg-warm"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 items-start">
          {/* Left - About Info */}
          <div>
            <div className="reveal">
              <p className="section-label flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-accent mb-4">
                <span className="w-6 h-0.5 bg-accent" />
                About Me
              </p>
              <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-serif text-ink mb-4 tracking-tight">
                Built on Precision, Driven by Purpose
              </h2>
              <p className="text-slate max-w-[560px] font-light leading-relaxed mb-8">
                Based in Davao City, Philippines. I spent 3 years as a Contact Tracer
                managing thousands of health data records, then 2+ years as Accounting
                Staff handling payroll, tax compliance, and financial reporting for
                the Department of Health. I thrive in detail-heavy, high-stakes
                environments.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 reveal stagger-1">
              {personalInfo.map((info) => (
                <div
                  key={info.label}
                  className="p-3 bg-white/60 rounded-lg border border-black/5 flex items-center gap-3"
                >
                  <info.icon size={20} className="text-accent" />
                  <div>
                    <p className="text-[0.68rem] uppercase tracking-widest text-slate font-semibold">
                      {info.label}
                    </p>
                    <p className="text-ink font-medium text-sm">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Timeline */}
          <div className="reveal stagger-2">
            <p className="section-label flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-accent mb-4">
              <span className="w-6 h-0.5 bg-accent" />
              Experience
            </p>
            <div className="relative pl-8">
              <div className="timeline-line" />
              <div className="space-y-10">
                {experience.map((exp, index) => (
                  <div key={index} className="relative">
                    <div className="timeline-dot" style={{ top: "6px" }} />
                    <div className="ml-4">
                      <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                        {exp.period}
                      </span>
                      <h4 className="text-xl font-serif text-ink mt-1">
                        {exp.role}
                      </h4>
                      <p className="text-slate text-sm mb-3">{exp.company}</p>
                      <ul className="space-y-2">
                        {exp.description.map((item, i) => (
                          <li
                            key={i}
                            className="text-slate text-sm flex items-start gap-2 leading-relaxed"
                          >
                            <span className="text-accent-glow font-semibold">—</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
