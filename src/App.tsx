import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

const properties = [
  {
    id: "harbour-view-residences",
    name: "Harbour View Residences",
    type: "Waterfront Villas",
    location: "Dona Paula, Goa",
    beds: "4 bedrooms",
    area: "3,850 sq ft",
    image: "harbour-view",
    alt: "Waterfront villa and pool lit at dusk",
    intro:
      "Open your doors to the water. Generous terraces, airy living spaces and soft natural finishes make the shoreline a part of everyday life.",
    features: ["Private pool", "Waterfront terraces", "Four ensuite bedrooms", "Covered parking"],
  },
  {
    id: "the-garden-collection",
    name: "The Garden Collection",
    type: "Garden Homes",
    location: "Assagao, Goa",
    beds: "3 bedrooms",
    area: "2,640 sq ft",
    image: "garden",
    alt: "Contemporary limestone home surrounded by a lush garden",
    intro:
      "Set among mature trees, these intimate homes bring the garden right up to the living room. Shaded courtyards offer a quiet place to linger, even on the warmest afternoons.",
    features: ["Private garden", "Shaded courtyard", "Open-plan kitchen", "Covered parking"],
  },
  {
    id: "the-horizon-apartments",
    name: "The Horizon Apartments",
    type: "Luxury Apartments",
    location: "Panaji, Goa",
    beds: "2–3 bedrooms",
    area: "1,480–2,150 sq ft",
    image: "horizon",
    alt: "Modern apartment building with curved balconies and palm trees",
    intro:
      "A considered city address with room to breathe. Deep balconies and wide windows bring light into the day, while landscaped common areas offer a quiet retreat.",
    features: ["Generous balconies", "Landscaped common areas", "Lift access", "Dedicated parking"],
  },
];
type Property = (typeof properties)[number];

const nav = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/properties", "Properties"],
  ["/why-choose-us", "Why Choose Us"],
  ["/contact", "Contact Us"],
];
const highlights = [
  { icon: "home", title: "Curated Properties", text: "Handpicked homes, thoughtfully selected." },
  { icon: "shield", title: "Trusted Expertise", text: "Clear guidance at every step." },
  { icon: "pin", title: "Exceptional Locations", text: "Addresses worth coming home to." },
];
const values = [
  {
    title: "A more considered shortlist",
    body: "We start with how you want to live. Then we look at the light, layout, location and everyday details that make a home work for you.",
  },
  {
    title: "Clarity at every step",
    body: "We help you ask better questions, compare options and understand what to verify before you make a decision.",
  },
  {
    title: "Local insight that matters",
    body: "From quieter streets to the daily commute, we look beyond the brochure to help you understand life in each neighbourhood.",
  },
];

const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-9 lg:px-[6.1%]";
const section = "py-14 sm:py-20 lg:py-24";
const fine = "text-sm font-bold tracking-[0.18em] uppercase";
const heading = "font-display text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.04]";
const field =
  "min-h-12 w-full border border-navy/25 bg-white px-3 py-2.5 text-navy aria-invalid:border-red-700";

function Icon({ name, className = "size-5" }: { name: string; className?: string }) {
  if (name === "whatsapp")
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.59 14.8L2 22l5.34-1.4A10 10 0 1 0 12.04 2Zm0 18.2c-1.49 0-2.95-.4-4.22-1.16l-.3-.18-3.17.83.85-3.08-.2-.32a8.23 8.23 0 1 1 7.04 3.91Zm4.51-6.15c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.16.25-.64.8-.78.97-.14.17-.29.19-.54.06-.24-.12-1.05-.38-2-1.23-.74-.66-1.24-1.48-1.39-1.72-.14-.26-.01-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.49-.4-.42-.55-.43l-.47-.01c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.68 4.24 3.76.6.25 1.06.4 1.42.52.6.19 1.14.16 1.56.09.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.29Z" />
      </svg>
    );
  const shapes: Record<string, ReactNode> = {
    arrow: <path d="M3.5 12h16m-6-6 6 6-6 6" />,
    back: <path d="M20 12H4m6-6-6 6 6 6" />,
    diagonal: <path d="M6 18 18 6M8 6h10v10" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="m5 5 14 14M19 5 5 19" />,
    home: <path d="m2.5 10 9.5-7.5 9.5 7.5M5 9v12h14V9m-9 12v-8h4v8" />,
    shield: <path d="M12 22s7-3.3 7-10V5l-7-2-7 2v7c0 6.7 7 10 7 10Zm-3-10 2 2 4-4" />,
    pin: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    bed: <path d="M3 18V7m18 11v-6a2 2 0 0 0-2-2h-8v5m-8 0h18M5 10h4v5H5z" />,
    area: <path d="M3 3h18v18H3zM8 16l8-8m-5 0h5v5" />,
    check: <path d="m5 12 4 4L19 6" />,
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {shapes[name]}
    </svg>
  );
}

