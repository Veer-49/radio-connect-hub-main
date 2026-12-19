import { createFileRoute } from "@tanstack/react-router";
import { FrequencyTuner } from "@/components/FrequencyTuner";
import { useReveal } from "@/hooks/useReveal";
import { LeadForm } from "@/components/LeadForm";
import { stations } from "@/data/stations";
import rjStudio from "@/assets/rj-studio.jpg";
import rjTwo from "@/assets/rj-two.jpg";
import dial from "@/assets/dial.jpg";
import cityWaves from "@/assets/city-waves.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "SmartAds — India's Radio Advertising Agency | FM Ad Planning",
      },
      {
        name: "description",
        content:
          "SmartAds plans and buys radio advertising across 40+ FM stations in India. Tune the dial, compare stations, and get a free media plan in 24 hours.",
      },
      {
        property: "og:title",
        content: "SmartAds — India's Radio Advertising Agency",
      },
      {
        property: "og:description",
        content:
          "Compare 40+ Indian FM stations, RJ mentions and rates. Free radio media plan in 24 hours.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const mediaCompare = [
  {
    medium: "Radio (FM)",
    cpm: "₹180–₹300",
    setup: "3–7 working days",
    advantage: "Local reach, frequency and audio recall",
    hero: true,
  },
  {
    medium: "Digital",
    cpm: "₹40–₹180",
    setup: "1–3 working days",
    advantage: "Precision targeting and real-time measurement",
  },
  {
    medium: "Television",
    cpm: "₹80–₹500+",
    setup: "5–10 working days",
    advantage: "Mass reach and strong audiovisual impact",
  },
  {
    medium: "Outdoor",
    cpm: "₹250–₹900+",
    setup: "7–15 working days",
    advantage: "High visibility in strategic locations",
  },
  {
    medium: "Print",
    cpm: "₹150–₹2,500+",
    setup: "3–7 working days",
    advantage: "Credibility and detailed brand communication",
  },
];

const whyRadio = [
  {
    t: "Build frequency",
    d: "Repeated spots help reinforce your brand message.",
  },
  {
    t: "Reach local audiences",
    d: "Plan campaigns around selected cities, stations and time bands.",
  },
  {
    t: "Stay memorable",
    d: "Combine music, voice and messaging to create distinctive audio advertising.",
  },
  {
    t: "Make budgets work harder",
    d: "Explore flexible station combinations and negotiated campaign packages.",
  },
];

const radioTypes = [
  {
    tag: "01",
    title: "FM Spot Advertising",
    sub: "10 / 20 / 30 / 60-second radio commercials",
    body: "Get your brand heard through professionally produced audio spots across leading private FM stations. Choose your preferred cities, languages, time bands and frequency to build awareness and recall.",
    img: dial,
    alt: "Illuminated analog radio tuning dial",
  },
  {
    tag: "02",
    title: "RJ Mentions & Live Reads",
    sub: "Your brand, delivered in the RJ's own voice",
    body: "Bring your message into the conversation through live or recorded RJ mentions. Make your brand part of engaging radio shows with a more personal, conversational approach.",
    img: rjStudio,
    alt: "Radio jockey speaking into a studio microphone",
  },
  {
    tag: "03",
    title: "Sponsorships & Contests",
    sub: "Become part of the shows your audience loves",
    body: "Associate your brand with popular programmes, countdowns, special segments and listener contests. Explore branded integrations, giveaways and on-ground activations, subject to station availability and campaign requirements.",
    img: rjTwo,
    alt: "Energetic Indian radio jockey laughing on air",
  },
  {
    tag: "04",
    title: "All India Radio & Digital Audio",
    sub: "Extend your reach beyond private FM",
    body: "Connect with audiences through All India Radio and selected digital audio platforms. Explore government radio networks, streaming audio and other available audio advertising opportunities to complement your FM campaigns.",
    img: cityWaves,
    alt: "Night city skyline with radio signal waves from a broadcast tower",
  },
];

const caseStudies = [
  {
    tag: "01",
    client: "Regional Jewellery Brand",
    headline: "A high-frequency Akshaya Tritiya campaign",
    body: "A multi-station FM campaign combining drive-time spots with RJ mentions and live showroom integrations around the festive shopping period.",
    approach: [
      "Drive-time spot scheduling",
      "RJ live reads and showroom integrations",
      "Festive messaging across selected stations",
      "Call-to-action directing listeners to stores",
    ],
    objective:
      "Increase showroom awareness, visits and festive-period enquiries.",
  },
  {
    tag: "02",
    client: "EdTech Admissions Campaign",
    headline: "Turning radio engagement into admission enquiries",
    body: "A contest-led radio sponsorship supported by a dedicated missed-call response mechanism and digital retargeting in selected station catchments.",
    approach: [
      "Programme sponsorships",
      "RJ-led contests and listener engagement",
      "Dedicated missed-call number",
      "Digital retargeting for interested audiences",
    ],
    objective: "Generate admission enquiries and support lead acquisition.",
  },
  {
    tag: "03",
    client: "QSR Outlet Launch",
    headline: "Building awareness around new restaurant locations",
    body: "A hyperlocal radio campaign using short promotional spots around lunch and dinner periods to build awareness of new outlet openings.",
    approach: [
      "Local station selection",
      "Short-duration promotional spots",
      "Meal-time scheduling",
      "Outlet-specific offers and calls to action",
    ],
    objective:
      "Drive local awareness, opening-day visits and promotional redemptions.",
  },
];

