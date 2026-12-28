import { ArrowUpRightIcon, CheckIcon } from "lucide-react";
import Link from "next/link";

import { PartnerLogo } from "@/components/landing/partner-logo";
import { NightSky } from "@/components/landing/night-sky";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import {
  ClassInsightScreen,
  MobileHomeScreen,
  ReportScreen,
} from "@/components/product/app-screen";
import { TryQuestion } from "@/components/product/try-question";
import { VivaSteps } from "@/components/product/viva-steps";
import { BookSchoolDemo, TryNow } from "@/components/site/actions";
import { DemoFilm } from "@/components/site/demo-film";
import { Fact } from "@/components/site/fact";
import { SectionHeading } from "@/components/site/section-heading";
import { BACKERS, CONTACT, FOUNDERS, SAFETY } from "@/lib/site";

/*
 * The landing page's sections, in reading order. Each is a plain server
 * component; motion comes from <Reveal> and <SectionHeading>.
 */

const card = "rounded-3xl border bg-card";

/**
 * Who backs us, along the bottom of the first screen. It shares the front
 * hill's colour and has no border, so the hill runs straight into it: the
 * backers sit on the ground of the scene, not in a separate band.
 */
export function BackedByStrip() {
  return (
    <section aria-labelledby="backed-strip" className="bg-hill-front">
      <div className="mx-auto flex max-w-[90rem] flex-wrap items-start justify-center gap-x-12 gap-y-4 px-6 pt-1 pb-3">
        <h2
          id="backed-strip"
          // Level with the logos, which all sit in a box of the same height.
          className="flex h-9 items-center font-mono text-xs font-normal tracking-[0.14em] text-foreground/70 uppercase"
        >
          Backed by
        </h2>
        {BACKERS.map((backer) => (
          <div
            key={backer.name}
            className="flex flex-col items-center gap-1 text-center"
          >
            {/* Every logo sits in the same height box, so the labels line up. */}
            <div className="flex h-9 items-center">
              <PartnerLogo
                backer={backer}
                // A long wordmark sits shorter than a square seal, so each
                // logo carries about the same visual weight.
                className={
                  backer.logo && backer.logo.width / backer.logo.height > 4
                    ? "h-5 text-[17px]"
                    : "h-9 text-[17px]"
                }
              />
            </div>
            <div className="flex flex-col items-center leading-tight">
              {backer.nameBesideLogo && (
                <span className="text-[15px] font-semibold">{backer.name}</span>
              )}
              {backer.support && (
                <span className="text-sm text-foreground/75">
                  {backer.support}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** The product in one sentence, and the film that shows it. */
export function WhatItIs() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:py-32">
      <SectionHeading id="what">
        A voice AI that asks you to explain what you learned.
      </SectionHeading>
      <Reveal delay={0.1}>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          A viva is a short spoken exam. Ambrace holds one on an NCERT chapter,
          listens to the answers, and shows what a student understands and what
          to work on next.
        </p>
        <Link
          href="/product/"
          className="mt-5 inline-flex min-h-11 items-center font-medium underline underline-offset-4"
        >
          Explore the product
        </Link>
      </Reveal>
      <Reveal delay={0.15} className="mt-8 lg:mt-12">
        <DemoFilm poster />
      </Reveal>
    </section>
  );
}

/** A real question to answer before signing up. */
export function TryOne() {
  return (
    <section className="border-y bg-band">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <TryQuestion />
      </div>
    </section>
  );
}

const STORY = [
  {
    tag: "In class",
    title: "One teacher. Sixty students.",
    body: "The teacher explains a topic once, with one example. Some students understand. Many don’t, but the class has to move on.",
  },
  {
    tag: "The student",
    title: "“I didn’t get it. Can you explain it another way?”",
    body: "Most children never ask. They feel shy, or there is no time. So they learn the answer by heart, without really understanding it.",
  },
  {
    tag: "Why we built Ambrace",
    title: "We were those students too.",
    body: "Now every child can have a patient examiner: one who asks, listens, and shows them what to work on next. That is Ambrace.",
    warm: true,
  },
];

export function Why() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-20 pb-10 lg:pt-32 lg:pb-22">
      <SectionHeading label="Why we exist" id="why">
        Every child learns differently. A classroom teaches everyone the same
        way.
      </SectionHeading>
      <ol className="mt-12 grid lg:mt-16 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {STORY.map((beat, i) => (
          <RevealItem
            key={beat.tag}
            delay={i * 0.1}
            className="mb-8 border-t pr-6 lg:mb-10"
          >
            <p
              className={`mt-6 font-mono text-xs tracking-[0.1em] uppercase ${beat.warm ? "text-ember-text" : "text-muted-foreground"}`}
            >
              {beat.tag}
            </p>
            <p className="mt-3.5 font-heading text-[22px] leading-snug font-medium tracking-[-0.02em]">
              {beat.title}
            </p>
            <p className="mt-3.5 text-[17px] text-muted-foreground">
              {beat.body}
            </p>
          </RevealItem>
        ))}
      </ol>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="border-y bg-band">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-32">
        <SectionHeading id="how">
          Take a viva. Find out how you learn.
        </SectionHeading>
        <VivaSteps />
      </div>
    </section>
  );
}

