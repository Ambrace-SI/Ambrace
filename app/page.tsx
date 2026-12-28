import { Hero } from "@/components/landing/hero";
import {
  AppComingSoon,
  BackedByStrip,
  Closing,
  HowItWorks,
  Safety,
  Team,
  TryOne,
  TwoWaysIn,
  WhatItIs,
  WhatsNext,
  Why,
} from "@/components/landing/sections";
import { SiteFooter } from "@/components/site/site-footer";
import { NAV, appUrl } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* The backers sit along the bottom of the first screen. */}
      <Hero appUrl={appUrl()} links={NAV} footer={<BackedByStrip />} />
      <main>
        <WhatItIs />
        <TryOne />
        <Why />
        <HowItWorks />
        <TwoWaysIn />
        <Safety />
        <AppComingSoon />
        <WhatsNext />
        <Team />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}
