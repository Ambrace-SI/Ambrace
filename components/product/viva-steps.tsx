"use client";

import { useRef, useState, type KeyboardEvent } from "react";

import {
  ChooseScreen,
  LiveScreen,
  ReportScreen,
} from "@/components/product/app-screen";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    title: "Choose a chapter",
    body: "Choose from 1,400+ NCERT and CBSE chapters, class 5 to 12, or the viva a teacher has set.",
    Screen: ChooseScreen,
  },
  {
    title: "Talk it through",
    body: "Ambrace asks, listens and follows up on what you actually said. In English, Hindi or Hinglish.",
    Screen: LiveScreen,
  },
  {
    title: "Read your report",
    body: "What went well, what is not secure yet, and one next goal. No marks.",
    Screen: ReportScreen,
  },
];

const MOVE: Record<string, number> = {
  ArrowDown: 1,
  ArrowRight: 1,
  ArrowUp: -1,
  ArrowLeft: -1,
};

/** The three steps of a viva as tabs, each showing the app at that moment. */
export function VivaSteps() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const { Screen } = STEPS[current];

  function onKeyDown(event: KeyboardEvent) {
    const move = MOVE[event.key];
    // With a modifier the arrows belong to the browser (Alt+Left is Back).
    if (!move || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const next = (current + move + STEPS.length) % STEPS.length;
    setCurrent(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="mt-10 grid lg:mt-14 items-center gap-x-14 gap-y-8 lg:grid-cols-[4fr_8fr]">
      <div
        role="tablist"
        aria-label="How a viva works"
        aria-orientation="vertical"
        className="flex flex-col gap-1"
      >
        {STEPS.map((step, i) => (
          <button
            key={step.title}
            ref={(node) => {
              tabs.current[i] = node;
            }}
            type="button"
            role="tab"
            id={`viva-step-${i}`}
            aria-controls="viva-step-panel"
            aria-selected={i === current}
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
            onKeyDown={onKeyDown}
            className={cn(
              "cursor-pointer rounded-3xl border px-6 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              i === current
                ? "bg-card"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <span className="font-heading text-[22px] font-medium tracking-[-0.02em]">
              {step.title}
            </span>
            {i === current && (
              <span className="mt-2 block text-muted-foreground">
                {step.body}
              </span>
            )}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="viva-step-panel"
        aria-labelledby={`viva-step-${current}`}
      >
        <Screen />
      </div>
    </div>
  );
}