const FOR_SCHOOLS = [
  "Students join with one code",
  "Every student’s report in one place",
  "Class insight: what the class is missing and who to help first",
];

/** The two ways in: a student on their own, or a school with its classes. */
export function TwoWaysIn() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:py-32">
      <SectionHeading id="for-whom">
        For one student, or a whole class.
      </SectionHeading>
      <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-[7fr_5fr]">
        <Reveal
          className={`${card} flex flex-col overflow-hidden pt-7 pl-6 sm:pt-9 sm:pl-9`}
        >
          <div className="flex flex-col items-start pr-6 pb-8 sm:pr-9 sm:pb-10">
            <h3 className="text-[26px] leading-tight font-medium tracking-[-0.02em]">
              Students and families
            </h3>
            <p className="mt-3 mb-7 max-w-md text-muted-foreground">
              Start on your own, at home, on any chapter you are studying. No
              school account needed. Free during early access.
            </p>
            <TryNow />
          </div>
          <ReportScreen className="mt-auto -mb-px rounded-r-none rounded-bl-none" />
        </Reveal>
        <Reveal
          delay={0.1}
          className={`${card} flex flex-col overflow-hidden pt-7 pl-6 sm:pt-9 sm:pl-9`}
        >
          <div className="flex flex-col items-start pr-6 pb-8 sm:pr-9 sm:pb-10">
            <h3 className="text-[26px] leading-tight font-medium tracking-[-0.02em]">
              Schools and teachers
            </h3>
            <p className="mt-3 text-muted-foreground">
              Set one viva for the class and see what to teach again before the
              next lesson.
            </p>
            <ul className="mt-6 mb-7 flex flex-col gap-3">
              {FOR_SCHOOLS.map((line) => (
                <li key={line} className="flex gap-3">
                  <CheckIcon
                    aria-hidden="true"
                    className="mt-0.5 size-5 flex-none text-ember-text"
                  />
                  {line}
                </li>
              ))}
            </ul>
            <BookSchoolDemo />
          </div>
          <ClassInsightScreen
            shape="card"
            className="mt-auto -mb-px rounded-r-none rounded-bl-none"
          />
        </Reveal>
      </div>
    </section>
  );
}

/** The questions a parent or a principal asks before anything else. */
export function Safety() {
  return (
    <section className="border-y bg-band">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-10 px-6 py-16 lg:grid-cols-[4fr_8fr] lg:py-24">
        <div>
          <SectionHeading id="safe" size="small">
            No marks. Safe to get it wrong.
          </SectionHeading>
          <Link
            href="/privacy/"
            className="mt-4 inline-flex min-h-11 items-center font-medium underline underline-offset-4"
          >
            Read our privacy policy
          </Link>
        </div>
        <dl className="grid gap-x-9 gap-y-7 sm:grid-cols-3">
          {SAFETY.slice(0, 3).map(([term, text]) => (
            <Fact key={term} term={term} text={text} />
          ))}
        </dl>
      </div>
    </section>
  );
}

export function AppComingSoon() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:py-32">
      <Reveal className="grid items-center gap-x-12 overflow-hidden rounded-3xl border bg-sky px-4 sm:px-7 lg:grid-cols-[7fr_5fr] lg:px-16">
        <div className="px-3 pt-10 pb-10 sm:px-0 lg:py-18">
          <h2 className="text-[clamp(1.875rem,3.4vw,2.875rem)] leading-[1.1] font-medium tracking-[-0.04em] text-balance">
            The Ambrace app is coming soon.
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Your vivas and reports, in your pocket. Android comes first. Until
            then, Ambrace works in your phone’s browser.
          </p>
        </div>
        {/* Cropped below the chapter's name, where the screen is empty. */}
        <div className="aspect-[5/7] w-full max-w-[280px] self-end justify-self-center overflow-hidden rounded-t-[44px] border border-b-0 border-[#55536a] bg-[#0b0b10] px-2 pt-2 lg:mt-12">
          <MobileHomeScreen className="rounded-t-[35px] rounded-b-none border-0 shadow-none" />
        </div>
      </Reveal>
    </section>
  );
}

