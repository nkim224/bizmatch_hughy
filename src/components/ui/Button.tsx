"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

const variantClasses: Record<string, string> = {
  primary: "bg-primary text-white rounded-full transition-all duration-300 hover:bg-primary-dark hover:scale-[1.02]",
  secondary: "border-2 border-primary bg-transparent text-primary rounded-full hover:bg-primary hover:text-white transition-all duration-300",
  accent: "bg-accent text-gray-900 rounded-full hover:bg-accent-hover transition-all duration-300",
  ghost: "bg-transparent text-primary rounded-full hover:bg-primary/10 transition-all duration-300",
};

const sizeClasses: Record<string, string> = {
  sm: "px-4 py-1.5 text-sm",
  md: "px-6 py-2.5 text-base",
  lg: "px-10 py-4 text-lg font-semibold",
};

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  disabled,
  ...rest
}: ButtonProps) {
  const classes = `${variantClasses[variant]} ${sizeClasses[size]} disabled:opacity-50 disabled:cursor-not-allowed ${className}`;
  return (
    <button className={classes} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