function ButtonLink({
  to,
  children,
  variant = "gold",
}: {
  to: string;
  children: ReactNode;
  variant?: "gold" | "outline" | "light";
}) {
  const style =
    variant === "gold"
      ? "border-gold bg-gold text-navy hover:bg-[#dbbe85] active:bg-[#b99656]"
      : variant === "light"
        ? "border-gold/75 text-white hover:bg-gold hover:text-navy active:bg-[#b99656]"
        : "border-navy/45 text-navy hover:bg-navy hover:text-white active:bg-[#203b57]";
  return (
    <a
      href={`#${to}`}
      className={`inline-flex min-h-12 items-center justify-center gap-3 border px-5 py-2.5 text-sm font-bold transition-colors ${style}`}
    >
      {children}
    </a>
  );
}

// function Brand({ placement = 'header' }: { placement?: 'header' | 'footer' }) {
//   const size = placement === 'footer' ? 'w-[188px] sm:w-[212px]' : 'w-[144px] sm:w-[168px] lg:w-[192px]'
//   return <a href="#/" className={`inline-flex min-h-11 max-w-full items-center text-ivory ${size}`}>
//     <img
//       src={`${import.meta.env.BASE_URL}images/harbournest-realty-logo.png`}
//       alt="HarbourNest Realty home"
//       width={2400}
//       height={1600}
//       className="block h-auto w-full [filter:drop-shadow(0_0_0.5px_#f6f2ea)_drop-shadow(0_0_0.5px_#f6f2ea)]"
//     />
//   </a>
// }

function Brand() {
  return (
    <a
      href="#/"
      aria-label="HarbourNest Realty home"
      className="inline-flex min-h-24 w-fit items-center gap-4 text-ivory"
    >
      {/* Building logo symbol */}
      <span className="relative flex h-[90px] w-[110px] shrink-0 items-center justify-center overflow-hidden">
        <img
          src="/images/harbournest-realty-logo.png"
          alt="HarbourNest building logo"
          className="absolute top-0 h-[180%] w-[180%] max-w-none object-contain object-top"
        />
      </span>

      {/* Brand name */}
      <span className="flex flex-col justify-center gap-1">
        <span className="font-display text-[22px] font-bold leading-none tracking-wide text-[#F6F2EA]">
          HARBOURNEST
        </span>
        <span className="text-[11px] font-semibold leading-none tracking-[0.35em] text-[#C6A66B]">
          REALTY
        </span>
      </span>
    </a>
  );
}

