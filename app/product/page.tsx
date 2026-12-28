import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import {
  ClassInsightScreen,
  LiveScreen,
} from "@/components/product/app-screen";
import { ReportEvidence } from "@/components/product/report-evidence";
import { Reveal } from "@/components/motion/reveal";
import { BookSchoolDemo, TryNow } from "@/components/site/actions";
import { DemoFilm } from "@/components/site/demo-film";
import { SectionHeading } from "@/components/site/section-heading";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { NAV } from "@/lib/site";

const TITLE = "The AI viva for classes 5 to 12";
const DESCRIPTION =
  "Ambrace is a voice AI. It listens to a student explain a chapter, asks follow-up questions, and reports what they understand. Early access is free.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Ambrace",
    title: TITLE,
    description: DESCRIPTION,
    url: "https://ambrace.in/product/",
  },
};

const FACTS = [
  ["1,400+", "NCERT and CBSE chapters, from class 5 to class 12"],
  ["5", "minutes for one viva"],
  ["4", "stages for each idea, from Starting out to Going further"],
] as const;

const FOR_TEACHERS = [
  ["One code to join", "Share a link or a code. Students join by themselves."],
  ["Set a viva on any chapter", "Pick the chapter, the topics and a due date."],
  [
    "Know what to teach again",
    "Class insight shows what is missing and who to help first.",
  ],
] as const;

const SAFETY = [
  [
    "No voice recordings",
    "We keep the written transcript and the report. We do not keep the audio.",
  ],
  [
    "Teachers see the report",
    "Only for the vivas they set, and never the transcript.",
  ],
  [
    "It stays on the chapter",
    "The examiner keeps to the subject and topics the student chose.",
  ],
  [
    "Families decide",
    "Under 18, a parent or guardian agrees first. An account can be deleted.",
  ],
] as const;

const QUESTIONS = [
  [
    "What is a viva?",
    "A short spoken exam. Someone asks, you explain in your own words, and they follow up on what you said.",
  ],
  [
    "What does it cost?",
    "Nothing right now. Early access is free for students, families, teachers and schools.",
  ],
  [
    "Does it give marks?",
    "No. The report says what went well, what is not secure yet and what to do next.",
  ],
  [
    "Do I need a school to use it?",
    "No. Any student from class 5 to 12 can sign up, and so can any teacher. If you are under 18, ask a parent or guardian first.",
  ],
  [
    "What does Ambrace keep?",
    "Your account details, such as your name, email, phone number and class, the written transcript and the report. We do not keep recordings of your voice.",
  ],
  [
    "I am a parent. How do I see progress?",
    "Open the report with your child. It is one page, in plain words, and shows what to work on next.",
  ],
  ["What do I need?", "A browser, a microphone and a quiet corner."],
  [
    "Is there a mobile app?",
    "It is coming soon, on Android first. Until then, Ambrace works in your phone’s browser.",
  ],
  [
    "Which AI is behind it?",
    "Google’s Gemini Live holds the spoken conversation. A separate AI model writes the report, and our own code checks its quotes against what the student said.",
  ],
] as const;

