"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useTransition } from "./TransitionContext";

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const router = useRouter();
  const { transitionStage, targetHref, completeExit, completeEntry } =
    useTransition();

  const [isReady, setIsReady] = useState(false);
  const didInitialAnimation = useRef(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // Refs for transition elements
  const contentRef = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<HTMLDivElement>(null);

  // Run on mount - either initial reveal or entry after navigation
  useEffect(() => {
    // Kill any existing timeline
    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    // Determine if this is entering after navigation or fresh page load
    const isEnteringFromNavigation = transitionStage === "entering";

    // Set initial state - columns visible, content hidden
    if (columnsRef.current) {
      gsap.set(columnsRef.current.children, {
        scaleY: 1,
        transformOrigin: "top",
      });
    }
    if (contentRef.current) {
      gsap.set(contentRef.current, { opacity: 0, y: 30 });
    }

    // Animate reveal
    const tl = gsap.timeline({
      onComplete: () => {
        setIsReady(true);
        didInitialAnimation.current = true;
        if (isEnteringFromNavigation) {
          completeEntry();
        }
      },
    });

    timelineRef.current = tl;

    const delay = isEnteringFromNavigation ? 0 : 0.2;

    // Columns slide up with stagger
    if (columnsRef.current) {
      tl.to(
        columnsRef.current.children,
        {
          scaleY: 0,
          duration: 0.6,
          ease: "power3.inOut",
          stagger: 0.05,
        },
        delay
      );
    }

    // Content fades in
    tl.to(
      contentRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
      },
      delay + 0.3
    );

    return () => {
      tl.kill();
    };
  // Only run on mount
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Exit animation (page transition out)
  const playExitAnimation = useCallback(() => {
    // Kill any existing timeline
    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (targetHref) {
          router.push(targetHref);
        }
        // Short delay then mark exit complete
        setTimeout(completeExit, 50);
      },
    });

    timelineRef.current = tl;

    // Content fades out
    tl.to(
      contentRef.current,
      {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: "power2.inOut",
      },
      0
    );

    // Columns slide in from bottom
    if (columnsRef.current) {
      tl.to(
        columnsRef.current.children,
        {
          scaleY: 1,
          duration: 0.45,
          ease: "power3.inOut",
          stagger: 0.04,
          transformOrigin: "bottom",
        },
        0.1
      );
    }

    return tl;
  }, [targetHref, router, completeExit]);

  // Handle exit transition
  useEffect(() => {
    if (transitionStage === "exiting" && isReady) {
      playExitAnimation();
    }
  }, [transitionStage, isReady, playExitAnimation]);

  return (
    <>
      {/* Column Overlays */}
      <div
        ref={columnsRef}
        className="fixed inset-0 z-[9999] pointer-events-none flex"
        aria-hidden="true"
      >
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="flex-1 h-full bg-[#7F1734]"
          />
        ))}
      </div>

      {/* Page Content */}
      <div ref={contentRef}>
        {children}
      </div>
    </>
  );
}