const whyUs = [
  {
    t: "Smarter Media Negotiation",
    d: "We work with radio stations and media partners to explore competitive rates, negotiate campaign packages and maximise the value of your advertising budget.",
  },
  {
    t: "Planning, Not Just Booking",
    d: "Every campaign starts with a media strategy. We evaluate city-wise audiences, station selection, time bands and spot frequency to build a plan around your objectives.",
  },
  {
    t: "Creative That Gets Heard",
    d: "From radio scripts and voice casting to jingles and audio production, we help transform your brand message into engaging audio experiences across multiple languages.",
  },
  {
    t: "Campaign Execution & Proof of Airing",
    d: "We coordinate campaign execution and help track scheduled spots through available station logs, airing confirmations and campaign reports. We also follow up on missed spots and applicable make-goods.",
  },
  {
    t: "Measurement Beyond Broadcast",
    d: "Radio campaigns should deliver more than airtime. We can incorporate dedicated phone numbers, promotional codes, landing pages and other response-tracking methods to understand campaign performance.",
  },
  {
    t: "One Team. Multiple Markets.",
    d: "From major metros to emerging markets, we coordinate radio advertising opportunities across cities and available private FM and All India Radio networks through one central point of contact.",
  },
];

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-background">
      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <img
          src={cityWaves}
          alt="Radio waves broadcasting over an Indian city at night"
          width={1600}
          height={912}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 sm:pt-24">
          <p className="font-dial text-[11px] uppercase tracking-[0.4em] text-primary">
            On air since 2009
          </p>
          <h1 className="mt-5 max-w-4xl text-6xl sm:text-8xl lg:text-9xl">
            INDIA LISTENS.
            <br />
            <span className="text-primary text-glow">WE MAKE IT LISTEN</span>
            <br />
            TO YOU.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            SmartAds is a radio-first advertising agency. We plan, negotiate,
            produce and monitor FM campaigns that connect your brand with
            audiences across India. From selecting the right stations and time
            slots to creating impactful radio commercials, we make every
            broadcast count.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#plan"
              className="btn-amber rounded-md px-7 py-3.5 font-dial text-sm font-bold uppercase tracking-[0.18em]"
            >
              Get your free radio media plan
            </a>
            <a
              href="#tuner"
              className="rounded-md border border-border px-7 py-3.5 font-dial text-sm uppercase tracking-[0.18em] text-foreground transition hover:border-primary hover:text-primary"
            >
              Explore the dial
            </a>
          </div>

          <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
            {[
              ["76", "Cities covered"],
              ["40+", "Radio stations"],
              ["1,400+", "Campaigns aired"],
              ["360°", "Campaign planning & monitoring"],
            ].map(([v, k]) => (
              <div key={k} className="bg-surface p-4">
                <dt className="font-dial text-3xl text-primary">{v}</dt>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                  {k}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* TICKER */}
      <div className="overflow-hidden border-y border-border bg-surface py-3">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-dial text-xs uppercase tracking-[0.25em] text-muted-foreground">
          {[...stations, ...stations].map((s, i) => (
            <span key={i} className="flex items-center gap-3">
              <span className="text-primary">{s.freq.toFixed(1)}</span>
              {s.name}
              <span className="text-border">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* TUNER */}
      <section id="tuner" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-dial text-[11px] uppercase tracking-[0.35em] text-signal">
              Interactive station finder
            </p>
            <h2 className="mt-3 text-5xl sm:text-6xl">TURN THE DIAL.</h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Drag the frequency slider or tap a station pip. Reach, audience
            profile, marquee RJs and indicative 10-second rates update live.
          </p>
        </div>
        <FrequencyTuner />
      </section>

      {/* TYPES */}
      <section id="types" className="border-y border-border bg-surface/40 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-dial text-[11px] uppercase tracking-[0.35em] text-signal">
            Formats we buy
          </p>
          <h2 className="mt-3 max-w-2xl text-5xl sm:text-6xl">
            FOUR WAYS TO OWN THE AIRWAVES
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {radioTypes.map((t) => (
              <article
                key={t.tag}
                className="group overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={t.img}
                    alt={t.alt}
                    loading="lazy"
                    width={1200}
                    height={800}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  <span className="absolute left-4 top-4 font-dial text-xs text-primary">
                    {t.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-3xl">{t.title}</h3>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    {t.sub}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARE */}
      <section id="compare" className="mx-auto max-w-6xl px-5 py-20">
        <p className="font-dial text-[11px] uppercase tracking-[0.35em] text-signal">
          Media benchmark
        </p>
        <h2 className="mt-3 max-w-3xl text-5xl sm:text-6xl">
          WHY RADIO DESERVES A PLACE IN YOUR MEDIA MIX
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
          Indicative Indian advertising benchmarks. Actual rates and campaign
          timelines vary by city, audience, inventory and media partner.
        </p>

        <div className="mt-10 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-surface-2 font-dial text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <th className="p-4">Medium</th>
                <th className="p-4">Indicative CPM</th>
                <th className="p-4">Typical Go-live</th>
                <th className="p-4">Key Advantage</th>
              </tr>
            </thead>
            <tbody>
              {mediaCompare.map((m) => (
                <tr
                  key={m.medium}
                  className={`border-t border-border ${m.hero ? "bg-primary/10" : "bg-card"}`}
                >
                  <td
                    className={`p-4 font-dial text-base ${m.hero ? "text-primary" : "text-foreground"}`}
                  >
                    {m.medium}
                  </td>
                  <td className="p-4 font-dial tabular-nums">{m.cpm}</td>
                  <td className="p-4">{m.setup}</td>
                  <td className="p-4 text-muted-foreground">{m.advantage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-14 font-dial text-xs uppercase tracking-[0.35em] text-signal">
          Why brands choose radio
        </h3>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyRadio.map((w) => (
            <li key={w.t} className="rounded-xl border border-border bg-card p-5">
              <p className="text-sm font-semibold text-foreground">{w.t}:</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {w.d}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* CASE STUDIES */}
      <section id="work" className="border-y border-border bg-surface/40 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="font-dial text-[11px] uppercase tracking-[0.35em] text-signal">
            Campaign scenarios
          </p>
          <h2 className="mt-3 text-5xl sm:text-6xl">
            ILLUSTRATIVE CAMPAIGN SCENARIOS
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            See how strategically planned radio campaigns can support different
            business objectives. The scenarios below are illustrative, not
            verified client results.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {caseStudies.map((c) => (
              <article
                key={c.client}
                className="flex flex-col rounded-xl border border-border bg-card p-6"
              >
                <div className="flex items-center justify-between font-dial text-[11px] uppercase tracking-[0.2em]">
                  <span className="text-muted-foreground">{c.client}</span>
                  <span className="text-primary">{c.tag}</span>
                </div>
                <h3 className="mt-4 text-2xl leading-snug">{c.headline}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {c.body}
                </p>
                <div className="mt-6 rounded-lg border border-border bg-surface p-4">
                  <p className="font-dial text-[10px] uppercase tracking-[0.2em] text-signal">
                    Campaign approach
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {c.approach.map((a) => (
                      <li key={a} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 border-t border-border pt-3 text-sm">
                    <span className="font-semibold text-foreground">
                      Objective:
                    </span>{" "}
                    <span className="text-muted-foreground">{c.objective}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="font-dial text-[11px] uppercase tracking-[0.35em] text-signal">
          Why SmartAds
        </p>
        <h2 className="mt-3 max-w-3xl text-5xl sm:text-6xl">
          THE BEST RADIO AGENCY IS THE ONE THAT SHOWS ITS WORK.
        </h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w, i) => (
            <div key={w.t} className="bg-card p-6">
              <span className="font-dial text-xs text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-2xl">{w.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {w.d}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-center font-dial text-sm uppercase tracking-[0.35em] text-primary">
          SmartAds — Making every broadcast count.
        </p>
      </section>

      {/* LEAD MAGNET + FORM */}
      <section className="border-t border-border bg-surface/40 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <p className="font-dial text-[11px] uppercase tracking-[0.35em] text-primary">
              Free download included
            </p>
            <h2 className="mt-3 text-5xl sm:text-6xl">
              THE {new Date().getFullYear()} INDIA FM RATE &amp; REACH REPORT
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              46 pages. Every major station, city by city: prime-time rates,
              listener profiles, RJ mention pricing, festival surcharges and the
              negotiation levers most brands never ask for.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Station-wise 10 / 20 / 30-sec rate benchmarks",
                "Drive-time vs non-prime reach curves",
                "RJ mention & sponsorship price bands",
                "A ready reach-vs-frequency planning template",
              ].map((li) => (
                <li key={li} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-muted-foreground">{li}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 overflow-hidden rounded-xl border border-border">
              <img
                src={rjStudio}
                alt="Radio jockey recording a brand read in a broadcast studio"
                loading="lazy"
                width={1408}
                height={1008}
                className="h-56 w-full object-cover"
              />
            </div>
          </div>
          <LeadForm />
        </div>
      </section>
    </div>
  );
}
