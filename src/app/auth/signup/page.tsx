'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function SignupPage() {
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
    <div className="min-h-screen bg-beige flex items-center justify-center p-4">
      {/* Centered card on full beige bg */}
      <div className="w-full max-w-md">
        {stage === 'create-account' ? (
          <div className="bg-bg-card rounded-2xl p-8">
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
            {/* Info Entry Modal overlay */}
            <div className="fixed inset-0 bg-primary/40 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-2xl p-8 max-w-md w-full relative">
                <button
                  className="absolute top-4 right-4 text-muted hover:text-primary"
                  onClick={() => setStage('create-account')}
                >
                  ×
                </button>
                <h2 className="text-2xl font-bold text-primary mb-6">Tell us about yourself</h2>
                {resumeUpload ? (
                  <>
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
                  </>
                ) : (
                  <div className="bg-bg-card rounded-2xl p-8">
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
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}