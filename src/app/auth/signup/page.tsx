"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [step, setStep] = useState<"auth" | "info">("auth");
  const [resumeUpload, setResumeUpload] = useState<"resume" | "manual" | null>(null);
  const [formData, setFormData] = useState({
    highestGrade: "",
    gpa: "",
    jobsInternships: "",
    extracurriculars: "",
    businessesFounded: "",
    otherInfo: "",
  });

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("info");
  };

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Profile saved:", formData);
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-bg-beige flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {step === "auth" ? (
          /* ── Step 1: Email + Password ── */
          <div className="bg-bg-card rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-primary mb-1 text-center">
              {mode === "signup" ? "Create Account" : "Welcome back"}
            </h2>
            <p className="text-muted text-sm text-center mb-6">
              {mode === "signup"
                ? "Optional — you can skip this anytime."
                : "Log in to save your progress."}
            </p>
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-bg-beige border border-primary/30 rounded-full px-6 py-3
                           focus:outline-none focus:border-accent"
                required
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-bg-beige border border-primary/30 rounded-full px-6 py-3
                           focus:outline-none focus:border-accent"
                required
              />
              <button
                type="submit"
                className="w-full bg-primary text-white rounded-full py-3
                           hover:bg-primary-dark transition"
              >
                {mode === "signup" ? "Create Account" : "Log In"}
              </button>
            </form>
            <p className="text-center text-muted text-sm mt-4">
              {mode === "signup" ? (
                <>
                  Already have an account?{" "}
                  <button onClick={() => setMode("login")} className="text-accent hover:underline">
                    Log in
                  </button>
                </>
              ) : (
                <>
                  Don&apos;t have an account?{" "}
                  <button onClick={() => setMode("signup")} className="text-accent hover:underline">
                    Sign up
                  </button>
                </>
              )}
            </p>
            <button
              onClick={() => router.push("/")}
              className="w-full text-center text-muted text-sm mt-3 hover:text-primary"
            >
              Skip for now — continue without an account
            </button>
          </div>
        ) : (
          /* ── Step 2: Profile info (optional personalization) ── */
          <div className="bg-bg-card rounded-3xl p-8 shadow-lg relative">
            <button
              onClick={() => router.push("/")}
              className="absolute top-4 right-4 text-muted hover:text-primary text-2xl leading-none"
              aria-label="Close"
            >
              ×
            </button>
            <h2 className="text-2xl font-bold text-primary mb-2">Tell us about yourself</h2>
            <p className="text-muted text-sm mb-6">
              This helps us personalize BizMatch for you. You can skip this too.
            </p>

            {/* Choose how to enter info */}
            {!resumeUpload && (
              <div className="space-y-3 mb-6">
                <button
                  onClick={() => setResumeUpload("resume")}
                  className="w-full bg-bg-beige border border-primary/30 rounded-2xl px-6 py-4
                             flex items-center gap-3 hover:border-accent transition"
                >
                  <span className="text-2xl">📄</span>
                  <div className="text-left">
                    <span className="block font-medium text-primary">Upload your resume</span>
                    <span className="block text-xs text-muted">We&apos;ll scan your info automatically</span>
                  </div>
                </button>
                <button
                  onClick={() => setResumeUpload("manual")}
                  className="w-full bg-bg-beige border border-primary/30 rounded-2xl px-6 py-4
                             flex items-center gap-3 hover:border-accent transition"
                >
                  <span className="text-2xl">✏️</span>
                  <div className="text-left">
                    <span className="block font-medium text-primary">Enter information manually</span>
                    <span className="block text-xs text-muted">Type your details yourself</span>
                  </div>
                </button>
                <button
                  onClick={() => router.push("/")}
                  className="w-full text-center text-muted text-sm pt-2 hover:text-primary"
                >
                  Skip for now
                </button>
              </div>
            )}

            {/* Resume upload */}
            {resumeUpload === "resume" && (
              <form onSubmit={handleInfoSubmit} className="space-y-4">
                <p className="text-sm text-muted">Accepted formats: PDF, DOC, DOCX</p>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="w-full bg-bg-beige border border-primary/30 rounded-2xl px-4 py-3
                             file:bg-accent file:text-primary file:rounded-full file:px-4 file:py-1
                             file:border-0 file:font-semibold file:cursor-pointer"
                />
                <button
                  type="submit"
                  className="w-full bg-primary text-white rounded-full py-3 hover:bg-primary-dark transition"
                >
                  Upload &amp; Continue
                </button>
                <button
                  type="button"
                  onClick={() => setResumeUpload(null)}
                  className="w-full text-center text-muted text-sm hover:text-primary"
                >
                  Choose another option
                </button>
              </form>
            )}

            {/* Manual form */}
            {resumeUpload === "manual" && (
              <form onSubmit={handleInfoSubmit} className="space-y-4">
                <input
                  placeholder="Highest grade completed"
                  value={formData.highestGrade}
                  onChange={(e) => setFormData({ ...formData, highestGrade: e.target.value })}
                  className="w-full bg-bg-beige border border-primary/30 rounded-full px-6 py-3
                             focus:outline-none focus:border-accent"
                />
                <input
                  placeholder="GPA"
                  value={formData.gpa}
                  onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
                  className="w-full bg-bg-beige border border-primary/30 rounded-full px-6 py-3
                             focus:outline-none focus:border-accent"
                />
                <textarea
                  placeholder="Previous / current jobs &amp; internships"
                  value={formData.jobsInternships}
                  onChange={(e) => setFormData({ ...formData, jobsInternships: e.target.value })}
                  className="w-full bg-bg-beige border border-primary/30 rounded-2xl px-4 py-3
                             min-h-[80px] resize-y focus:outline-none focus:border-accent"
                />
                <textarea
                  placeholder="Academic extracurriculars"
                  value={formData.extracurriculars}
                  onChange={(e) => setFormData({ ...formData, extracurriculars: e.target.value })}
                  className="w-full bg-bg-beige border border-primary/30 rounded-2xl px-4 py-3
                             min-h-[80px] resize-y focus:outline-none focus:border-accent"
                />
                <input
                  placeholder="Businesses founded"
                  value={formData.businessesFounded}
                  onChange={(e) => setFormData({ ...formData, businessesFounded: e.target.value })}
                  className="w-full bg-bg-beige border border-primary/30 rounded-full px-6 py-3
                             focus:outline-none focus:border-accent"
                />
                <textarea
                  placeholder="Other information"
                  value={formData.otherInfo}
                  onChange={(e) => setFormData({ ...formData, otherInfo: e.target.value })}
                  className="w-full bg-bg-beige border border-primary/30 rounded-2xl px-4 py-3
                             min-h-[80px] resize-y focus:outline-none focus:border-accent"
                />
                <button
                  type="submit"
                  className="w-full bg-primary text-white rounded-full py-3 hover:bg-primary-dark transition"
                >
                  Save &amp; Continue
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/")}
                  className="w-full text-center text-muted text-sm hover:text-primary"
                >
                  Skip for now
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
