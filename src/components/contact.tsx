"use client";

import { useEffect, useRef } from "react";
import {
  EnvelopeSimple,
  Phone,
  MapPin,
  LinkedinLogo,
} from "@phosphor-icons/react";

const contactMethods = [
  {
    icon: EnvelopeSimple,
    label: "Email",
    value: "andrewkennethbeltran@gmail.com",
    href: "mailto:andrewkennethbeltran@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+63 910-113-0131",
    href: "tel:+639101130131",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Davao City, Philippines",
    href: null,
  },
  {
    icon: LinkedinLogo,
    label: "LinkedIn",
    value: "LinkedIn Profile",
    href: "https://www.linkedin.com/in/andrew-kenneth-beltran",
  },
];

export function Contact() {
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
    <section id="contact" ref={sectionRef} className="py-24 bg-ink relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-[600px] mx-auto px-6 text-center relative z-10">
        <div className="reveal">
          <p className="section-label flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-widest text-accent-glow mb-4">
            <span className="w-6 h-0.5 bg-accent-glow" />
            Get In Touch
          </p>
          <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-serif text-white mb-4 tracking-tight">
            Let&apos;s Work Together
          </h2>
          <p className="text-white/50 font-light leading-relaxed mb-10">
            Looking for a reliable remote professional who delivers accuracy and
            consistency? I&apos;d love to hear about your project.
          </p>
        </div>

        {/* Contact Pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-10 reveal stagger-1">
          {contactMethods.map((method) => {
            const content = (
              <div className="flex items-center gap-3 px-5 py-3 bg-white/5 border border-white/10 rounded-full text-white/70 hover:bg-white/10 hover:text-white hover:border-accent-glow transition-all text-sm">
                <method.icon size={18} />
                {method.value}
              </div>
            );

            return method.href ? (
              <a key={method.label} href={method.href}>
                {content}
              </a>
            ) : (
              <div key={method.label}>{content}</div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
