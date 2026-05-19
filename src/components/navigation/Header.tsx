"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "BizMatch", href: "/bizmatch" },
  { label: "Internships", href: "/internships" },
  { label: "Jobs", href: "/jobs" },
  { label: "Academic", href: "/academic" },
];

interface HeaderProps {
  onAuthClick?: (mode: "login" | "signup") => void;
}

export default function Header({ onAuthClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isLoggedIn = false;

  const handleAuth = (mode: "login" | "signup") => {
    if (onAuthClick) {
      onAuthClick(mode);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-primary h-14 flex items-center justify-between px-6 z-50 md:px-6 px-4">
      {/* Brand */}
      <Link href="/" className="text-white font-bold text-xl tracking-tight">
        bs
      </Link>

      {/* Desktop nav links */}
      <nav className="hidden md:flex items-center gap-2">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="bg-primary-light/50 text-white rounded-full px-4 py-1.5 text-sm hover:bg-white/30 transition"
          >
            {link.label}
          </Link>
        ))}
        {isLoggedIn ? (
          <Link
            href="/profile"
            className="bg-primary-light/50 text-white rounded-full px-4 py-1.5 text-sm hover:bg-white/30 transition"
          >
            Profile
          </Link>
        ) : (
          <>
            <button
              onClick={() => handleAuth("login")}
              className="border border-white/30 text-white rounded-full px-4 py-1.5 text-sm hover:bg-white/10 transition bg-transparent cursor-pointer"
            >
              Log In
            </button>
            <button
              onClick={() => handleAuth("signup")}
              className="bg-white/20 text-white rounded-full px-4 py-1.5 text-sm hover:bg-white/40 transition cursor-pointer"
            >
              Sign Up
            </button>
          </>
        )}
      </nav>

      {/* Mobile */}
      <div className="flex md:hidden items-center gap-2">
        {isLoggedIn ? (
          <Link
            href="/profile"
            className="bg-primary-light/50 text-white rounded-full px-3 py-1 text-sm hover:bg-white/30 transition"
          >
            Profile
          </Link>
        ) : (
          <>
            <button
              onClick={() => handleAuth("login")}
              className="border border-white/30 text-white rounded-full px-3 py-1 text-sm hover:bg-white/10 transition bg-transparent cursor-pointer"
            >
              Log In
            </button>
            <button
              onClick={() => handleAuth("signup")}
              className="bg-white/20 text-white rounded-full px-3 py-1 text-sm hover:bg-white/40 transition cursor-pointer"
            >
              Sign Up
            </button>
          </>
        )}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="text-white text-xl leading-none bg-transparent border-none cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="absolute top-14 left-0 w-full bg-primary flex flex-col items-start gap-2 px-4 py-4 md:hidden shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white text-base py-1 w-full"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
