"use client";

import { useState } from "react";

import { quietAction } from "@/components/site/actions";

/**
 * One real question, before anyone signs up: the visitor answers it out loud,
 * then sees that Ambrace asks a better question instead of marking them.
 */
export function TryQuestion() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-start">
      <h2 className="font-heading text-xl font-medium tracking-[-0.01em]">
        Try one. Answer out loud.
      </h2>
      <p className="mt-6 max-w-4xl font-heading text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.2] tracking-[-0.035em] text-balance">
        If you took a ball to the Moon, what would change: its mass, its weight,
        or both?
      </p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="follow-up"
        onClick={() => setOpen(!open)}
        className={`${quietAction} mt-10 cursor-pointer`}
      >
        What would Ambrace ask next?
      </button>
      <div id="follow-up" hidden={!open}>
        {open && (
          <p className="mt-7 max-w-2xl text-lg text-muted-foreground">
            If you said both, Ambrace would not mark you wrong. It would ask:{" "}
            <span className="text-foreground">
              “Has the amount of matter in the ball changed?”
            </span>{" "}
            The ball is the same, so its mass stays the same. Only its weight
            changes. If you said that, Ambrace would ask you why.
          </p>
        )}
      </div>
    </div>
  );
}
