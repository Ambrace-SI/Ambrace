"use client";

import { useState } from "react";

import { AnimatedMark } from "@/components/brand/animated-mark";
import { TryNow, quietAction } from "@/components/site/actions";

/**
 * One real question, before anyone signs up: the visitor answers it out loud,
 * then sees that Ambrace asks a better question instead of marking them. The
 * reply has a place of its own beside the question, so nothing jumps.
 */
export function TryQuestion() {
  const [asked, setAsked] = useState(false);

  return (
    <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[6fr_5fr]">
      <div>
        <h2 className="font-heading text-xl font-medium tracking-[-0.01em]">
          Try one. Answer out loud.
        </h2>
        <p className="mt-5 font-heading text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.2] tracking-[-0.035em] text-balance">
          If you took a ball to the Moon, what would change: its mass, its
          weight, or both?
        </p>
      </div>
      <div className="flex flex-col items-start justify-center rounded-3xl border bg-card p-7 sm:p-9 lg:min-h-[27rem]">
        <AnimatedMark play={asked ? 1 : 0} className="-ml-1 size-12" />
        {asked ? (
          <div
            // The button that was pressed is gone, so the reply takes focus.
            ref={(node) => node?.focus({ preventScroll: true })}
            tabIndex={-1}
            className="animate-in duration-300 outline-none fade-in motion-reduce:animate-none"
          >
            <p className="mt-5 font-heading text-[clamp(1.5rem,2.3vw,1.75rem)] leading-tight font-medium tracking-[-0.02em] text-balance">
              “Has the amount of matter in the ball changed?”
            </p>
            <p className="mt-4 text-muted-foreground">
              If you said both, Ambrace would not mark you wrong. It would ask
              this, so you work it out: the ball is the same, so its mass stays
              the same. Only its weight changes. If you got it right, it would
              ask you why.
            </p>
            <div className="mt-7">
              <TryNow />
            </div>
          </div>
        ) : (
          <>
            <p className="mt-5 text-lg text-muted-foreground">
              Said your answer? Ambrace would not mark it. It would ask you
              something better.
            </p>
            <button
              type="button"
              onClick={() => setAsked(true)}
              className={`${quietAction} mt-7 cursor-pointer`}
            >
              See what Ambrace asks
            </button>
          </>
        )}
      </div>
    </div>
  );
}
