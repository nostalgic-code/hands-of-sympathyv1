"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "./TransitionContext";
import { ReactNode, MouseEvent } from "react";

interface TransitionLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function TransitionLink({
  href,
  children,
  className = "",
  onClick,
}: TransitionLinkProps) {
  const router = useRouter();
  const { startTransition, isTransitioning } = useTransition();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Don't trigger if already transitioning
    if (isTransitioning) return;

    // Call optional onClick handler
    onClick?.();

    // Start the transition
    startTransition(href);

    // Navigate after exit animation completes (handled by PageTransition)
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