function Photo({
  image,
  alt,
  className = "",
  eager = false,
}: {
  image: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div
      role="img"
      aria-label={`${alt} (image unavailable)`}
      className={`grid place-items-center bg-[#37516a] p-4 text-center text-sm text-white ${className}`}
    >
      <span>Image unavailable</span>
    </div>
  ) : (
    <img
      src={`${import.meta.env.BASE_URL}images/${image}.webp`}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      onError={() => setFailed(true)}
      className={`block object-cover ${className}`}
    />
  );
}

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const active = (to: string) =>
    to === path || (to === "/properties" && path.startsWith("/properties/"));
  return (
    <header
      className="relative z-20 bg-navy text-white"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div
        className={`${wrap} flex min-h-[76px] items-center justify-between gap-5 lg:min-h-[86px]`}
      >
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-8">
          {nav.map(([to, label]) => (
            <a
              key={to}
              href={`#${to}`}
              aria-current={active(to) ? "page" : undefined}
              className={`relative inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium hover:text-gold active:text-gold ${active(to) ? "text-gold after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-gold" : "text-ivory"}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <ButtonLink to="/contact" variant="light">
            Get in Touch <Icon name="diagonal" className="size-4" />
          </ButtonLink>
        </div>
        <button
          ref={toggle}
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
          className="grid size-11 shrink-0 cursor-pointer place-items-center border border-gold/60 text-white hover:text-gold active:bg-white/15 lg:hidden"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!open}
        className="border-t border-white/20 bg-navy py-3 lg:hidden"
      >
        <div className={wrap}>
          {nav.map(([to, label]) => (
            <a
              key={to}
              href={`#${to}`}
              aria-current={active(to) ? "page" : undefined}
              onClick={() => {
                setOpen(false);
                if (to === path) toggle.current?.focus();
              }}
              className={`flex min-h-11 items-center border-b border-white/15 px-1 text-sm hover:text-gold ${active(to) ? "text-gold" : "text-white"}`}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`${fine} flex items-center gap-3 ${light ? "text-[#efd3a0]" : "text-[#71541f]"}`}>
      <span className="h-px w-8 shrink-0 bg-gold" />
      {children}
    </p>
  );
}

function PropertyCard({ property: p }: { property: Property }) {
  return (
    <a
      href={`#/properties/${p.id}`}
      className="group block min-w-0 border border-[#ded8cc] bg-white transition-colors hover:border-[#8f733f] active:bg-ivory"
    >
      <div className="relative overflow-hidden">
        <Photo
          image={p.image}
          alt={p.alt}
          className="aspect-[1.45] w-full transition-transform duration-500 group-hover:scale-[1.035]"
        />
        <span className="absolute top-3 left-3 bg-ivory px-3 py-1.5 text-xs font-bold tracking-[0.1em] text-navy uppercase">
          {p.type}
        </span>
      </div>
      <div className="p-5 xl:p-6">
        <p className="mb-2 flex items-center gap-1.5 text-sm text-muted">
          <Icon name="pin" className="size-4" />
          {p.location}
        </p>
        <h3 className="font-display text-[1.65rem] leading-tight">{p.name}</h3>
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
          <span className="flex items-center gap-1.5">
            <Icon name="bed" className="size-4" />
            {p.beds}
          </span>
          <span className="flex items-center gap-1.5">
            <Icon name="area" className="size-4" />
            {p.area}
          </span>
        </div>
        <span className="mt-5 flex min-h-11 items-center justify-between gap-3 border-t border-[#ded8cc] pt-3 text-sm font-bold">
          View Property <Icon name="diagonal" className="size-4" />
        </span>
      </div>
    </a>
  );
}

function PropertyGrid({ items }: { items: Property[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}

function ContactBand() {
  return (
    <section className="border-b border-white/20 bg-navy py-14 text-ivory sm:py-19">
      <div className={`${wrap} flex flex-wrap items-end justify-between gap-7`}>
        <div>
          <Eyebrow light>LET’S FIND YOUR HOME</Eyebrow>
          <h2 className={`${heading} mt-4`}>Your next chapter starts here.</h2>
          <p className="mt-4 max-w-lg text-[#e0e7ed]">
            Tell us what home looks like to you. We’ll help you find a place that feels right.
          </p>
        </div>
        <ButtonLink to="/contact">
          Start a Conversation <Icon name="arrow" />
        </ButtonLink>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[555px] items-center bg-navy text-white sm:min-h-[600px] lg:min-h-[min(650px,67vw)]">
        <Photo
          image="harbour-hero"
          alt="Contemporary coastal residence overlooking a pool at twilight"
          className="absolute inset-0 -z-30 h-full w-full object-[61%_center] lg:object-center"
          eager
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[#091724]/42 sm:bg-[#091724]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-[#081625]/95 via-[#101d2b]/52 to-transparent lg:via-[#101d2b]/38"
        />
        <div className={`${wrap} relative py-19 sm:py-24 lg:py-27`}>
          <Eyebrow light>EXCEPTIONAL HOMES. CONSIDERED LIVING.</Eyebrow>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.75rem,6.05vw,5.65rem)] leading-[0.98] tracking-[-0.026em]">
            A HOME THAT
            <br className="hidden min-[390px]:block" /> FEELS LIKE{" "}
            <span className="text-[#efd3a0]">YOURS.</span>
          </h1>
          <p className="mt-6 max-w-[375px] text-base leading-relaxed text-[#f5f1e9] sm:text-lg">
            Discover thoughtfully designed homes for a more comfortable and meaningful lifestyle.
          </p>
          <div className="mt-8">
            <ButtonLink to="/properties">
              Explore Properties <Icon name="arrow" />
            </ButtonLink>
          </div>
          <p className="absolute right-[6.1%] bottom-5 hidden items-center gap-3 text-xs font-semibold tracking-[0.16em] text-white uppercase lg:flex">
            <span className="h-px w-8 bg-gold" /> Coastal Living · Goa
          </p>
        </div>
      </section>
      <section aria-label="What sets us apart" className="border-b border-navy/12 bg-ivory">
        <div
          className={`${wrap} grid divide-y divide-navy/14 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-6`}
        >
          {highlights.map((item) => (
            <div
              key={item.icon}
              className="flex items-center gap-4 py-4 sm:px-4 lg:justify-center lg:gap-5"
            >
              <Icon name={item.icon} className="size-8 shrink-0 text-[#886a33]" />
              <div>
                <h2 className="font-display text-xl leading-tight">{item.title}</h2>
                <p className="mt-1 text-sm text-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className={`${wrap} ${section}`}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 sm:mb-10">
          <div>
            <Eyebrow>THE HARBOURNEST COLLECTION</Eyebrow>
            <h2 className={`${heading} mt-3`}>Featured Properties</h2>
            <p className="mt-3 max-w-xl text-muted">
              Distinctive homes, carefully chosen for the way you want to live.
            </p>
          </div>
          <ButtonLink to="/properties" variant="outline">
            View All Properties <Icon name="diagonal" className="size-4" />
          </ButtonLink>
        </div>
        <PropertyGrid items={properties} />
      </section>
      <section className="bg-ivory">
        <div className={`${wrap} ${section} grid items-center gap-9 md:grid-cols-2 lg:gap-20`}>
          <Photo
            image="interior"
            alt="A light-filled living room with natural textures"
            className="aspect-[1.24] w-full"
          />
          <div>
            <Eyebrow>ABOUT HARBOURNEST</Eyebrow>
            <h2 className={`${heading} mt-4`}>A more personal way to find home.</h2>
            <p className="mt-5 max-w-lg leading-relaxed text-muted">
              A home is more than an address. It shapes your mornings, welcomes your people and
              gives you space to be yourself. We bring that perspective to every property we select.
            </p>
            <div className="mt-7">
              <ButtonLink to="/about" variant="outline">
                Get to Know Us <Icon name="arrow" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <section className={`${wrap} ${section}`}>
        <Eyebrow>THE HARBOURNEST DIFFERENCE</Eyebrow>
        <h2 className={`${heading} mt-4`}>Why Choose Us</h2>
        <ValueList />
        <div className="mt-8">
          <ButtonLink to="/why-choose-us" variant="outline">
            How We Work <Icon name="arrow" />
          </ButtonLink>
        </div>
      </section>
      <section className="bg-ivory">
        <div className={`${wrap} ${section}`}>
          <Eyebrow>LIFESTYLE & ARCHITECTURE</Eyebrow>
          <h2 className={`${heading} mt-4 mb-8`}>Spaces to slow down in.</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["loggia", "Quiet afternoons", "Timber-framed poolside loggia"],
              ["interior", "Room to unwind", "Sun-filled living room with ivory seating"],
              ["terrace", "Life by the coast", "Limestone terrace overlooking the coast"],
            ].map(([image, label, alt]) => (
              <figure key={image}>
                <Photo image={image} alt={alt} className="aspect-[1.2] w-full" />
                <figcaption className="mt-2 font-display text-xl">{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}

function PageIntro({ label, title, text }: { label: string; title: string; text: string }) {
  return (
    <section className="border-b border-navy/15 bg-ivory">
      <div className={`${wrap} py-13 sm:py-18 lg:py-22`}>
        <Eyebrow>{label}</Eyebrow>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.65rem,6vw,5.15rem)] leading-[1.02] tracking-[-0.02em]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{text}</p>
      </div>
    </section>
  );
}

function ValueList() {
  return (
    <div className="mt-8 grid gap-6 md:grid-cols-3">
      {values.map(({ title, body }, i) => (
        <div key={title} className="border-t border-[#b1925a] pt-5">
          <span className="text-sm font-bold tracking-widest text-[#71541f]">0{i + 1}</span>
          <h3 className="mt-2 font-display text-2xl">{title}</h3>
          <p className="mt-2 max-w-sm leading-relaxed text-muted">{body}</p>
        </div>
      ))}
    </div>
  );
}

function About() {
  return (
    <>
      <PageIntro
        label="ABOUT US"
        title="Home, from a different perspective."
        text="HarbourNest Realty is built around a simple belief: finding the right home should feel as considered as the home itself."
      />
      <section className={`${wrap} ${section} grid items-center gap-9 md:grid-cols-2 lg:gap-18`}>
        <Photo
          image="interior"
          alt="Sunlight falling across a warmly furnished living room"
          className="aspect-[1.18] w-full"
          eager
        />
        <div>
          <Eyebrow>OUR POINT OF VIEW</Eyebrow>
          <h2 className={`${heading} mt-4`}>We start with how you live.</h2>
          <p className="mt-5 leading-relaxed text-muted">
            We look for the details that make ordinary days better: a bedroom that catches the
            morning light, a garden that invites you outside, a neighbourhood you can explore on
            foot.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Our collection brings together three different ways to live in Goa, from the waterfront
            at Dona Paula to the quiet lanes of Assagao and the city life of Panaji.
          </p>
          <div className="mt-7">
            <ButtonLink to="/properties" variant="outline">
              Explore the Collection <Icon name="arrow" />
            </ButtonLink>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}

function Why() {
  const steps = [
    [
      "Tell us what matters",
      "Share where you want to live, what spaces you need and how you want your days to feel.",
    ],
    ["Find your shortlist", "Compare the homes that fit, then ask about arranging a viewing."],
    [
      "Make an informed choice",
      "Take time to review the property details and verify them independently before committing.",
    ],
  ];
  return (
    <>
      <PageIntro
        label="WHY CHOOSE US"
        title="Find a home with confidence."
        text="Good advice leaves room for your questions. We bring care, local insight and a clear process to your search."
      />
      <section className={`${wrap} ${section}`}>
        <Eyebrow>THE DIFFERENCE</Eyebrow>
        <h2 className={`${heading} mt-4`}>What you can expect from us.</h2>
        <ValueList />
      </section>
      <section className="bg-ivory">
        <div className={`${wrap} ${section} grid items-center gap-9 md:grid-cols-2 lg:gap-18`}>
          <Photo
            image="terrace"
            alt="Coastal terrace with a view of the sea"
            className="aspect-[1.17] w-full"
          />
          <div>
            <Eyebrow>THE PROCESS</Eyebrow>
            <h2 className={`${heading} mt-4`}>From first hello to a shortlist.</h2>
            <ol className="mt-6 divide-y divide-navy/15">
              {steps.map(([title, text], i) => (
                <li key={title} className="flex gap-4 py-4">
                  <span className="pt-0.5 text-sm font-bold text-[#71541f]">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-xl">{title}</h3>
                    <p className="mt-1 text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}

function Properties() {
  const [type, setType] = useState("All properties");
  const items = properties.filter((p) => type === "All properties" || p.type === type);
  return (
    <>
      <PageIntro
        label="THE COLLECTION"
        title="Find your kind of home."
        text="Explore a select collection of waterfront villas, quiet garden homes and contemporary city apartments in Goa."
      />
      <section aria-label="Property listing" className={`${wrap} ${section}`}>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <label className="grid w-full max-w-xs gap-2 text-sm font-bold sm:w-auto">
            Property type
            <select
              className={`${field} min-w-0 sm:min-w-60`}
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              {["All properties", ...properties.map((p) => p.type)].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
          <p className="text-sm text-muted" aria-live="polite">
            {items.length} {items.length === 1 ? "property" : "properties"}
          </p>
        </div>
        <PropertyGrid items={items} />
      </section>
      <ContactBand />
    </>
  );
}

function Detail({ property: p }: { property: Property }) {
  return (
    <>
      <section className="border-b border-navy/15 bg-ivory">
        <div className={`${wrap} pb-10 pt-5 sm:pb-14`}>
          <a
            href="#/properties"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline"
          >
            <Icon name="back" className="size-4" /> Back to properties
          </a>
          <div className="mt-6">
            <Eyebrow>{p.type}</Eyebrow>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,5rem)] leading-none">
              {p.name}
            </h1>
            <p className="mt-4 flex items-center gap-2 text-muted">
              <Icon name="pin" />
              {p.location}
            </p>
          </div>
        </div>
      </section>
      <section aria-label={`${p.name} overview`} className={`${wrap} py-10 lg:py-15`}>
        <Photo
          image={p.image}
          alt={p.alt}
          className="max-h-[570px] min-h-[240px] w-full aspect-[1.3] md:aspect-[2.15]"
          eager
        />
        <div className="grid gap-9 pt-8 md:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <h2 className={heading}>A closer look</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{p.intro}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {p.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Icon name="check" className="size-4 shrink-0 text-[#71541f]" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <aside className="self-start border border-navy/15 bg-ivory p-5 sm:p-7">
            <h2 className="font-display text-2xl">At a glance</h2>
            <p className="mt-4 flex gap-2 text-muted">
              <Icon name="bed" />
              {p.beds}
            </p>
            <p className="mt-3 flex gap-2 text-muted">
              <Icon name="area" />
              {p.area}
            </p>
            <div className="mt-6">
              <ButtonLink to={`/contact?property=${p.id}`}>
                Ask About a Viewing <Icon name="arrow" />
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>
      <section className={`${wrap} pb-14 sm:pb-20`}>
        <h2 className={`${heading} mb-6`}>Explore more homes</h2>
        <PropertyGrid items={properties.filter((item) => item.id !== p.id)} />
      </section>
    </>
  );
}

const initialForm = { name: "", email: "", message: "" };
type FormFields = typeof initialForm;
const formFields = [
  ["name", "Full name"],
  ["email", "Email address"],
  ["message", "How can we help?"],
] as const;

function Contact({ subject }: { subject: string | null }) {
  const [form, setForm] = useState<FormFields>(initialForm);
  const [property, setProperty] = useState(properties.find((p) => p.id === subject)?.id ?? "");
  const [errors, setErrors] = useState<Partial<FormFields>>({});
  const [submitted, setSubmitted] = useState(false);
  const confirmation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (submitted) confirmation.current?.focus();
  }, [submitted]);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Partial<FormFields> = {};
    if (!form.name.trim()) next.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Enter a valid email address.";
    if (!form.message.trim()) next.message = "Tell us a little about what you’re looking for.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) (event.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
    else setSubmitted(true);
  }
  return (
    <>
      <PageIntro
        label="CONTACT US"
        title="Let’s talk about home."
        text="Whether you’re just beginning your search or have a particular home in mind, tell us what you’re looking for."
      />
      <section className={`${wrap} ${section} grid gap-9 md:grid-cols-[0.75fr_1.25fr] lg:gap-18`}>
        <div>
          <Eyebrow>INQUIRIES & VIEWINGS</Eyebrow>
          <h2 className={`${heading} mt-4`}>How can we help?</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            Ask about a specific home, or share what matters most so we can help narrow your search.
          </p>
          <Photo
            image="loggia"
            alt="Shaded garden lounge beside a pool"
            className="mt-7 aspect-[1.55] w-full"
          />
        </div>
        {submitted ? (
          <div
            ref={confirmation}
            tabIndex={-1}
            role="status"
            className="self-start border border-navy/20 bg-ivory p-6 sm:p-9"
          >
            <Icon name="check" className="mb-4 size-8 text-[#41583d]" />
            <h2 className="font-display text-3xl">
              Thank you, {form.name.trim().split(/\s+/)[0]}.
            </h2>
            <p className="mt-3 text-muted">
              Your inquiry passed validation. This is a preview, so your message was not sent.
            </p>
            <button
              type="button"
              className="mt-5 min-h-11 cursor-pointer border border-navy/50 px-4 text-sm font-bold hover:bg-navy hover:text-white"
              onClick={() => {
                setForm(initialForm);
                setErrors({});
                setSubmitted(false);
                requestAnimationFrame(() => document.getElementById("name")?.focus());
              }}
            >
              Write another inquiry
            </button>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={submit}
            className="grid gap-5 border border-navy/20 bg-ivory p-5 sm:p-8"
          >
            <p className="text-sm text-muted">
              Preview form. Nothing is sent or stored. All fields are required except the property
              selection.
            </p>
            {formFields.map(([key, label]) => {
              const attrs = {
                id: key,
                name: key,
                value: form[key],
                required: true,
                className: field,
                "aria-invalid": !!errors[key],
                "aria-describedby": errors[key] ? `${key}-error` : undefined,
                onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  setForm({ ...form, [key]: e.target.value });
                  if (errors[key]) setErrors({ ...errors, [key]: undefined });
                },
              };
              return (
                <div key={key} className={`grid gap-2 ${key === "message" ? "order-2" : ""}`}>
                  <label className="text-sm font-bold" htmlFor={key}>
                    {label}
                  </label>
                  {key === "message" ? (
                    <textarea rows={5} {...attrs} />
                  ) : (
                    <input
                      type={key === "email" ? "email" : "text"}
                      autoComplete={key}
                      {...attrs}
                    />
                  )}
                  {errors[key] && (
                    <p
                      id={`${key}-error`}
                      role="alert"
                      className="text-sm font-medium text-red-800"
                    >
                      {errors[key]}
                    </p>
                  )}
                </div>
              );
            })}
            <label className="order-1 grid gap-2 text-sm font-bold">
              Property of interest (optional)
              <select
                className={`${field} font-normal`}
                value={property}
                onChange={(e) => setProperty(e.target.value)}
              >
                <option value="">No property selected</option>
                {properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="order-3">
              <button
                type="submit"
                className="inline-flex min-h-12 cursor-pointer items-center gap-3 bg-gold px-5 py-2.5 text-sm font-bold hover:bg-[#dbbe85] active:bg-[#b99656]"
              >
                Submit Inquiry <Icon name="arrow" />
              </button>
            </div>
          </form>
        )}
      </section>
    </>
  );
}

const privacy = [
  [
    "Information entered in the form",
    "This prototype uses your name, email address and inquiry only to validate the form and display a confirmation in your current browser session. It does not send your inquiry to HarbourNest Realty or store it after you leave the page.",
  ],
  [
    "External services",
    "The site requests typography from Google Fonts. The WhatsApp link opens an external service whose own privacy terms apply. The preview uses a placeholder number; do not send personal information through it.",
  ],
  [
    "Before this site goes live",
    "This notice describes the prototype only. It should be updated before accepting real inquiries or introducing analytics or other data collection.",
  ],
];
const terms = [
  [
    "Illustrative property information",
    "The property listings, dimensions, features and architectural imagery are for demonstration. They do not constitute offers, verified specifications or statements of availability.",
  ],
  [
    "Independent verification",
    "Before making a real property decision, verify price, dimensions, availability and other material details directly, and obtain independent professional advice as needed.",
  ],
  [
    "Inquiries and external links",
    "Submitting the preview form does not send a message or book a viewing. External services operate under their own terms. The WhatsApp contact number shown in this prototype is not active.",
  ],
];

function Legal({ policy }: { policy: boolean }) {
  return (
    <>
      <PageIntro
        label={policy ? "YOUR INFORMATION" : "SITE INFORMATION"}
        title={policy ? "Privacy Policy" : "Terms & Conditions"}
        text={
          policy
            ? "How this website preview handles information."
            : "What to know when using this website preview."
        }
      />
      <article className={`${wrap} ${section}`}>
        <div className="max-w-3xl space-y-7">
          {(policy ? privacy : terms).map(([title, text]) => (
            <section key={title}>
              <h2 className="font-display text-2xl">{title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </section>
          ))}
          <a
            href="#/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline"
          >
            <Icon name="back" className="size-4" /> Back to home
          </a>
        </div>
      </article>
    </>
  );
}

function Footer() {
  return (
    <footer className="bg-navy pb-6 pt-12 text-ivory">
      <div className={wrap}>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.15fr]">
          <div>
            <Brand />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#e0e7ed]">
              Thoughtfully selected homes for a more comfortable and meaningful lifestyle.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-wider text-gold uppercase">Explore</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-3">
              {nav.map(([url, label]) => (
                <li key={url}>
                  <a
                    href={`#${url}`}
                    className="inline-flex min-h-11 items-center text-sm hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-wider text-gold uppercase">Get in touch</h2>
            <p className="mt-4 flex items-center gap-2 text-sm">
              <Icon name="pin" className="size-4 text-gold" /> Goa, India
            </p>
            <a
              href="#/contact"
              className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline"
            >
              Make an inquiry <Icon name="diagonal" className="size-4" />
            </a>
          </div>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-x-5 border-t border-white/20 pt-4 pr-15 xl:pr-0">
          <p className="py-2 text-sm text-[#e0e7ed]">
            © {new Date().getFullYear()} HarbourNest Realty.
          </p>
          <div className="flex flex-wrap gap-x-5">
            <a
              href="#/privacy-policy"
              className="inline-flex min-h-11 items-center text-sm hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href="#/terms-and-conditions"
              className="inline-flex min-h-11 items-center text-sm hover:underline"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1) || "/");
  const main = useRef<HTMLElement>(null);
  const firstRender = useRef(true);
  const [path, query = ""] = route.split("?");
  const property = path.startsWith("/properties/")
    ? properties.find((p) => `/properties/${p.id}` === path)
    : undefined;
  const pages: Record<string, [string, ReactNode]> = {
    "/": ["Home", <Home />],
    "/about": ["About Us", <About />],
    "/properties": ["Properties", <Properties />],
    "/why-choose-us": ["Why Choose Us", <Why />],
    "/contact": ["Contact Us", <Contact subject={new URLSearchParams(query).get("property")} />],
    "/privacy-policy": ["Privacy Policy", <Legal policy />],
    "/terms-and-conditions": ["Terms & Conditions", <Legal policy={false} />],
  };
  const [title, page] = property
    ? [property.name, <Detail property={property} />]
    : Object.hasOwn(pages, path)
      ? pages[path]
      : [
          "Page not found",
          <>
            <PageIntro
              label="PAGE NOT FOUND"
              title="This address isn’t on the list."
              text="The page you’re looking for may have moved."
            />
            <div className={`${wrap} py-12`}>
              <ButtonLink to="/">
                Return Home <Icon name="arrow" />
              </ButtonLink>
            </div>
          </>,
        ];
  useEffect(() => {
    const update = () => setRoute(window.location.hash.slice(1) || "/");
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  useEffect(() => {
    document.title = `${title} | HarbourNest Realty`;
    if (firstRender.current) firstRender.current = false;
    else {
      main.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [route, title]);
  return (
    <>
      <a
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
          main.current?.scrollIntoView();
        }}
        className="fixed top-2 left-2 z-50 -translate-y-[160%] bg-white px-4 py-3 font-bold focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header key={route} path={path} />
      <main id="main-content" ref={main} tabIndex={-1} className="outline-none">
        <div key={route}>{page}</div>
      </main>
      <Footer />
      <a
        href="https://wa.me/919372100780"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp (opens in a new tab; preview number)"
        className="fixed right-[24px] bottom-[24px] z-30 grid size-[56px] place-items-center rounded-full bg-[#087a4f] text-white shadow-[0_4px_16px_#10203340] outline-offset-4 focus-visible:outline-navy hover:bg-[#096541] active:bg-[#075036]"
      >
        <Icon name="whatsapp" className="size-8" />
      </a>
    </>
  );
}
