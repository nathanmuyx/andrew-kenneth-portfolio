"use client";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-6 bg-paper border-t border-divider">
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        <p className="text-slate text-xs">
          &copy; {currentYear} Andrew Kenneth B. Beltran. Built with purpose.
        </p>
      </div>
    </footer>
  );
}
