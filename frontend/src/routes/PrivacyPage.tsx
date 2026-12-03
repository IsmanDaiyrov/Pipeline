import type { ReactNode } from "react";
import { Link } from "react-router-dom";

// Public privacy policy, linked from the landing page and auth pages and used as the privacy
// policy URL on the Google OAuth consent screen. Keep it in step with what the backend actually
// stores and which services it sends data to (models/, services/tailoring.py, core/s3.py).
const LAST_UPDATED = "December 2, 2026";
const CONTACT_EMAIL = "idaiyrov@gmail.com";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink/70">
        {children}
      </div>
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-medium text-ink underline underline-offset-2 hover:text-ink/70"
    >
      {children}
    </a>
  );
}

export function PrivacyPage() {
  const contactLink = (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="font-medium text-ink underline underline-offset-2 hover:text-ink/70"
    >
      {CONTACT_EMAIL}
    </a>
  );

  return (
    <div className="min-h-screen">
      <header className="border-b border-ink/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link to="/" className="font-display text-lg">
            Pipeline<span className="text-accent">.</span>
          </Link>
          <Link to="/login" className="px-3 py-1.5 text-sm text-ink/60 hover:text-ink">
            Sign in
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-16 md:py-20">
        <h1 className="font-display text-4xl">Privacy policy</h1>
        <p className="mt-3 text-sm text-ink/50">Last updated {LAST_UPDATED}</p>

        <p className="mt-8 text-sm leading-relaxed text-ink/70">
          Pipeline is a personal project that helps you track job applications and tailor your
          resume. This page explains what it stores about you, why, and who else sees it. The
          short version: it keeps only what it needs to run the app, it never sells your data or
          shows you ads, and you can ask for everything to be deleted at any time.
        </p>

        <Section title="What Pipeline stores">
          <p>
            <strong className="font-medium text-ink">Your account.</strong> Your email address.
            If you sign up with a password, it's stored only as a one-way hash, never in plain
            text. If you sign in with Google or GitHub, Pipeline stores your email address and
            that provider's account ID so it can recognize you next time. It doesn't keep your
            name, profile picture or anything else from those providers, and it never sees your
            Google or GitHub password.
          </p>
          <p>
            <strong className="font-medium text-ink">What you add.</strong> The applications you
            track (company, role, job description, job link, status, dates and notes) and the
            resumes you upload, along with the labels you give them.
          </p>
          <p>
            <strong className="font-medium text-ink">Usage counts.</strong> How many times you've
            used resume tailoring today, to enforce the daily limit.
          </p>
        </Section>

        <Section title="How it's used">
          <p>
            Only to run Pipeline for you: signing you in, showing your applications and stats,
            storing your resumes and generating tailoring suggestions when you ask for them. Your
            data isn't sold, shared for advertising or used to build a profile of you.
          </p>
        </Section>

        <Section title="Services that handle your data">
          <p>Pipeline runs on a few third-party services, each of which processes data on its behalf:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="font-medium text-ink">Render</strong> hosts the server and the
              database holding your account and applications.
            </li>
            <li>
              <strong className="font-medium text-ink">Amazon Web Services (S3)</strong> stores
              the resume files you upload.
            </li>
            <li>
              <strong className="font-medium text-ink">Vercel</strong> serves this website and
              provides Vercel Web Analytics, which counts page views without cookies and without
              identifying you.
            </li>
            <li>
              <strong className="font-medium text-ink">Anthropic</strong> powers resume tailoring.
              When you click Tailor, the selected resume and the job description you entered are
              sent to Anthropic's API to generate suggestions and a cover letter draft. Pipeline
              doesn't save the result on its server. Nothing is sent to Anthropic unless you use
              Tailor. See{" "}
              <ExternalLink href="https://www.anthropic.com/legal/privacy">
                Anthropic's privacy policy
              </ExternalLink>
              .
            </li>
            <li>
              <strong className="font-medium text-ink">Google and GitHub</strong> handle sign-in if
              you choose them, under their own privacy policies.
            </li>
          </ul>
        </Section>

        <Section title="Cookies and browser storage">
          <p>
            Pipeline doesn't use tracking or advertising cookies. Your sign-in token is kept in
            your browser's local storage so you stay signed in, and your latest tailoring result
            is kept in session storage (cleared when you close the tab) so a refresh doesn't lose
            it. Signing in with Google or GitHub briefly sets a cookie that's only used to secure
            the sign-in step.
          </p>
        </Section>

        <Section title="Keeping and deleting your data">
          <p>
            Your data is kept for as long as you have an account. You can delete any application
            or resume yourself at any time, and deleting a resume also deletes the uploaded file.
          </p>
          <p>
            To delete your whole account and everything in it, or to get a copy of your data,
            email {contactLink}. Requests are handled within 30 days.
          </p>
        </Section>

        <Section title="Security">
          <p>
            All traffic is encrypted over HTTPS, passwords are hashed and resume files are only
            reachable through short-lived links issued to your own account. No system is perfectly
            secure, but reasonable steps are taken to protect your data.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            If this policy changes, the new version will be posted here with an updated date.
          </p>
        </Section>

        <Section title="Contact">
          <p>Questions about your data or this policy: {contactLink}.</p>
        </Section>
      </main>

      <footer className="border-t border-ink/10">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-ink/50">
          <Link to="/" className="hover:text-ink">
            ← Back to Pipeline
          </Link>
        </div>
      </footer>
    </div>
  );
}
