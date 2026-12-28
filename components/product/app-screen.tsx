import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/*
 * Ambrace's own screens, drawn in code for the site: choosing a chapter, the
 * live viva, the report, the teacher's class insight and the mobile app's home,
 * all for one sample class and one chapter.
 *
 * Every size is in em and the root size follows the frame's width, so a screen
 * looks the same at any size. They are pictures, not controls: each is one
 * image to a screen reader, with its own description. They keep the app's day
 * colours on both themes, as a screenshot would.
 */

type Shape = "window" | "card" | "phone";

// On a phone a whole window would be too small to read. The text gets a size
// of its own (its small labels are 11px), and the frame is as tall as it needs.
const ON_A_PHONE = "max-sm:min-h-0 max-sm:text-[clamp(13.75px,4cqw,18px)]";

// Between a phone and a wide page the text stops shrinking at 12.5px, and the
// frame grows a little taller, by the same amount for every screen. A minimum
// height rather than an aspect ratio, which would grow the width as well.
const SHAPE: Record<Shape, string> = {
  window: `min-h-[max(62.5cqw,35em)] text-[max(1.75cqw,12.5px)] ${ON_A_PHONE}`,
  // A window until the page has columns, then larger text for a narrow one.
  card: `min-h-[max(62.5cqw,35em)] text-[max(1.75cqw,12.5px)] lg:min-h-0 lg:text-[max(2.7cqw,12.5px)] ${ON_A_PHONE}`,
  phone: "aspect-[9/17.8] text-[4.3cqw]",
};

