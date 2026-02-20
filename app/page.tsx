import Footer from "@/components/layout/Footer";

const HUGGA_URL = "https://huggaretreats.com";

const PL_LOGO =
  "https://thepicklelodge.com/cdn/shop/files/PickleLodge_Logo_v4-_2_trsp_1_5d144c34-feb4-457c-984d-fba86b1759bd.png?v=1745901625";

const PL_COURTS_1 =
  "https://thepicklelodge.com/cdn/shop/files/A4F2E440-FBF4-46D1-928D-1611E34D7A62_1_105_c.jpg?v=1745935837";

const PL_COURTS_2 =
  "https://thepicklelodge.com/cdn/shop/files/IMG_1270.jpg?v=1756295707";

const PL_BAR =
  "https://thepicklelodge.com/cdn/shop/files/97B5A564-856B-491D-BA6B-896E0699C710_1_105_c_7ba43f18-e0a0-40f9-93a6-c5a2b6fc7ce4.jpg?v=1745933407";

const cabins = [
  {
    slug: "prairie",
    name: "Prairie Cabin",
    tagline: "Open skies and golden light.",
    image: "/images/cabins/prairie/prairie-1.jpg",
  },
  {
    slug: "rock",
    name: "Rock Cabin",
    tagline: "Grounded in stone and stillness.",
    image: "/images/cabins/rock/rock-1.jpg",
  },
  {
    slug: "creek",
    name: "Creek Cabin",
    tagline: "The sound of water. Nothing else.",
    image: "/images/cabins/creek/creek-1.jpg",
  },
  {
    slug: "pine",
    name: "Pine Cabin",
    tagline: "Sheltered beneath the canopy.",
    image: "/images/cabins/pine/pine-1.jpg",
  },
];

const itinerary = [
  {
    number: "01",
    day: "Friday",
    title: "The Pickle Lodge",
    location: "Cincinnati, Ohio",
    description:
      "Hit the courts. Play hard. When the last game wraps, walk straight to Erne's Pickle Bar. You earned it.",
    image: PL_COURTS_1,
    imageAlt: "Pickleball courts at The Pickle Lodge",
  },
  {
    number: "02",
    day: "Saturday",
    title: "Arrive at Hugga",
    location: "Hocking Hills, Ohio — 2 hrs south",
    description:
      "Check in. Step into your private sauna. Follow it with a cold plunge. Let the forest take over from there.",
    image: "/images/cabins/prairie/prairie-sauna.png",
    imageAlt: "Private sauna at Hugga Retreats",
  },
  {
    number: "03",
    day: "Sunday",
    title: "Slow Morning",
    location: "Hocking Hills, Ohio",
    description:
      "Trails. Fire pit. Coffee on the deck. Leave when you're ready — and only when you're ready.",
    image: "/images/trails/trail-3.jpg",
    imageAlt: "Forest trails at Hugga Retreats",
  },
];

const amenities = [
  {
    label: "Private Sauna",
    description:
      "Heated to your preference. Step in after the courts. Stay as long as you like.",
  },
  {
    label: "Cold Plunge",
    description:
      "The contrast is clarifying. A reset for your nervous system — and a reminder that discomfort and aliveness are close neighbors.",
  },
  {
    label: "42 Acres of Trail",
    description:
      "Miles of private forest, meadow, and creek corridor. Never shared with other guests.",
  },
];

const faqs = [
  {
    q: "How far is The Pickle Lodge from Hugga?",
    a: "About two hours. The Pickle Lodge is in Cincinnati (North Shore and Lunken Landing). Hugga is in Hocking Hills — a straight shot south on US-33.",
  },
  {
    q: "Do I need to book both separately?",
    a: "Yes. Book your Hugga cabin at huggaretreats.com, then visit The Pickle Lodge before you head south. No coordination required — just show up and play.",
  },
  {
    q: "What's included at Hugga?",
    a: "Every cabin includes a private sauna, cold plunge, hot tub, fire pit, trail access, full kitchen, and high-speed WiFi. Optional private chef dining with Columbus chef John Lawrence is available as an add-on.",
  },
];

