"use client";

import Header from "@/components/navigation/Header";
import Button from "@/components/ui/Button";

export default function InternshipsPage() {
  return (
    <div className="min-h-screen bg-bg-beige flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 pt-20">
        <div className="bg-bg-card rounded-3xl border border-primary/15 p-8 max-w-2xl mx-auto text-center">
          <div className="text-4xl mb-4">🎯</div>
          <h1 className="text-4xl font-bold text-primary mb-2">Internships</h1>
          <p className="text-text mb-6">Find your dream internship through our AI-powered matching.</p>
          <span className="bg-accent/20 text-primary rounded-full px-4 py-1 text-sm inline mb-4">
            Coming Soon
          </span>
          <p className="text-muted mb-6">
            This feature is under development. We are building AI that connects you with real opportunities based on your resume and experience.
          </p>
          <div className="flex gap-2 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-full border border-primary/20 focus:outline-none focus:border-primary"
            />
            <Button variant="primary" size="sm">
              Notify me
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}