/** Everything the product is, for students, families, teachers and schools. */
export default function ProductPage() {
  return (
    <>
      <div className="overflow-hidden border-b bg-sky">
        <SiteHeader links={NAV} />
        <div className="mx-auto grid max-w-7xl items-center gap-x-14 gap-y-12 px-6 pt-10 pb-24 lg:grid-cols-[5fr_7fr]">
          <div>
            <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] font-medium tracking-[-0.04em] text-balance">
              {TITLE}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Ambrace is a voice AI. It listens to a student explain a chapter,
              asks follow-up questions, and reports what they understand.
            </p>
            <p className="mt-5 text-lg font-medium">
              Early access is free for everyone.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <TryNow />
              <DemoFilm />
            </div>
          </div>
          <LiveScreen />
        </div>
      </div>

      <main>
        <Section>
          <SectionHeading id="example">
            Every point in the report comes from something the student said.
          </SectionHeading>
          <Lead>Choose a point to see the answer behind it.</Lead>
          <ReportEvidence />
        </Section>

        <Section band>
          <SectionHeading id="students">
            For students, on their own syllabus
          </SectionHeading>
          <Reveal className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
            {FACTS.map(([figure, text], i) => (
              <div
                key={figure}
                className={`flex min-h-52 flex-col justify-between gap-10 rounded-3xl border bg-card p-8 ${i === 0 ? "sm:max-lg:col-span-2" : ""}`}
              >
                <p className="font-heading text-[clamp(2.75rem,5vw,4.5rem)] leading-none font-medium tracking-[-0.05em]">
                  {figure}
                </p>
                <p className="text-muted-foreground">{text}</p>
              </div>
            ))}
            <div className="flex flex-col justify-between gap-6 rounded-3xl border bg-card p-8 sm:col-span-2 lg:flex-row lg:items-center">
              <p className="font-heading text-[clamp(1.625rem,3vw,2.625rem)] leading-tight font-medium tracking-[-0.03em]">
                English, <span lang="hi">हिंदी</span>, Hinglish
              </p>
              <p className="text-muted-foreground lg:max-w-xs">
                Speak the way you think. The examiner answers in the same
                language.
              </p>
            </div>
            <div className="flex flex-col justify-between gap-6 rounded-3xl bg-ember p-8 text-ember-foreground sm:max-lg:col-span-2">
              <p className="font-heading text-[26px] leading-tight font-medium tracking-[-0.02em]">
                <span className="block">No marks.</span>{" "}
                <span className="block">No ranks.</span>
              </p>
              <p>It is safe to be wrong out loud.</p>
            </div>
          </Reveal>
        </Section>

        <section
          id="teachers"
          className="mx-auto grid max-w-7xl scroll-mt-10 items-center gap-x-16 gap-y-12 px-6 py-28 lg:grid-cols-[7fr_5fr]"
        >
          <Reveal>
            <ClassInsightScreen />
          </Reveal>
          <div>
            <SectionHeading size="small">
              For teachers, the class at a glance
            </SectionHeading>
            <dl className="mt-8 flex flex-col gap-5">
              {FOR_TEACHERS.map(([term, text]) => (
                <Fact key={term} term={term} text={text} />
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap gap-3">
              <TryNow />
              <BookSchoolDemo />
            </div>
          </div>
        </section>

        <Section band>
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[5fr_7fr]">
            <div>
              <SectionHeading id="safety" size="small">
                Safe to get it wrong
              </SectionHeading>
              <Lead>
                Students explain more when nobody is keeping score. So there are
                no marks, and teachers never read the conversation.
              </Lead>
              <Link
                href="/privacy/"
                className="mt-4 inline-flex min-h-11 items-center font-medium underline underline-offset-4"
              >
                Read our privacy policy
              </Link>
            </div>
            <dl className="grid gap-x-9 gap-y-10 sm:grid-cols-2">
              {SAFETY.map(([term, text]) => (
                <Fact key={term} term={term} text={text} />
              ))}
            </dl>
          </div>
        </Section>

        <Section>
          <SectionHeading id="early-access">
            Early access is free for everyone.
          </SectionHeading>
          <Lead>
            Every chapter, every report and the full teacher side. No card
            needed.
          </Lead>
          <div className="mt-8 flex flex-wrap gap-3">
            <TryNow />
            <BookSchoolDemo />
          </div>
        </Section>

        <Section band>
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[4fr_8fr]">
            <SectionHeading id="questions" size="small">
              Questions
            </SectionHeading>
            <div>
              {QUESTIONS.map(([question, answer]) => (
                <details key={question} className="group border-b">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-heading text-lg font-medium tracking-[-0.015em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                    {question}
                    <span
                      aria-hidden="true"
                      className="text-2xl leading-none font-normal transition-transform group-open:rotate-45 motion-reduce:transition-none"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pr-10 pb-6 text-muted-foreground">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Section>

        <section className="mx-auto max-w-4xl px-6 py-36 text-center">
          <SectionHeading>Pick a chapter. Explain it out loud.</SectionHeading>
          <div className="mt-10 flex justify-center">
            <TryNow />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function Section({ band, children }: { band?: boolean; children: ReactNode }) {
  return (
    <section className={band ? "border-y bg-band" : undefined}>
      <div className="mx-auto max-w-7xl px-6 py-28">{children}</div>
    </section>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{children}</p>
  );
}

function Fact({ term, text }: { term: string; text: string }) {
  return (
    <div>
      <dt className="font-heading text-lg leading-snug font-medium tracking-[-0.015em]">
        {term}
      </dt>
      <dd className="mt-1.5 text-muted-foreground">{text}</dd>
    </div>
  );
}
