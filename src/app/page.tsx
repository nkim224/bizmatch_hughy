'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function HomePage() {
  const [stage, setStage] = useState<'create-account' | 'info-entry'>('create-account');
  const [resumeUpload, setResumeUpload] = useState<'resume' | 'manual' | null>(null);
  const [formData, setFormData] = useState({
    highestGrade: '',
    gpa: '',
    jobsInternships: '',
    extracurriculars: '',
    businessesFounded: '',
    otherInfo: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // In a real app, you would send this data to your backend
  };

  return (
    <div className="min-h-screen bg-beige flex flex-col items-center justify-center p-4">
      {/* Auth Buttons - fixed in top-right corner */}
      <div className="absolute top-4 right-4 flex gap-2">
        <Link href="/auth">
          <button className="px-4 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition">
            Log In
          </button>
        </Link>
        <Link href="/auth/signup">
          <button className="px-4 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition">
            Create Account
          </button>
        </Link>
      </div>

      {!stage ? (
        <>
          {/* Tool Bubbles Bar */}
          <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Link href="/bizmatch" className="flex items-center justify-center px-6 py-3 rounded-full bg-primary text-white hover:bg-primary-dark transition">
              BizMatch
            </Link>
            <Link href="/internships" className="flex items-center justify-center px-6 py-3 rounded-full bg-primary text-white hover:bg-primary-dark transition">
              Internships
            </Link>
            <Link href="/jobs" className="flex items-center justify-center px-6 py-3 rounded-full bg-primary text-white hover:bg-primary-dark transition">
              Jobs
            </Link>
            <Link href="/academic" className="flex items-center justify-center px-6 py-3 rounded-full bg-primary text-white hover:bg-primary-dark transition">
              Academic
            </Link>
          </div>

          {/* Hero section */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-primary mb-4">
              Ready to level up your career?
            </h1>
            <p className="text-muted max-w-2xl">
              Your journey to building, growing, and succeeding starts here.
            </p>
          </div>

          {/* Main content section: 4-card grid */}
          <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* BizMatch Card */}
            <Link href="/bizmatch" className="bg-bg-card rounded-2xl border-2 border-primary/20 p-6 hover:border-accent hover:scale-[1.02] transition-all">
              <div className="text-4xl mb-4">🔷</div>
              <h3 className="font-semibold text-primary mb-2">Find your perfect business idea</h3>
              <p className="text-muted text-sm">15-question personalized quiz</p>
            </Link>

            {/* Internships Card */}
            <Link href="/internships" className="bg-bg-card rounded-2xl border-2 border-primary/20 p-6 hover:border-accent hover:scale-[1.02] transition-all">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="font-semibold text-primary mb-2">Land your dream internship</h3>
              <p className="text-muted text-sm">AI connects you with opportunities</p>
            </Link>

            {/* Jobs Card */}
            <Link href="/jobs" className="bg-bg-card rounded-2xl border-2 border-primary/20 p-6 hover:border-accent hover:scale-[1.02] transition-all">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="font-semibold text-primary mb-2">Start your career journey</h3>
              <p className="text-muted text-sm">Personalized role matches</p>
            </Link>

            {/* Academic Card */}
            <Link href="/academic" className="bg-bg-card rounded-2xl border-2 border-primary/20 p-6 hover:border-accent hover:scale-[1.02] transition-all">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="font-semibold text-primary mb-2">Academic programs</h3>
              <p className="text-muted text-sm">Discover programs to boost your resume</p>
            </Link>
          </div>
        </>
      ) : (
        // Signup and Info Entry Flow
        <div className="w-full max-w-md">
          {stage === 'create-account' ? (
            <div className="bg-bg-card rounded-2xl p-8 w-full">
              <h2 className="text-2xl font-bold text-primary mb-6 text-center">Create Account</h2>
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full bg-bg-card border border-primary/30 rounded-full px-6 py-3 focus:outline-none focus:border-primary"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full bg-bg-card border border-primary/30 rounded-full px-6 py-3 focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="w-full bg-primary rounded-full py-3 text-white hover:bg-primary-dark transition"
                  onClick={(e) => {
                    e.preventDefault();
                    setStage('info-entry');
                  }}
                >
                  Create Account
                </button>
              </form>
              <p className="text-center text-muted mt-4">
                Already have an account? <Link href="/auth" className="text-primary hover:underline">Log in</Link>
              </p>
            </div>
          ) : (
            <>
              {resumeUpload ? (
                <div className="bg-white rounded-2xl p-8 max-w-md w-full relative">
                  <button
                    className="absolute top-4 right-4 text-muted hover:text-primary"
                    onClick={() => setStage('create-account')}
                  >
                    ×
                  </button>
                  <h2 className="text-2xl font-bold text-primary mb-6">Tell us about yourself</h2>
                  {resumeUpload === 'resume' ? (
                    <>
                      <p className="mb-4">📄 Upload your resume</p>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="mb-4 w-full"
                        // In a real app, you would handle file upload
                      />
                      <p className="text-muted">We&apos;ll scan your info automatically</p>
                    </>
                  ) : (
                    <>
                      <p className="mb-4">✏️ Enter information manually</p>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                          placeholder="Highest grade completed"
                          value={formData.highestGrade}
                          onChange={(e) => setFormData({ ...formData, highestGrade: e.target.value })}
                          className="w-full bg-bg-card border border-primary/30 rounded-full px-6 py-3 focus:outline-none focus:border-primary"
                        />
                        <input
                          placeholder="GPA"
                          value={formData.gpa}
                          onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
                          className="w-full bg-bg-card border border-primary/30 rounded-full px-6 py-3 focus:outline-none focus:border-primary"
                        />
                        <textarea
                          placeholder="Previous/Current Jobs & Internships"
                          value={formData.jobsInternships}
                          onChange={(e) => setFormData({ ...formData, jobsInternships: e.target.value })}
                          className="w-full bg-bg-card border border-primary/30 rounded-full px-6 py-3 focus:outline-none focus:border-primary"
                        />
                        <textarea
                          placeholder="Academic Extracurriculars"
                          value={formData.extracurriculars}
                          onChange={(e) => setFormData({ ...formData, extracurriculars: e.target.value })}
                          className="w-full bg-bg-card border border-primary/30 rounded-full px-6 py-3 focus:outline-none focus:border-primary"
                        />
                        <input
                          placeholder="Businesses Founded"
                          value={formData.businessesFounded}
                          onChange={(e) => setFormData({ ...formData, businessesFounded: e.target.value })}
                          className="w-full bg-bg-card border border-primary/30 rounded-full px-6 py-3 focus:outline-none focus:border-primary"
                        />
                        <textarea
                          placeholder="Other Information"
                          value={formData.otherInfo}
                          onChange={(e) => setFormData({ ...formData, otherInfo: e.target.value })}
                          className="w-full bg-bg-card border border-primary/30 rounded-full px-6 py-3 focus:outline-none focus:border-primary"
                        />
                        <button
                          type="submit"
                          className="w-full bg-primary rounded-full py-3 text-white hover:bg-primary-dark transition"
                        >
                          Save & Continue
                        </button>
                        <p className="text-center text-muted mt-4">
                          Skip for now
                        </p>
                      </form>
                    </>
                  )}
                  <div className="mt-6 flex justify-around">
                    <button
                      onClick={() => setResumeUpload('resume')}
                      className="w-full bg-bg-card border border-primary/30 rounded-2xl px-6 py-3 flex items-center gap-2"
                    >
                      📄 Upload your resume
                    </button>
                    <button
                      onClick={() => setResumeUpload('manual')}
                      className="w-full bg-bg-card border border-primary/30 rounded-2xl px-6 py-3 flex items-center gap-2"
                    >
                      ✏️ Enter information manually
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-bg-card rounded-2xl p-8 w-full">
                  <h2 className="text-2xl font-bold text-primary mb-6 text-center">Create Account</h2>
                  <form className="space-y-4">
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full bg-bg-card border border-primary/30 rounded-full px-6 py-3 focus:outline-none focus:border-primary"
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      className="w-full bg-bg-card border border-primary/30 rounded-full px-6 py-3 focus:outline-none focus:border-primary"
                    />
                    <button
                      type="submit"
                      className="w-full bg-primary rounded-full py-3 text-white hover:bg-primary-dark transition"
                      onClick={(e) => {
                        e.preventDefault();
                        setStage('info-entry');
                      }}
                    >
                      Create Account
                    </button>
                  </form>
                  <p className="text-center text-muted mt-4">
                    Already have an account? <Link href="/auth" className="text-primary hover:underline">Log in</Link>
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}