const NOTICED = [
  ["Good at", "Mirrors and how light bounces"],
  ["Needs a little more practice", "How lenses bend light"],
  ["Understands best with", "Stories and things from daily life"],
  ["Examples they enjoy", "Cricket, cooking and shopping"],
] as const;

const ROADMAP = [
  {
    when: "Now",
    title: "Viva and report",
    body: "Talk through a chapter, and get an honest report on what you know and what to work on.",
    live: true,
  },
  {
    when: "Next",
    title: "Your plan and lessons",
    body: "A study plan made for you, then explanations and practice in the way you learn best. Ambrace will get to know you, like a good teacher does.",
  },
  {
    when: "Later",
    title: "A companion for every learner",
    body: "One that grows with you from class to class, in the languages you think in, alongside your teachers and family.",
  },
];

/** What works today, what follows, and a look at the next part. */
export function WhatsNext() {
  return (
    <section className="border-t bg-band">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <SectionHeading size="small" id="next">
          Starting simple. Going deep.
        </SectionHeading>
        <div className="mt-8 grid items-center gap-x-20 gap-y-10 lg:mt-12 lg:grid-cols-2">
          <ol>
            {ROADMAP.map((step, i) => (
              <RevealItem
                key={step.when}
                delay={i * 0.1}
                className="grid gap-x-6 gap-y-2 border-t py-6 sm:grid-cols-[5rem_1fr]"
              >
                <span
                  className={`inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase sm:h-7 ${step.live ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <span
                    className={`size-[7px] rounded-full ${step.live ? "bg-ember" : "bg-border"}`}
                  />
                  {step.when}
                </span>
                <div>
                  <h3 className="text-[22px] leading-tight font-medium tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">{step.body}</p>
                </div>
              </RevealItem>
            ))}
          </ol>
          <Reveal delay={0.15} className={`${card} overflow-hidden`}>
            <div className="flex items-center justify-between border-b px-6 py-4 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                Next: what Ambrace will notice
              </span>
              Example
            </div>
            <dl className="px-6 py-2">
              {NOTICED.map(([label, value]) => (
                <div key={label} className="border-b py-3.5 last:border-0">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 text-lg">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Who is behind Ambrace: the founders, then the people who back us. */
export function Team() {
  return (
    <section className="border-t">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <SectionHeading size="small" id="team">
          Built by the students who needed it.
        </SectionHeading>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          We want to change how the world learns, one learner at a time.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {FOUNDERS.map((founder, i) => (
            <Reveal
              key={founder.name}
              delay={i * 0.1}
              className={`${card} flex items-start gap-5 p-6 sm:gap-7 sm:p-8`}
            >
              <div
                aria-hidden="true"
                className="flex size-18 flex-none items-center justify-center rounded-full border bg-background font-heading text-2xl text-muted-foreground sm:size-24"
              >
                {founder.initials}
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <p className="font-mono text-xs tracking-[0.1em] text-ember-text uppercase">
                  {founder.role}
                </p>
                <h3 className="text-2xl leading-tight font-medium tracking-[-0.02em]">
                  {founder.name}
                </h3>
                {founder.from && (
                  <p className="text-[15px] text-muted-foreground">
                    {founder.from}
                  </p>
                )}
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-medium hover:underline"
                >
                  LinkedIn
                  <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">
                    profile of {founder.name} (opens in a new tab)
                  </span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <h2
          id="backers"
          className="mt-16 text-2xl font-medium tracking-[-0.02em] lg:mt-20"
        >
          In good company, early.
        </h2>
        <ul className="mt-5 grid gap-x-16 md:grid-cols-2">
          {BACKERS.map((backer) => (
            <li
              key={backer.name}
              className="grid grid-cols-[6.5rem_1fr] items-center gap-5 border-t py-4 sm:grid-cols-[9rem_1fr]"
            >
              <PartnerLogo
                backer={backer}
                className="h-auto max-h-11 max-w-full object-contain"
              />
              <p className="text-[15px] leading-normal text-muted-foreground">
                {backer.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="relative overflow-hidden border-t bg-sky">
      <NightSky count={50} seed={53} className="inset-0" />
      <Reveal className="relative mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center lg:py-36">
        <h2 className="text-[clamp(2.25rem,5.4vw,4.5rem)] leading-[1.04] font-medium tracking-[-0.045em] text-balance">
          Sixty students. Sixty ways in.{" "}
          <span className="text-muted-foreground">
            One teacher with time for each.
          </span>
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <TryNow />
          <BookSchoolDemo />
        </div>
        <p className="mt-8 text-muted-foreground">
          Schools, partners and press:{" "}
          <a
            href={`mailto:${CONTACT.business}`}
            className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4"
          >
            {CONTACT.business}
          </a>
        </p>
      </Reveal>
    </section>
  );
}
