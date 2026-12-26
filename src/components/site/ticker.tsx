import { Link } from "@tanstack/react-router";

import { MotionToggle } from "./motion-toggle";

import airRiderz from "@/assets/clients/air-riderz.webp";
import albionshire from "@/assets/clients/albionshire.webp";
import americanGo from "@/assets/clients/american-go-foundation.webp";
import beatRoute from "@/assets/clients/beatroute.webp";
import correctConstructors from "@/assets/clients/correct-constructors.webp";
import culinaryWood from "@/assets/clients/culinary-wood-designs.webp";
import iceBeanie from "@/assets/clients/icebeanie.webp";
import londonDoor from "@/assets/clients/london-door-company.webp";
import naanKabob from "@/assets/clients/naan-kabob.webp";
import warranty67 from "@/assets/clients/warranty67.webp";
import whisperingTrails from "@/assets/clients/whispering-trails.webp";

// Real, named clients only, each with a published case study that the logo links to. Logos come
// from the clients' own websites. Width and height give each logo a similar visual weight.
// TODO(owner): remove a client here if they ask not to be shown.
const clients = [
  { name: "Albionshire Diagnostics", logo: albionshire, w: 149, h: 31, slug: "google-ads-albionshire" },
  { name: "IceBeanie", logo: iceBeanie, w: 141, h: 33, slug: "icebeanie" },
  { name: "American Go Foundation", logo: americanGo, w: 68, h: 69, slug: "google-ad-grants-american-go-foundation" },
  { name: "London Door Company", logo: londonDoor, w: 210, h: 12, slug: "london-door-company" },
  { name: "Air Riderz", logo: airRiderz, w: 79, h: 60, slug: "air-riderz" },
  { name: "Naan Kabob", logo: naanKabob, w: 149, h: 31, slug: "naan-kabob" },
  { name: "Warranty67", logo: warranty67, w: 135, h: 35, slug: "warranty67" },
  { name: "The Whispering Trails", logo: whisperingTrails, w: 68, h: 69, slug: "search-ai-visibility-audit" },
  { name: "BeatRoute", logo: beatRoute, w: 196, h: 24, slug: "beatroute" },
  { name: "Correct Constructors", logo: correctConstructors, w: 102, h: 46, slug: "local-seo-calgary-drywall-contractor" },
  { name: "Culinary Wood Designs", logo: culinaryWood, w: 69, h: 68, slug: "wordpress-malware-recovery" },
];

export function Ticker() {
  return (
    <section
      aria-label="Businesses we have worked with"
      className="mx-auto grid max-w-[1440px] items-center gap-x-12 gap-y-5 px-5 py-7 md:px-8 lg:grid-cols-[auto_minmax(0,1fr)_auto]"
    >
      <p className="text-center font-display text-lg font-extrabold leading-snug tracking-tight lg:max-w-[9.5rem] lg:text-left">
        Businesses we have worked with
      </p>
      <div className="marquee-row overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)] motion-reduce:overflow-x-auto">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <ul
              key={dup}
              aria-hidden={dup === 1}
              inert={dup === 1 ? true : undefined}
              className="flex shrink-0 items-center gap-14 pr-14"
            >
              {clients.map((c) => (
                <li key={c.slug} className="shrink-0">
                  <Link
                    to="/case-studies/$slug"
                    params={{ slug: c.slug }}
                    className="block py-1 brightness-[0.65] grayscale transition duration-300 hover:brightness-100 hover:grayscale-0 focus-visible:brightness-100 focus-visible:grayscale-0"
                  >
                    <img
                      src={c.logo}
                      alt={`${c.name} case study`}
                      width={c.w}
                      height={c.h}
                      style={{ width: c.w, height: c.h }}
                      className="max-w-none"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <MotionToggle className="justify-self-center text-muted-foreground" />
    </section>
  );
}
