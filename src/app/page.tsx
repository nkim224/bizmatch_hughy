"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/navigation/Header";

export default function HomePage() {
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");

  const openAuth = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setShowAuth(true);
  };

  return (
    <div className="min-h-screen bg-bg-beige">
      {/* Header */}
      <Header onAuthClick={openAuth} />

      {/* Main content — pushed below fixed header */}
      <main className="pt-20 px-6">
        {/* Hero */}
        <div className="max-w-3xl mx-auto text-center py-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
            Ready to level up your career?
          </h1>
          <p className="text-muted text-lg mt-4 max-w-xl mx-auto">
            Your journey to building, growing, and succeeding starts here.
          </p>
        </div>

        {/* Primary CTA — BizMatch front and centre */}
        <div className="max-w-2xl mx-auto mb-10">
          <Link
            href="/bizmatch"
            className="block bg-primary text-white rounded-3xl p-8 text-center
                       transition-all duration-300 hover:bg-primary-dark hover:scale-[1.01]
                       shadow-lg hover:shadow-xl"
          >
            <span className="text-6xl block mb-3">🔷</span>
            <span className="text-2xl font-bold block">Find Your Business Idea</span>
            <span className="text-white/80 block mt-2 text-sm">
              Answer a few quick questions — get 3 ideas that fit you.
            </span>
            <span className="inline-block mt-5 bg-white text-primary rounded-full
                             px-8 py-3 font-semibold text-base transition">
              Start Now — it&apos;s free
            </span>
          </Link>
        </div>

        {/* Other tools */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 pb-16">
          {[
            {
              emoji: "📋",
              title: "Internships",
              desc: "AI matches you with real opportunities based on your resume.",
              href: "/internships",
            },
            {
              emoji: "💼",
              title: "Jobs",
              desc: "Start your career with roles that match your background.",
              href: "/jobs",
            },
            {
              emoji: "🎓",
              title: "Academic Programs",
              desc: "Discover programs to set your resume apart.",
              href: "/academic",
            },
          ].map((tool) => (
            <Link
              key={tool.title}
              href={tool.href}
              className="block bg-bg-card rounded-3xl border-2 border-primary/15
                         p-6 transition-all duration-300
                         hover:border-accent hover:shadow-md"
            >
              <span className="text-4xl block mb-3">{tool.emoji}</span>
              <span className="text-lg font-bold text-primary block">{tool.title}</span>
              <span className="text-muted text-sm mt-1 block">{tool.desc}</span>
            </Link>
          ))}
        </div>
      </main>

      {/* ── Auth modal (optional, never forced) ────────────────── */}
      {showAuth && (
        <div
          className="fixed inset-0 bg-primary/50 backdrop-blur-sm z-50
                     flex items-center justify-center p-4"
          onClick={() => setShowAuth(false)}
        >
          <div
            className="bg-bg-card rounded-3xl p-8 w-full max-w-md relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setShowAuth(false)}
              className="absolute top-4 right-4 text-muted hover:text-primary text-2xl
                         leading-none"
              aria-label="Close"
            >
              ×
            </button>

            {authMode === "signup" ? (
              <>
                <h2 className="text-2xl font-bold text-primary mb-1">Create Account</h2>
                <p className="text-muted text-sm mb-6">
                  Optional — skip anytime.
                </p>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full bg-beige border border-primary/30 rounded-full px-6 py-3
                               focus:outline-none focus:border-accent"
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    className="w-full bg-beige border border-primary/30 rounded-full px-6 py-3
                               focus:outline-none focus:border-accent"
                  />
                  <button
                    type="submit"
                    className="w-full bg-primary text-white rounded-full py-3
                               hover:bg-primary-dark transition"
                  >
                    Create Account
                  </button>
                </form>
                <p className="text-center text-muted text-sm mt-4">
                  Already have an account?{" "}
                  <button
                    onClick={() => setAuthMode("login")}
                    className="text-accent hover:underline"
                  >
                    Log in
                  </button>
                </p>
                <button
                  onClick={() => setShowAuth(false)}
                  className="w-full text-center text-muted text-sm mt-3 hover:text-primary"
                >
                  Skip for now — continue as guest
                </button>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-primary mb-1">Welcome back</h2>
                <p className="text-muted text-sm mb-6">
                  Log in to save your progress.
                </p>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full bg-beige border border-primary/30 rounded-full px-6 py-3
                               focus:outline-none focus:border-accent"
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    className="w-full bg-beige border border-primary/30 rounded-full px-6 py-3
                               focus:outline-none focus:border-accent"
                  />
                  <button
                    type="submit"
                    className="w-full bg-primary text-white rounded-full py-3
                               hover:bg-primary-dark transition"
                  >
                    Log In
                  </button>
                </form>
                <p className="text-center text-muted text-sm mt-4">
                  Don&apos;t have an account?{" "}
                  <button
                    onClick={() => setAuthMode("signup")}
                    className="text-accent hover:underline"
                  >
                    Sign up
                  </button>
                </p>
                <button
                  onClick={() => setShowAuth(false)}
                  className="w-full text-center text-muted text-sm mt-3 hover:text-primary"
                >
                  Skip for now — continue as guest
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
