import type { Metadata } from "next";

import { Part, PageShell } from "@/components/site/page-shell";
import { CONTACT, DELETION_REPLY_DAYS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Ambrace collects, uses, shares and deletes information in its web app, Android app and website.",
};

/** Change this date whenever the policy below changes. */
const LAST_UPDATED = "28 December 2026";

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Privacy"
      title="Privacy policy"
      intro={
        <p>
          Last updated {LAST_UPDATED}. This policy explains what information
          Ambrace collects when you use the Ambrace web app (app.ambrace.in),
          the Ambrace app for Android and this website (ambrace.in), why we
          collect it, who we share it with, and the choices you have.
        </p>
      }
    >
      <Part id="short" title="In short">
        <ul>
          <li>
            We do not record your voice. We keep a written transcript and your
            report.
          </li>
          <li>
            Teachers see the reports of vivas they set, never the transcripts.
          </li>
          <li>
            We do not sell personal information, and we do not show advertising.
          </li>
          <li>
            You can delete your account at any time, and your profile, vivas and
            reports go with it.
          </li>
        </ul>
      </Part>

      <Part id="who" title="Who we are">
        <p>
          Ambrace is an education technology start-up based in India,
          pre-incubated at IIT Madras. In this policy, “Ambrace”, “we” and “us”
          mean the Ambrace team, who decide how your information is used.
        </p>
        <p>
          Where the web app, the Android app and this website differ, we say so.
          For anything about privacy, write to{" "}
          <a href={`mailto:${CONTACT.founder}`}>{CONTACT.founder}</a>.
        </p>
      </Part>

      <Part id="collect" title="What we collect">
        <ul>
          <li>
            <strong>Sign-in details.</strong> Your email address and, if you
            sign up with email, a password. If you use Google instead, see
            “Information from Google” below.
          </li>
          <li>
            <strong>Profile details.</strong> Your name, your WhatsApp or phone
            number, whether you are a student or a teacher, the language you
            want to talk in and, for students, your class. You can also add your
            subjects, board, and school name and address, but you do not have
            to.
          </li>
          <li>
            <strong>Vivas.</strong> The subject, chapter and topics you choose,
            a written transcript of what you and the examiner said, and your
            report. Your voice is sent live to Google so the examiner can hear
            and answer you. We do not keep a recording of it.
          </li>
          <li>
            <strong>Groups.</strong> The groups you make or join, and the vivas
            set in them.
          </li>
          <li>
            <strong>How you use Ambrace.</strong> The screens you open, what you
            press on the web app, when a viva starts and ends, how well the
            voice connection worked, errors, ratings you give, and problems you
            report.
          </li>
          <li>
            <strong>Device details.</strong> Your browser or phone model, its
            system version, language and time zone, and technical details such
            as your IP address.
          </li>
          <li>
            <strong>Your consent.</strong> Which version of our consent wording
            you agreed to, and when.
          </li>
        </ul>
        <p>
          This website has no sign-up and sets no advertising cookies. It only
          remembers your light or dark theme, in your own browser.
        </p>
      </Part>

      <Part id="android" title="The Android app">
        <p>
          The Android app is for students, and handles information in the same
          way as the web app. These points are specific to it:
        </p>
        <ul>
          <li>
            <strong>Microphone.</strong> The app asks for it the first time you
            start a viva, and uses it only while a viva is on. You can turn it
            off in your phone’s settings, but a viva needs it.
          </li>
          <li>
            <strong>What it does not ask for.</strong> Your location, contacts,
            camera or photos. It has no advertising.
          </li>
          <li>
            <strong>On your phone.</strong> Your sign-in is kept in the phone’s
            secure storage and removed when you sign out. The app also keeps
            your theme, and usage records waiting to be sent.
          </li>
          <li>
            <strong>Reporting a problem.</strong> If you report a problem with a
            viva or its report, we receive the reason you chose, which viva it
            was, and where in it the problem was. We may then read that viva’s
            transcript to look into it.
          </li>
          <li>
            <strong>Deleting your account.</strong> Students can do it in the
            app, at the end of the Profile screen.
          </li>
        </ul>
      </Part>

      <Part id="google" title="Information from Google">
        <p>
          Signing in with Google is optional. If you choose it on the web, we
          receive your name, email address, profile picture and Google account
          ID. On Android, we use your email address and Google account ID. We
          never receive your Google password.
        </p>
        <p>
          We use this to create and secure your account, to fill in your name
          for you, to contact you about your account, and to run, fix and
          improve Ambrace. We do not use it for advertising or sell it. We share
          it only with the service providers listed below, and your name is
          shown in groups as described in “What teachers can see”. Ambrace’s use
          of information received from Google APIs adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </Part>

      <Part id="use" title="How we use information">
        <ul>
          <li>
            To run the viva for your class, board and language, and write your
            report.
          </li>
          <li>
            To show you your past vivas and reports, and to show teachers the
            reports of the vivas they set.
          </li>
          <li>To keep accounts secure, find problems and fix them.</li>
          <li>
            To understand who uses Ambrace and how, and improve it. This
            includes your school’s name, if you add it.
          </li>
          <li>
            To contact you about your account, and to reply when you write to
            us.
          </li>
        </ul>
        <p>
          Reports are written by AI from what you said. They have no marks, and
          they can be wrong. Ambrace does not use them to make decisions about
          you, but a teacher may use them to see where you need help.
        </p>
      </Part>

      <Part id="share" title="Who we share it with">
        <p>
          We share information with these service providers, who help us run
          Ambrace:
        </p>
        <ul>
          <li>
            <strong>Amazon Web Services</strong> hosts the app and handles
            sign-in. It stores your account, profile, transcripts and reports in
            Mumbai, India.
          </li>
          <li>
            <strong>Google</strong> runs the live examiner. It receives your
            voice during a viva, with your name, class, board, language and
            chosen topics. It also writes class insights for teachers from
            students’ reports. We replace the names on students’ profiles first,
            but a nickname or a misspelt name could remain. It provides Google
            sign-in, and Google Play for the Android app.
          </li>
          <li>
            <strong>Anthropic</strong> writes your report. It receives the
            transcript, with your class, board and topics. We take out the name
            on your profile first, but not other things you say about yourself,
            so please keep personal details out of your answers.
          </li>
          <li>
            <strong>PostHog</strong> shows us how the apps are used and helps us
            find problems. It receives your name, email address, class, board,
            school name, and the usage and device details above. On the web app,
            this can include recordings of how the screens are used, but not of
            your voice.
          </li>
          <li>
            <strong>Expo</strong> delivers updates to the Android app. Your
            phone contacts it when the app opens.
          </li>
          <li>
            <strong>Vercel</strong> hosts this website. It receives your IP
            address and browser details.
          </li>
          <li>
            <strong>YouTube (Google)</strong> plays our demo film on this
            website. It receives your IP address and device details, only if you
            press play.
          </li>
        </ul>
        <p>
          We do not sell personal information. We may disclose it if the law
          requires it, or to protect the safety of our users.
        </p>
      </Part>

      <Part id="teachers" title="What teachers can see">
        <p>
          When you join a teacher’s group, the teacher sees your name and class,
          and you see the teacher’s name. Students in a group are not shown to
          each other. For the vivas a teacher sets, they see whether and when
          you finished, your report, and a class insight that can mention you by
          name.
        </p>
        <p>
          Teachers cannot see transcripts, your phone number or email address,
          or vivas you take on your own. If you leave the group, they keep the
          reports of the vivas you finished for them. Deleting your account
          removes those too.
        </p>
      </Part>

      <Part id="where" title="Where information is processed">
        <p>
          We store your account, profile, transcripts and reports in India. Some
          of the providers above process information in other countries,
          including the United States.
        </p>
      </Part>

      <Part id="children" title="Students under 18">
        <p>
          Ambrace is made for school students, many of whom are under 18. Before
          their first viva, every student confirms that they are 18 or older, or
          that their parent or guardian agrees. If you are a parent and did not
          agree, write to us from your own email with the email address of your
          child’s account. We will check the request and delete the account
          within {DELETION_REPLY_DAYS} days.
        </p>
        <p>
          We never sell a child’s information or use it for advertising. A
          parent or guardian can ask us at any time to see, correct or delete
          it.
        </p>
      </Part>

      <Part id="keep" title="How long we keep it">
        <ul>
          <li>
            <strong>Your account, vivas and reports:</strong> while your account
            is open, so you can see your progress. You can delete a single viva
            yourself. If a teacher set it, they keep their copy of the report.
          </li>
          <li>
            <strong>Server logs:</strong> 30 days.
          </li>
          <li>
            <strong>Usage records at PostHog:</strong> until you ask us to
            remove them.
          </li>
          <li>
            <strong>A scrambled form of a deleted account’s ID:</strong>{" "}
            permanently, so the account cannot be used again.
          </li>
          <li>
            <strong>What Google and Anthropic receive:</strong> they may keep it
            for a time under their own terms.
          </li>
        </ul>
      </Part>

      <Part id="delete" title="Deleting your account">
        <p>
          Students can delete their account in the Android app, and anyone can
          on the web. It is deleted straight away, with your profile, your vivas
          and reports, and your place in any groups. It can’t be undone.
        </p>
        <p>
          If you can’t sign in, email{" "}
          <a href={`mailto:${CONTACT.founder}`}>{CONTACT.founder}</a> from the
          account’s email address and we delete it within {DELETION_REPLY_DAYS}{" "}
          days.
        </p>
        <p>
          After that we still keep a scrambled form of the account’s ID, server
          logs for 30 days, and usage records at PostHog, which include your
          name and email address. Email us and we remove the PostHog records
          within {DELETION_REPLY_DAYS} days.{" "}
          <a href="/delete-account/">Delete your Ambrace account</a> has the
          steps.
        </p>
      </Part>

      <Part id="security" title="Security">
        <p>
          Information is encrypted on its way to us and where we store it.
          Access is limited to the people who need it to run the service, and
          the live examiner is reached with short-lived access made for each
          viva. No system is perfectly secure. If a breach affects you, we will
          tell you promptly what happened and what you can do.
        </p>
      </Part>

      <Part id="rights" title="Your choices and rights">
        <p>You can:</p>
        <ul>
          <li>
            ask what information we hold about you and who we have shared it
            with;
          </li>
          <li>ask us to correct, complete or delete it;</li>
          <li>
            withdraw your consent. We then delete your account and your usage
            records at PostHog, because Ambrace cannot work without your
            consent;
          </li>
          <li>
            name someone to make these requests for you if you die or cannot
            make them yourself;
          </li>
          <li>complain to us about how we handled your information.</li>
        </ul>
        <p>
          Write to <a href={`mailto:${CONTACT.founder}`}>{CONTACT.founder}</a>{" "}
          from your account’s email address, and we will reply within{" "}
          {DELETION_REPLY_DAYS} days. These rights include those under India’s
          Digital Personal Data Protection Act, 2023, as its parts take effect.
          The Act also lets you complain to the Data Protection Board of India
          if our reply does not settle it.
        </p>
      </Part>

      <Part id="changes" title="Changes to this policy">
        <p>
          If we change this policy, we will update the date at the top of this
          page, and tell you in the app if the change is significant.
        </p>
      </Part>

      <Part id="contact" title="Contact">
        <p>
          Privacy questions, requests and complaints:{" "}
          <a href={`mailto:${CONTACT.founder}`}>{CONTACT.founder}</a>. Business
          enquiries:{" "}
          <a href={`mailto:${CONTACT.business}`}>{CONTACT.business}</a>.
        </p>
      </Part>
    </PageShell>
  );
}
