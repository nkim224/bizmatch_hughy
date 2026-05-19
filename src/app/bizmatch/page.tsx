"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BizMatchEntry() {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);

  const handleStart = () => {
    router.push("/bizmatch/1");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-beige p-4">
      <div className="w-full max-w-2xl rounded-3xl bg-bg-card p-8 text-center shadow-lg">
        {/* Icon / Graphic Area */}
        <div className="flex items-center justify-center mb-6">
          <div className="bg-primary w-32 h-32 rounded-full flex items-center justify-center shadow-lg">
            {/* You can replace this with an actual icon or graphic */}
            <span className="text-white text-2xl">🔷</span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold text-primary mb-4 md:text-2xl">
          Find Your Business Idea
        </h1>

        {/* Subtext */}
        <p className="text-muted mb-6">
          Answer a few questions. Get 3 ideas that fit you.
        </p>

        {/* Start Button */}
        <button
          onClick={handleStart}
          className="bg-primary text-white rounded-full px-12 py-4 text-lg transition-all duration-300 transform hover:bg-primary-dark hover:scale-105"
        >
          Start Now
        </button>
      </div>
    </div>
  );
}