function AppScreen({
  label,
  shape = "window",
  className,
  children,
}: {
  label: string;
  shape?: Shape;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "@container overflow-hidden rounded-2xl border border-[#0b0b10]/15 bg-[#f4f3ef] text-left text-[#0b0b10] shadow-[0_30px_70px_-40px_rgb(11_11_16/0.6)]",
        className,
      )}
    >
      <div className={cn("flex flex-col leading-[1.45]", SHAPE[shape])}>
        {shape !== "phone" && (
          <div
            className={cn(
              "flex h-[2.6em] flex-none items-center gap-[0.5em] bg-[#e3e1da] px-[1em] max-sm:hidden",
              shape === "card" && "lg:hidden",
            )}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="size-[0.75em] rounded-full bg-[#bdbac4]"
              />
            ))}
            <span className="ml-[1em] rounded-full bg-[#fbfaf7] px-[1.2em] py-[0.2em] text-[0.8em] text-[#55536a]">
              app.ambrace.in
            </span>
          </div>
        )}
        <div
          className={cn(
            "flex flex-1 flex-col items-center",
            shape === "phone"
              ? "px-[1.2em] py-[1.4em]"
              : "justify-center px-[3em] py-[2em] max-sm:px-[1.6em]",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function Label({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "block font-mono text-[0.8em] tracking-[0.1em] text-[#55536a] uppercase",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** The voice orb: the logo's two arcs, with the student as the warm point. */
function Orb() {
  return (
    <svg
      viewBox="8 8 104 104"
      fill="none"
      stroke="#0b0b10"
      strokeWidth="2"
      strokeLinecap="round"
      className="my-[1em] w-[9.5em] flex-none"
    >
      <path d="M53.05 20.61A40 40 0 0 0 53.05 99.39M66.95 20.61A40 40 0 0 1 66.95 99.39" />
      <circle cx="60" cy="60" r="20" stroke="#55536a" strokeWidth="1" />
      <circle
        className="breathe"
        cx="72"
        cy="50"
        r="5.5"
        fill="#ff6b4a"
        stroke="none"
      />
    </svg>
  );
}

const CHOICES = [
  ["Subject", "Science"],
  ["Chapter", "Exploring Forces"],
  ["Topics", "Whole chapter"],
] as const;

export function ChooseScreen({ className }: { className?: string }) {
  return (
    <AppScreen
      className={className}
      label="The Ambrace app: a Class 8 student choosing the Science chapter Exploring Forces, ready to start a viva."
    >
      <Orb />
      <Label>Class 8, CBSE</Label>
      <span className="font-heading text-[3.3em] leading-[1.15] tracking-[-0.03em] max-sm:text-[2.4em]">
        Hello, Deepika.
      </span>
      <span className="mt-[0.5em] mb-[2.2em] text-center text-[1.2em] text-[#55536a] max-sm:text-[1.05em]">
        Exploring Forces. Ready when you are.
      </span>
      <div className="flex w-[52em] max-w-full items-center gap-[1.2em] rounded-[1.4em] border border-[#0b0b10]/12 bg-white py-[0.9em] pr-[1em] pl-[1.6em] max-sm:flex-wrap">
        {CHOICES.map(([name, value]) => (
          <span
            key={name}
            className="flex-1 border-r border-[#cfcdd8] nth-3:border-0 max-sm:flex-[1_1_40%] max-sm:border-0"
          >
            <Label>{name}</Label>
            <span className="block font-medium">{value}</span>
          </span>
        ))}
        <span className="rounded-full bg-ember px-[1.6em] py-[0.8em] text-center font-medium text-ember-foreground max-sm:basis-full">
          Start viva
        </span>
      </div>
    </AppScreen>
  );
}

export function LiveScreen({ className }: { className?: string }) {
  return (
    <AppScreen
      className={className}
      label="A live viva in Ambrace. The examiner asks whether the amount of matter in the ball has changed. The student answers: Oh. No, it’s the same ball. So only the weight changes."
    >
      <div className="flex w-[44em] max-w-full justify-between">
        <Label>Science, Exploring Forces</Label>
        <Label>3:42</Label>
      </div>
      <Orb />
      <Label>Listening</Label>
      <div className="mt-[1.4em] flex w-[44em] max-w-full flex-col gap-[1em]">
        <div>
          <Label>Examiner</Label>
          <span className="block text-[1.2em] text-[#55536a]">
            You’re right about gravity. Has the amount of matter in the ball
            changed?
          </span>
        </div>
        <div>
          <Label className="text-[#c43d1c]">You</Label>
          <span className="block text-[1.2em]">
            Oh. No, it’s the same ball. So only the weight changes.
          </span>
        </div>
      </div>
      <div className="mt-[1.8em] flex w-[44em] max-w-full gap-[1em] text-center max-sm:hidden">
        <span className="rounded-full border border-[#cfcdd8] bg-white px-[1.2em] py-[0.8em]">
          Mute
        </span>
        <span className="flex-1 rounded-full border border-[#cfcdd8] bg-white px-[1.2em] py-[0.8em] font-medium">
          Finish and get my report
        </span>
      </div>
    </AppScreen>
  );
}

const IDEAS = [
  ["Gravity on the Moon", 3, "Got it"],
  ["Mass and weight", 2, "Building"],
  ["Measuring weight", 1, "Starting out"],
] as const;

export function ReportScreen({ className }: { className?: string }) {
  return (
    <AppScreen
      className={className}
      label="A viva report in Ambrace: a short summary, one next goal, and how far along the student is on each idea. There are no marks."
    >
      <div className="flex w-[46em] max-w-full flex-col gap-[1.1em]">
        <div>
          <Label>Class 8, Science</Label>
          <span className="block font-heading text-[2em] leading-[1.3] tracking-[-0.02em]">
            Exploring Forces
          </span>
        </div>
        <span className="block text-[1.15em] max-sm:hidden">
          You know that gravity is weaker on the Moon. At first you said mass
          changes too, then you worked out why it doesn’t.
        </span>
        <div className="rounded-[1em] border border-l-[0.3em] border-[#0b0b10]/10 border-l-ember bg-white px-[1.3em] py-[1em]">
          <Label>Your next goal</Label>
          <span className="block text-[1.15em] font-medium">
            Explain why a ball weighs less on the Moon but is still the same
            ball.
          </span>
        </div>
        <div>
          <Label>Where you are on each idea</Label>
          {IDEAS.map(([idea, stage, name]) => (
            <div
              key={idea}
              className="flex items-center justify-between border-b border-[#cfcdd8] py-[0.5em]"
            >
              <span>{idea}</span>
              <span className="flex items-center gap-[0.35em]">
                {[1, 2, 3, 4].map((dot) => (
                  <span
                    key={dot}
                    className={cn(
                      "size-[0.6em] rounded-full",
                      dot <= stage ? "bg-[#0b0b10]" : "bg-[#c4c2cd]",
                    )}
                  />
                ))}
                <span className="ml-[0.4em]">{name}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </AppScreen>
  );
}

const MISSING = [
  [
    "Why mass stays the same when weight changes.",
    "Typical mix-up: mass gets smaller when gravity does.",
    "4 students",
  ],
  [
    "Friction acts against the motion.",
    "Typical mix-up: friction pushes things forward.",
    "3 students",
  ],
] as const;

const HELP_FIRST = [
  ["Aarav Mehta", "Uses mass and weight as the same thing."],
  ["Zoya Khan", "Unsure which way friction acts."],
] as const;

/** What a teacher sees once a class has finished: the class insight. */
export function ClassInsightScreen({
  shape,
  className,
}: {
  shape?: Shape;
  className?: string;
}) {
  return (
    <AppScreen
      shape={shape}
      className={className}
      label="Class insight in Ambrace, with sample students: what the class is missing, who to help first, and an idea for the next lesson."
    >
      <div className="flex w-[46em] max-w-full flex-col gap-[1em]">
        <div>
          <span className="block text-[1.25em] font-medium">Class insight</span>
          <span className="block text-[#55536a]">
            From 9 students’ reports · Exploring Forces
          </span>
        </div>
        <div className="flex flex-col gap-[0.5em]">
          <Label>What the class is missing</Label>
          {MISSING.map(([idea, mixUp, count], i) => (
            <div key={idea} className={cn(i > 0 && "max-sm:hidden")}>
              <span className="block text-[1.1em] font-medium">{idea}</span>
              <span className="block text-[#55536a]">
                {mixUp}{" "}
                <span className="whitespace-nowrap underline">{count}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-[0.5em]">
          <Label>Who to help first</Label>
          {HELP_FIRST.map(([name, reason], i) => (
            <div key={name} className={cn(i > 0 && "max-sm:hidden")}>
              <span className="block text-[1.1em] font-medium">{name}</span>
              <span className="block text-[#55536a]">{reason}</span>
            </div>
          ))}
        </div>
        <div className={cn("max-sm:hidden", shape === "card" && "lg:hidden")}>
          <Label>Ideas for the next lesson</Label>
          <span className="mt-[0.4em] block text-[1.1em]">
            Weigh one object on Earth and on the Moon, on paper, in pairs.
          </span>
        </div>
      </div>
    </AppScreen>
  );
}

/** The app's raised white keys. */
const KEY =
  "rounded-[0.8em] bg-[#fbfaf9] shadow-[0_0.15em_0.4em_rgb(11_11_16/0.18)]";

const PICKED = [
  ["Subject", "Science"],
  ["Chapter", "Exploring Forces"],
  ["Topic", "Entire chapter"],
] as const;

/** The mobile app's home: the dial, the chapter and one key to start. */
export function MobileHomeScreen({ className }: { className?: string }) {
  return (
    <AppScreen
      shape="phone"
      className={cn("bg-[#ecebf2]", className)}
      label="The Ambrace mobile app: the Science chapter Exploring Forces is chosen and ready to start."
    >
      <div className="flex w-full items-center justify-between px-[0.8em] font-medium">
        <span>9:41</span>
        <span className="h-[0.8em] w-[1.6em] rounded-[0.25em] bg-[#0b0b10]" />
      </div>
      <div className="mt-[1.6em] flex w-full items-center justify-between">
        <span className={cn(KEY, "grid size-[3em] place-items-center")}>
          <span className="h-[0.9em] w-[1.1em] border-y-[0.14em] border-[#0b0b10]" />
        </span>
        <span className={cn(KEY, "px-[1.1em] py-[0.75em] font-medium")}>
          English
        </span>
      </div>
      <div className="mt-[2.6em] grid size-[15em] flex-none place-items-center rounded-full bg-[#f3f2f5] shadow-[0.7em_0.9em_1.6em_rgb(11_11_16/0.16),-0.5em_-0.5em_1.2em_white]">
        <div className="grid size-[11.2em] place-items-center rounded-full bg-[#ecebf2] shadow-[inset_0.4em_0.5em_1em_rgb(11_11_16/0.14)]">
          <Orb />
        </div>
      </div>
      <span className="mt-[1.2em] font-heading text-[1.8em] tracking-[-0.02em]">
        Exploring Forces
      </span>
      <span className="text-[#55536a]">Science · Entire chapter</span>
      <div className="mt-auto flex w-full gap-[0.5em]">
        {PICKED.map(([name, value]) => (
          <span
            key={name}
            className={cn(KEY, "flex-auto px-[0.7em] py-[0.7em]")}
          >
            <span className="block text-[0.8em] text-[#55536a]">{name}</span>
            <span className="block text-[0.85em] font-semibold whitespace-nowrap">
              {value}
            </span>
          </span>
        ))}
      </div>
      <span className="mt-[0.6em] w-full rounded-[1em] bg-[#0b0b10] py-[1em] text-center text-[1.15em] font-medium text-white">
        Start
      </span>
    </AppScreen>
  );
}
