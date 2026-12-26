import { Reveal } from "./reveal";

const reasons = [
  {
    title: "Data-driven, not guesswork",
    body: "Every campaign decision starts in your analytics, not in a template.",
  },
  {
    title: "Tailored to your business",
    body: "Startup or established company, we build strategies around your goals, market and margins rather than a fixed package.",
  },
  {
    title: "Measurable ROI",
    body: "SEO, PPC, paid social and content all report back to one thing: the return your spend generated.",
  },
  {
    title: "Mobile-first by default",
    body: "We build every page and ad for the phone screen first, then the desktop.",
  },
  {
    title: "Certified specialists",
    body: "Our team holds Google, Meta, ecommerce, email and UI/UX certifications.",
  },
  {
    title: "Support that stays",
    body: "The people you brief are the same people improving your results in month two.",
  },
];

export function WhyUs() {
  return (
    <section id="why" className="mx-auto max-w-[1440px] px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="display-lg mt-7">
            Six reasons clients
            <br />
            pick Race Digital
            <br />
            <span className="text-muted-foreground">and stay.</span>
          </h2>
          <p className="mt-8 max-w-xs text-sm leading-relaxed text-muted-foreground">
            What you can expect from us, whichever service you start with. The numbers are in our case
            studies.
          </p>
        </Reveal>

        <ul>
          {reasons.map((r, i) => (
            <Reveal
              as="li"
              key={r.title}
              delay={40}
              className="group hairline grid gap-4 py-9 transition-colors duration-500 sm:grid-cols-[4.5rem_1fr]"
            >
              <span className="font-display text-2xl font-normal tabular-nums text-muted-foreground transition-colors duration-500 group-hover:text-g-blue">
                {String(i + 1).padStart(2, "0")}.
              </span>
              <div>
                <h3 className="text-2xl transition-transform duration-500 group-hover:translate-x-1 sm:text-[1.75rem]">
                  {r.title}
                </h3>
                <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-muted-foreground">
                  {r.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
