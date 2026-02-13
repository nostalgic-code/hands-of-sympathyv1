"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";

interface TransitionContextType {
  isTransitioning: boolean;
  transitionStage: "idle" | "exiting" | "entering";
  startTransition: (href: string) => void;
  completeExit: () => void;
  completeEntry: () => void;
  targetHref: string | null;
}

const TransitionContext = createContext<TransitionContextType | null>(null);

export function TransitionProvider({ children }: { children: ReactNode }) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionStage, setTransitionStage] = useState<
    "idle" | "exiting" | "entering"
  >("idle");
  const [targetHref, setTargetHref] = useState<string | null>(null);

  const startTransition = useCallback((href: string) => {
    // Only start if idle
    if (transitionStage !== "idle") return;
    
    setIsTransitioning(true);
    setTransitionStage("exiting");
    setTargetHref(href);
  }, [transitionStage]);

  const completeExit = useCallback(() => {
    setTransitionStage("entering");
  }, []);

  const completeEntry = useCallback(() => {
    setIsTransitioning(false);
    setTransitionStage("idle");
    setTargetHref(null);
  }, []);

  return (
    <TransitionContext.Provider
      value={{
        isTransitioning,
        transitionStage,
        startTransition,
        completeExit,
        completeEntry,
        targetHref,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
}

export function useTransition() {
  const context = useContext(TransitionContext);
  if (!context) {
    throw new Error("useTransition must be used within a TransitionProvider");
  }
  return context;
}
