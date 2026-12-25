import { useState } from "react";
import { Reveal } from "./reveal";

export const faqs = [
  {
    q: "What services does Race Digital offer?",
    a: "Our four main services are Google Ads, SEO, social media management and website development. We also run Facebook and Instagram ads, Google Ad Grants, content marketing and link building.",
  },
  {
    q: "Which countries do you work with?",
    a: "Mainly the US, UK, Canada and Australia. Our team is in Ahmedabad, India, and works with clients remotely.",
  },
  {
    q: "Should I start with Google Ads or SEO?",
    a: "If you need leads this month, start with Google Ads. If you can wait three to six months and want traffic you don't pay for per click, start with SEO. Many clients begin with ads and build SEO alongside.",
  },
  {
    q: "How long does it take to see results from SEO?",
    a: "SEO is a long-term strategy, and results typically begin to show within 3 to 6 months, depending on competition and the scope of work.",
  },
  {
    q: "What does the free audit include?",
    a: "We review your ad accounts, search visibility or website, depending on what you need, and give you a one-page plan with the fixes that matter first. You can use it with or without us.",
  },
  {
    q: "Can you manage my social media accounts?",
    a: "Yes. We handle the content calendar, posts, reels, scheduling and engagement, and you approve everything before it goes live.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-y border-border bg-paper-deep">
      <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="tag">Frequently asked</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              Your go-to source
              <br />
              for answers about
              <br />
              digital marketing.
            </h2>
          </Reveal>

          <div>
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={i * 50}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full border-t border-border py-6 text-left last:border-b"
                  >
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-6">
                      <h3 className="text-lg font-bold tracking-tight sm:text-xl">{f.q}</h3>
                      <span
                        className={`mt-1 shrink-0 text-lg text-g-blue transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                      >
                        +
                      </span>
                    </div>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-2xl pt-4 leading-relaxed text-muted-foreground">{f.a}</p>
                      </div>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
