"use client";

import { useRef } from "react";
import {
  LazyMotion,
  MotionConfig,
  useInView,
  useReducedMotion,
} from "motion/react";
import * as m from "motion/react-m";

import { durationExplanatorySeconds, easeInOut } from "@/lib/motion-tokens";

function loadDomAnimation() {
  return import("./dom-animation").then((module) => module.default);
}

export function AutomationDecisionDial() {
  const dialRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(dialRef, { once: true, amount: 0.45 });
  const shouldReduceMotion = useReducedMotion();
  const shouldAnimate = isInView && !shouldReduceMotion;

  return (
    <div ref={dialRef} data-automation-fit-dial="" aria-hidden="true">
      <MotionConfig reducedMotion="user">
        <LazyMotion features={loadDomAnimation} strict>
          <svg viewBox="0 0 600 600" role="presentation">
            <circle data-dial-ring="outer" cx="300" cy="300" r="230" />
            <circle data-dial-ring="inner" cx="300" cy="300" r="150" />
            <path data-dial-arc="rule" d="M 82 225 A 230 230 0 0 1 320 71" />
            <path
              data-dial-arc="context"
              d="M 518 375 A 230 230 0 0 1 280 529"
            />
            <path data-dial-axis="" d="M 64 300 H 536" />
            <m.g
              data-dial-needle=""
              initial={false}
              animate={
                shouldAnimate
                  ? { rotate: [0, -40, 42, -26, 18, -8, 0] }
                  : { rotate: 0 }
              }
              transition={{
                duration: durationExplanatorySeconds,
                ease: easeInOut,
              }}
              style={{
                transformBox: "view-box",
                transformOrigin: "300px 300px",
              }}
            >
              <path data-dial-needle-line="" d="M 300 300 L 426 203" />
            </m.g>
            <circle data-dial-node="start" cx="64" cy="300" r="7" />
            <circle data-dial-node="end" cx="536" cy="300" r="7" />
            <circle data-dial-core="" cx="300" cy="300" r="42" />
            <circle data-dial-center="" cx="300" cy="300" r="9" />
          </svg>
          <span data-dial-label="rule">Regra</span>
          <span data-dial-label="decision">Ponto de decisão</span>
          <span data-dial-label="context">Contexto</span>
        </LazyMotion>
      </MotionConfig>
    </div>
  );
}
