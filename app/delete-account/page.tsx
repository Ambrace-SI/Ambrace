import type { Metadata } from "next";

import { Part, PageShell } from "@/components/site/page-shell";
import { CONTACT, DELETION_REPLY_DAYS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete your Ambrace account",
  description:
    "How to delete your Ambrace account and its data, from the Android app, the web, or by email.",
};

/** Opens the reader's email app with the request already named. */
const DELETE_BY_EMAIL = `mailto:${CONTACT.founder}?subject=${encodeURIComponent(
  "Delete my Ambrace account",
)}`;

/**
 * The public page Google Play links to: how to delete an Ambrace account,
 * with or without the app, and what deleting removes. What it says about
 * keeping data must agree with the privacy policy.
 */
export default function DeleteAccountPage() {
  return (
    <PageShell
      eyebrow="Your account"
      title="Delete your Ambrace account"
      intro={
        <p>
          You can delete your Ambrace account, and everything stored with it,
          yourself at any time: in the Ambrace Android app or on the web. If you
          can&apos;t sign in, we&apos;ll delete it for you.
        </p>
      }
    >
      <Part id="in-the-app" title="In the Android app">
        <ol className="flex list-decimal flex-col gap-2 pl-5">
          <li>Open Ambrace and sign in.</li>
          <li>
            Open the menu, then tap your name at the bottom to open Profile.
          </li>
          <li>
            At the bottom of Profile, tap <strong>Delete account</strong>.
          </li>
          <li>
            Type DELETE, then tap <strong>Delete my account</strong>.
          </li>
        </ol>
      </Part>

      <Part id="on-the-web" title="On the web">
        <ol className="flex list-decimal flex-col gap-2 pl-5">
          <li>
            Sign in at <a href="https://app.ambrace.in">app.ambrace.in</a>.
          </li>
          <li>
            Open <strong>Settings</strong> from the menu with your name, then
            choose <strong>Account</strong>.
          </li>
          <li>
            Under Delete account, choose <strong>Delete account</strong>, type
            DELETE, then choose <strong>Delete my account</strong>.
          </li>
        </ol>
        <p>
          Your account is deleted straight away, and you are signed out on every
          device.
        </p>
      </Part>

      <Part id="by-email" title="If you can't sign in">
        <p>
          Email <a href={DELETE_BY_EMAIL}>{CONTACT.founder}</a> from the email
          address your Ambrace account uses, and ask us to delete it. We reply
          to that address to confirm, and delete the account within{" "}
          {DELETION_REPLY_DAYS} days. We tell you when it is done.
        </p>
        <p>
          A parent or guardian can ask the same for their child&apos;s account.
        </p>
      </Part>

      <Part id="deleted" title="What is deleted">
        <ul>
          <li>
            Your profile: your name, phone number, class, board and school.
          </li>
          <li>
            Your sign-in account: your email address and password, or the link
            to your Google account.
          </li>
          <li>
            Your vivas: their transcripts, feedback reports and study plans.
          </li>
          <li>
            Your place in any groups you joined, and the copies of your reports
            your teachers could see.
          </li>
          <li>
            For a teacher: the groups you made and the vivas you set in them,
            for every student in them, with their class results.
          </li>
        </ul>
        <p>
          Deleting can&apos;t be undone. If you sign in with Google again later,
          you start a new account from the beginning.
        </p>
      </Part>

      <Part id="kept" title="What we keep">
        <p>
          Our product analytics provider keeps records of how the app was used,
          such as which screens were opened, with the name, email, class and
          school the app sent with them. Deleting your account in the app does
          not remove these. To have them removed too, email us as above, and we
          remove them within {DELETION_REPLY_DAYS} days.
        </p>
        <p>
          We keep anything else only where the law requires us to. See our{" "}
          <a href="/privacy/#delete">privacy policy</a>.
        </p>
      </Part>
    </PageShell>
  );
}