export default function Home() {
  return (
    <>
      {/* ─── Co-Branded Header ─────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#3F3F2C] shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href={HUGGA_URL}>
            <span
              className="font-heading text-2xl font-medium text-[#F7F1E1] tracking-wide"
              style={{ letterSpacing: "0.08em" }}
            >
              Huggä
            </span>
          </a>

          <div className="flex items-center gap-4">
            <span className="font-body text-sm text-[#F7F1E1]/40 tracking-widest">
              ×
            </span>
            <img
              src={PL_LOGO}
              alt="The Pickle Lodge"
              className="h-8 w-auto object-contain brightness-0 invert"
            />
          </div>

          <a
            href={`${HUGGA_URL}/#cabins`}
            className="font-body text-sm tracking-widest uppercase px-5 py-2.5 bg-[#B17548] text-[#F7F1E1] hover:bg-[#66371B] transition-colors duration-200 rounded-sm"
          >
            Book Now
          </a>
        </div>
      </header>

      {/* ─── Hero — Split Screen ───────────────────────────────────────── */}
      <section className="relative h-screen min-h-[600px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 grid grid-cols-2">
          <div className="relative overflow-hidden">
            <img
              src={PL_COURTS_2}
              alt="The Pickle Lodge courts"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#3F3F2C]/60" />
          </div>
          <div className="relative overflow-hidden">
            <img
              src="/images/cabins/creek/creek-1.jpg"
              alt="Hugga Retreats cabin"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#3F3F2C]/60" />
          </div>
        </div>

        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-[#B17548]/40 z-10" />

        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
          <p className="font-body text-xs tracking-[0.35em] uppercase text-[#B17548] mb-6">
            Cincinnati &rarr; Hocking Hills
          </p>
          <h1
            className="font-heading text-6xl md:text-8xl font-light text-[#F7F1E1] leading-none mb-8"
            style={{ letterSpacing: "-0.01em" }}
          >
            Play Hard.
            <br />
            <em>Recover Harder.</em>
          </h1>
          <p className="font-body text-base md:text-lg text-[#E3D8C1]/80 max-w-xl mx-auto leading-relaxed mb-12">
            A weekend made for people who go all in on the court — and know
            what real rest actually feels like.
          </p>
          <a
            href="#itinerary"
            className="inline-block font-body text-sm tracking-widest uppercase px-8 py-4 bg-[#B17548] text-[#F7F1E1] hover:bg-[#66371B] transition-colors duration-300 rounded-sm"
          >
            See the Package
          </a>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce z-20">
          <div className="w-px h-10 bg-[#F7F1E1]/30" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#B17548]" />
        </div>
      </section>

      {/* ─── Co-Brand Bridge ───────────────────────────────────────────── */}
      <section className="bg-[#3F3F2C] py-16 px-6">
        <div className="max-w-xl mx-auto flex flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-6">
            <span
              className="font-heading text-3xl font-medium text-[#F7F1E1] tracking-wide"
              style={{ letterSpacing: "0.08em" }}
            >
              Huggä
            </span>
            <span className="font-body text-xl text-[#B17548]">×</span>
            <img
              src={PL_LOGO}
              alt="The Pickle Lodge"
              className="h-10 w-auto object-contain brightness-0 invert"
            />
          </div>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#B17548]">
            Two of Cincinnati&rsquo;s best experiences. One weekend.
          </p>
        </div>
      </section>

      {/* ─── The Concept ──────────────────────────────────────────────── */}
      <section className="bg-[#F7F1E1] py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#B17548] mb-6">
            The Idea
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-[#3F3F2C] mb-6">
            Friday, you earned it.
            <br />
            <em>Saturday, you feel it.</em>
          </h2>
          <div className="w-10 h-px bg-[#B17548] mx-auto mb-10" />
          <div className="flex flex-col gap-5 font-body text-base text-[#3F3F2C]/65 leading-relaxed">
            <p>
              Pickleball players already know: performance is built on recovery.
              Sauna and cold plunge aren&rsquo;t luxury — they&rsquo;re what elite athletes
              have known for decades. Heat flushes lactic acid. Cold reduces
              inflammation. The contrast is clarifying in ways that a good
              night&rsquo;s sleep alone can&rsquo;t replicate.
            </p>
            <p>
              At Hugga, that recovery happens on 42 private acres in Hocking
              Hills — minutes from Cedar Falls and Old Man&rsquo;s Cave. Private sauna.
              Cold plunge. Hot tub. Miles of trail. Stillness that actually
              reaches you.
            </p>
            <p>
              Play Friday. Drive two hours south. Let Hugga do the rest.
            </p>
          </div>
        </div>
      </section>

      {/* ─── The Itinerary ────────────────────────────────────────────── */}
      <section id="itinerary" className="bg-[#E3D8C1] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#B17548] mb-4">
              The Weekend
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-[#3F3F2C]">
              How it plays out.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {itinerary.map((step) => (
              <div
                key={step.number}
                className="bg-[#F7F1E1] flex flex-col group overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3F3F2C]/60 to-transparent" />
                  <span className="absolute bottom-4 left-5 font-body text-3xl font-light text-[#F7F1E1]/40 tracking-tight">
                    {step.number}
                  </span>
                </div>
                <div className="flex flex-col gap-3 p-8">
                  <p className="font-body text-xs tracking-[0.3em] uppercase text-[#B17548]">
                    {step.day}
                  </p>
                  <h3 className="font-heading text-2xl font-medium text-[#3F3F2C]">
                    {step.title}
                  </h3>
                  <p className="font-body text-xs text-[#3F3F2C]/40 tracking-wide">
                    {step.location}
                  </p>
                  <div className="w-6 h-px bg-[#B17548]" />
                  <p className="font-body text-sm text-[#3F3F2C]/65 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Recovery — Dark Section ───────────────────────────────────── */}
      <section className="bg-[#3F3F2C] py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#B17548] mb-8">
              The Recovery
            </p>
            <blockquote className="font-heading text-3xl md:text-4xl font-light italic text-[#F7F1E1] leading-relaxed">
              &ldquo;Heat, sweat, and silence — the oldest recovery protocol there
              is.&rdquo;
            </blockquote>
            <div className="mt-10 overflow-hidden">
              <img
                src="/images/cabins/prairie/prairie-cold-plunge.png"
                alt="Cold plunge at Hugga"
                className="w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-10">
            {amenities.map((amenity) => (
              <div key={amenity.label} className="flex flex-col gap-3">
                <div className="w-10 h-px bg-[#B17548]" />
                <h3 className="font-heading text-2xl font-medium text-[#F7F1E1]">
                  {amenity.label}
                </h3>
                <p className="font-body text-sm text-[#E3D8C1]/65 leading-relaxed">
                  {amenity.description}
                </p>
              </div>
            ))}
            <div className="overflow-hidden mt-2">
              <img
                src="/images/cabins/prairie/prairie-sauna.png"
                alt="Private sauna at Hugga"
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Pickle Lodge Spotlight ────────────────────────────────────── */}
      <section className="bg-[#F7F1E1] py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative overflow-hidden aspect-[4/3]">
            <img
              src={PL_COURTS_1}
              alt="The Pickle Lodge Cincinnati"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-6">
            <img
              src={PL_LOGO}
              alt="The Pickle Lodge"
              className="h-12 w-auto object-contain object-left"
            />
            <div className="w-10 h-px bg-[#B17548]" />
            <h2 className="font-heading text-4xl md:text-5xl font-light text-[#3F3F2C]">
              Cincinnati&rsquo;s home for pickleball.
            </h2>
            <div className="flex flex-col gap-4 font-body text-base text-[#3F3F2C]/65 leading-relaxed">
              <p>
                With 23 individually-fenced courts across two Cincinnati
                locations, The Pickle Lodge is the city&rsquo;s largest and most
                complete pickleball facility — built for players of every level,
                from first-timers to competitive league players.
              </p>
              <p>
                Erne&rsquo;s Pickle Bar (18 taps, cocktails, wine, and spirits) and
                Two Cities Pizza make The Pickle Lodge the kind of place you
                play longer than you planned and leave later than you expected.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-2">
              {[
                { stat: "23", label: "Courts" },
                { stat: "2", label: "Locations" },
                { stat: "18", label: "Taps at Erne's" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span className="font-heading text-3xl font-light text-[#B17548]">
                    {item.stat}
                  </span>
                  <span className="font-body text-xs tracking-widest uppercase text-[#3F3F2C]/50">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
            <a
              href="https://thepicklelodge.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block self-start font-body text-sm tracking-widest uppercase px-8 py-4 border border-[#3F3F2C]/30 text-[#3F3F2C] hover:bg-[#3F3F2C] hover:text-[#F7F1E1] transition-colors duration-300 rounded-sm mt-2"
            >
              Visit The Pickle Lodge
            </a>
          </div>
        </div>
      </section>

      {/* ─── Cabin Picker ─────────────────────────────────────────────── */}
      <section id="cabins" className="bg-[#E3D8C1] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#B17548] mb-4">
              Choose Your Cabin
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-[#3F3F2C]">
              Where you&rsquo;ll wake up.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {cabins.map((cabin) => (
              <a
                key={cabin.slug}
                href={`${HUGGA_URL}/${cabin.slug}`}
                className="relative aspect-[4/3] overflow-hidden group block"
              >
                <img
                  src={cabin.image}
                  alt={cabin.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3F3F2C]/85 via-[#3F3F2C]/20 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="font-heading text-2xl font-medium text-[#F7F1E1] mb-1">
                    {cabin.name}
                  </h3>
                  <p className="font-body text-xs text-[#E3D8C1]/70 tracking-wide">
                    {cabin.tagline}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href={`${HUGGA_URL}/#cabins`}
              className="inline-block font-body text-sm tracking-widest uppercase px-10 py-4 bg-[#3F3F2C] text-[#F7F1E1] hover:bg-[#B17548] transition-colors duration-300 rounded-sm"
            >
              Explore All Cabins
            </a>
          </div>
        </div>
      </section>

      {/* ─── Photo Strip ──────────────────────────────────────────────── */}
      <section className="bg-[#3F3F2C] py-0 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 h-64 md:h-80">
          <div className="relative overflow-hidden">
            <img
              src={PL_BAR}
              alt="Erne's Pickle Bar"
              className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-[#3F3F2C]/30" />
            <p className="absolute bottom-4 left-5 font-body text-xs tracking-[0.2em] uppercase text-[#E3D8C1]/60">
              Erne&rsquo;s Pickle Bar
            </p>
          </div>
          <div className="relative overflow-hidden">
            <img
              src="/images/cabins/creek/creek-2.jpg"
              alt="Hugga creek cabin"
              className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-[#3F3F2C]/30" />
          </div>
          <div className="relative overflow-hidden">
            <img
              src={PL_COURTS_2}
              alt="Pickleball courts"
              className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-[#3F3F2C]/30" />
            <p className="absolute bottom-4 left-5 font-body text-xs tracking-[0.2em] uppercase text-[#E3D8C1]/60">
              The Pickle Lodge
            </p>
          </div>
        </div>
      </section>

      {/* ─── FAQ ──────────────────────────────────────────────────────── */}
      <section className="bg-[#F7F1E1] py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#B17548] mb-4">
              Questions
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-[#3F3F2C]">
              Good to know.
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-[#3F3F2C]/10">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="py-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12"
              >
                <h3 className="font-heading text-xl font-medium text-[#3F3F2C]">
                  {faq.q}
                </h3>
                <p className="font-body text-sm text-[#3F3F2C]/65 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Final CTA ────────────────────────────────────────────────── */}
      <section className="bg-[#3F3F2C] py-32 px-6 text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-6">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#B17548]">
            Hugga × The Pickle Lodge
          </p>
          <h2 className="font-heading text-5xl md:text-6xl font-light text-[#F7F1E1] leading-tight">
            The weekend you&rsquo;ve been
            <br />
            <em>putting off.</em>
          </h2>
          <p className="font-body text-base text-[#E3D8C1]/65 leading-relaxed max-w-md">
            Four private cabins. Private saunas. 42 acres. Two hours from
            Cincinnati.
          </p>
          <a
            href={`${HUGGA_URL}/#cabins`}
            className="mt-4 inline-block font-body text-sm tracking-widest uppercase px-10 py-4 bg-[#B17548] text-[#F7F1E1] hover:bg-[#66371B] transition-colors duration-300 rounded-sm"
          >
            Book Your Cabin
          </a>

          <div className="mt-10 flex items-center gap-5 opacity-40">
            <span
              className="font-heading text-xl font-medium text-[#F7F1E1] tracking-wide"
              style={{ letterSpacing: "0.08em" }}
            >
              Huggä
            </span>
            <span className="font-body text-sm text-[#B17548]">×</span>
            <img
              src={PL_LOGO}
              alt="The Pickle Lodge"
              className="h-6 w-auto object-contain brightness-0 invert"
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
