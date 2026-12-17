// Real, named clients only (each has a published case study). Services, skills and certifications
// do NOT belong here: certifications live in <Awards />, services in <Services />.
// TODO(owner): add more named clients only with their permission.
const clients = [
  "NAAN KABOB",
  "Toyota Dealer Group",
  "The Cupule Wedding Venue",
  "BeatRoute",
  "IceBeanie",
  "Air Riderz",
  "PureGym",
  "Brooklyn Fitboxing International",
];

export function Ticker() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-16">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
        Businesses we have worked with
      </p>
      <div className="relative mt-7 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_9%,#000_91%,transparent)]">
        <div className="marquee-track gap-10">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              inert={dup === 1 ? true : undefined}
              className="flex shrink-0 items-center gap-10 pr-10"
            >
              {clients.map((c) => (
                <span
                  key={c + dup}
                  className="flex items-center gap-3 whitespace-nowrap font-display text-base font-extrabold tracking-tight text-foreground transition-colors hover:text-g-blue sm:text-lg"
                >
                  {c}
                  <i className="size-1.5 rounded-full bg-g-blue/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
