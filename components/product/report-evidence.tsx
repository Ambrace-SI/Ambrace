"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

const POINTS = [
  {
    kind: "What went well",
    text: "You knew gravity is weaker on the Moon.",
    quote: "the Moon has less gravity",
  },
  {
    kind: "Mass and weight: Building",
    text: "At first you said both change. After a hint, you worked out that only the weight does.",
    quote: "Both will become less",
  },
  {
    kind: "Your next goal",
    text: "Explain why a ball weighs less on the Moon but is still the same ball.",
    quote: "it’s the same ball. So only the weight changes.",
  },
];

/**
 * A sample viva beside its report. Choosing a point in the report lights up
 * the student's own words behind it.
 */
export function ReportEvidence() {
  const [current, setCurrent] = useState(1);
  const words = (point: number, text: string) => (
    <mark
      data-lit={point === current}
      className="-mx-1 rounded-md box-decoration-clone bg-transparent px-1 py-0.5 text-inherit transition-colors data-[lit=true]:bg-ember data-[lit=true]:text-ember-foreground"
    >
      {text}
    </mark>
  );

  return (
    <div className="mt-14 grid gap-x-14 gap-y-10 lg:grid-cols-2">
      <div className="flex flex-col gap-6 text-xl leading-normal">
        <Turn who="Examiner">
          If you took this ball to the Moon, what would change: its mass, its
          weight, or both?
        </Turn>
        <Turn who="Deepika" student>
          {words(1, "Both will become less,")} because{" "}
          {words(0, "the Moon has less gravity.")}
        </Turn>
        <Turn who="Examiner">
          You’re right about gravity. Has the amount of matter in the ball
          changed?
        </Turn>
        <Turn who="Deepika" student>
          Oh. No, {words(2, "it’s the same ball. So only the weight changes.")}
        </Turn>
      </div>

      <div className="flex flex-col gap-3">
        {POINTS.map((point, i) => (
          <button
            key={point.kind}
            type="button"
            aria-pressed={i === current}
            onClick={() => setCurrent(i)}
            className={cn(
              "cursor-pointer rounded-3xl border bg-card px-6 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              i === current
                ? "border-ember-text"
                : "hover:border-muted-foreground",
            )}
          >
            <span className="block text-sm text-muted-foreground">
              {point.kind}
            </span>
            <span className="mt-1 block font-heading text-xl leading-snug font-medium tracking-[-0.015em]">
              {point.text}
            </span>
            {i === current && (
              <span className="mt-2 block text-muted-foreground">
                Deepika said: “{point.quote}”
              </span>
            )}
          </button>
        ))}
        {/* The lit words are often off screen, so say which ones they are. */}
        <p role="status" className="sr-only">
          Deepika said: “{POINTS[current].quote}”
        </p>
        <p className="text-sm text-muted-foreground">
          An example, not a real student.
        </p>
      </div>
    </div>
  );
}

function Turn({
  who,
  student,
  children,
}: {
  who: string;
  student?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p
        className={cn(
          "text-sm",
          student ? "text-ember-text" : "text-muted-foreground",
        )}
      >
        {who}
      </p>
      <p className={student ? undefined : "text-muted-foreground"}>
        {children}
      </p>
    </div>
  );
}
