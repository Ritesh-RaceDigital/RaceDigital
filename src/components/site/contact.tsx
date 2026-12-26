import { ChevronRight, MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";

import { track } from "@/lib/analytics";

import { AUDIT_FORM_ID } from "./audit-link";
import { Reveal } from "./reveal";

// Public submission key from web3forms.com — safe to expose client-side,
// it's scoped to this site and rate-limited, not a secret credential.
const WEB3FORMS_ACCESS_KEY = "aaab441b-dfac-4bf3-862d-cb05cf433d79";

const interests = [
  "Google Ads",
  "SEO",
  "Social media",
  "Website development",
  "Something else",
  "Not sure yet",
];

const budgets = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $10,000",
  "Over $10,000",
  "Not sure yet",
];

const lines = [
  { k: "Office", v: "B-810-811, WTT Tower, Makarba, Ahmedabad, Gujarat 380051" },
  { k: "Write", v: "info@racedigital.in", href: "mailto:info@racedigital.in" },
  { k: "Call", v: "+91 63536 63006", href: "tel:+916353663006" },
  { k: "Hours", v: "Mon–Fri, 10am to 7pm IST" },
  { k: "Sales", v: "Enquiries open 24/7" },
];

export function Contact() {
  const [interest, setInterest] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const name = get("name");
    // Nothing is preselected, so a skipped question is never logged as a Google Ads lead.
    const service = interest || "Not specified";

    data.append("access_key", WEB3FORMS_ACCESS_KEY);
    data.set("interest", service);
    data.set("subject", `Free audit request — ${name || "New enquiry"} (${service})`);
    data.set("from_name", "Race Digital website");

    setSending(true);
    setError(false);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const result = await res.json();
      if (result.success) {
        track("form_submit", { form_name: "contact", interest: service });
        setSent(true);
        form.reset();
        setInterest("");
        // Dedicated confirmation URL so GTM/GA4 can use a page-view conversion as a backup signal.
        void navigate({ to: "/thank-you" });
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  const field =
    "w-full border-0 border-b border-muted-foreground bg-transparent pb-3 pt-2 text-[1.05rem] outline-none transition-colors placeholder:text-muted-foreground focus:border-g-blue-ink focus:shadow-[inset_0_-1px_0_var(--g-blue-ink)]";
  const fieldLabel = "block text-sm font-medium text-foreground";

  return (
    <section id="talk" className="bg-paper-deep">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-8 md:py-32">
        {/* meta strip */}
        <Reveal className="hairline flex flex-wrap items-baseline justify-between gap-4 pt-6">
          <p className="tag">contact us</p>
          <p className="tag">reply within one working day</p>
        </Reveal>

        <div className="mt-14 grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          {/* left */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <h2 className="display-lg max-w-[14ch]">
                Begin your <span className="text-muted-foreground">success journey today.</span>
              </h2>
              <p className="mt-7 max-w-sm text-[1.05rem] leading-relaxed text-muted-foreground">
                Reach out today for a free audit and discover how our tailored marketing strategies
                can elevate your business. With our expert team by your side, achieving your goals
                is just a click away.
              </p>
            </Reveal>

            <Reveal delay={70} className="mt-12">
              <dl>
                {lines.map((l) => (
                  <div
                    key={l.k}
                    className="hairline grid grid-cols-[5.5rem_1fr] items-baseline gap-4 py-4 last:border-b last:border-border/60"
                  >
                    <dt className="tag">{l.k}</dt>
                    <dd className="text-[0.98rem] leading-relaxed">
                      {l.href ? (
                        <a href={l.href} className="link-draw font-medium">
                          {l.v}
                        </a>
                      ) : (
                        l.v
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={110} className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="https://wa.me/916353663006"
                target="_blank"
                rel="noreferrer"
                className="pill group bg-card"
              >
                <MessageCircle className="size-4" strokeWidth={1.8} />
                WhatsApp us
                <span className="pill-chip group-hover:translate-x-0.5">
                  <ChevronRight className="size-4" strokeWidth={2.4} />
                </span>
              </a>
              <div className="flex flex-wrap gap-5 text-sm text-muted-foreground">
                {[
                  { label: "Instagram", href: "https://www.instagram.com/theracedigital/" },
                  {
                    label: "Facebook",
                    href: "https://www.facebook.com/profile.php?id=61573025625154",
                  },
                  { label: "LinkedIn", href: "https://www.linkedin.com/company/racedigital/" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-draw hover:text-foreground"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* right — form as a numbered brief */}
          <Reveal delay={60}>
            {sent ? (
              <div id={AUDIT_FORM_ID} className="scroll-mt-28 flex min-h-[420px] flex-col justify-center border-t-2 border-g-blue bg-card px-8 py-14 sm:px-12">
                <p className="tag text-g-blue-ink">received</p>
                <h3 className="display-lg mt-6 max-w-[16ch]">Got it. Give us a day.</h3>
                <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
                  Your brief is in. A strategist will come back within one working day. In a hurry?
                  Write to info@racedigital.in or WhatsApp us.
                </p>
              </div>
            ) : (
              <form
                id={AUDIT_FORM_ID}
                onSubmit={onSubmit}
                className="scroll-mt-28 border-t-2 border-g-blue bg-card px-7 py-10 sm:px-12 sm:py-14"
              >
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <p className="tag">tell us about your project</p>

                <div className="mt-10 grid gap-9 sm:grid-cols-2">
                  <label className="block">
                    <span className={fieldLabel}>Name</span>
                    <input required name="name" autoComplete="name" placeholder="Jane Smith" className={field} />
                  </label>
                  <label className="block">
                    <span className={fieldLabel}>Email</span>
                    <input
                      required
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      className={field}
                    />
                  </label>
                  <label className="block">
                    <span className={fieldLabel}>Country</span>
                    <input
                      required
                      name="country"
                      autoComplete="country-name"
                      placeholder="United Kingdom"
                      className={field}
                    />
                  </label>
                  <label className="block">
                    <span className={fieldLabel}>Phone or WhatsApp (optional)</span>
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      placeholder="+44"
                      className={field}
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className={fieldLabel}>Monthly budget in US$ (optional)</span>
                    <select name="budget" defaultValue="" className={field}>
                      <option value="">Choose a range</option>
                      {budgets.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <fieldset className="mt-11">
                  <legend className={fieldLabel}>Service you&apos;re interested in (optional)</legend>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {interests.map((t) => (
                      <button
                        type="button"
                        key={t}
                        aria-pressed={interest === t}
                        onClick={() => setInterest(interest === t ? "" : t)}
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                          interest === t
                            ? "border-g-blue-ink bg-g-blue-ink text-white"
                            : "border-muted-foreground text-foreground hover:border-foreground"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label className="mt-11 block">
                  <span className={fieldLabel}>Explain your project</span>
                  <textarea
                    required
                    name="message"
                    rows={3}
                    placeholder="What you're selling, where the growth has stalled, what you've already tried…"
                    className={`${field} resize-none`}
                  />
                </label>

                <label className="mt-9 flex items-start gap-3 text-sm text-muted-foreground">
                  <input
                    required
                    type="checkbox"
                    name="consent"
                    className="mt-1 size-4 shrink-0 accent-g-blue"
                  />
                  <span>
                    I agree to be contacted about this enquiry and to Race Digital processing my
                    details as described in the{" "}
                    <Link to="/privacy-policy" className="link-draw font-medium text-foreground">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                {error && (
                  <p role="alert" className="mt-8 text-sm text-destructive">
                    Something went wrong sending that. Please try again, or write to
                    info@racedigital.in directly.
                  </p>
                )}

                <div className="mt-11 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-8">
                  <p className="max-w-[26ch] text-xs leading-relaxed text-muted-foreground">
                    No newsletter, no CRM drip. Just a free audit and a reply.
                  </p>
                  <button
                    type="submit"
                    disabled={sending}
                    className="pill group border-foreground disabled:opacity-60"
                  >
                    {sending ? "Sending…" : "Get my free audit"}
                    <span className="pill-chip group-hover:translate-x-0.5">
                      <ChevronRight className="size-4" strokeWidth={2.4} />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
