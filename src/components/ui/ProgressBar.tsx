"use client";

interface ProgressBarProps {
  current: number;
  total: number;
  showLabel?: boolean;
}

export default function ProgressBar({ current, total, showLabel = true }: ProgressBarProps) {
  const percent = Math.max(0, Math.min(100, ((current - 1) / total) * 100));

  return (
    <div className="w-full">
      {showLabel && (
        <div className="text-xs text-muted mb-2">
          Question {current} of {total}
        </div>
      )}
      <div className="bg-bg-card rounded-full overflow-hidden h-2">
        <div
          className="bg-accent h-full transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
