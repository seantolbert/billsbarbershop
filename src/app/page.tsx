import Image from "next/image";
import business from "@/config/business.json";
import { HoursTable } from "@/components/hours-table";

const { contact, hours, rating, reviews, services, highlights, images, payment } = business;

const dayNames: Record<number, string> = {
  0: "Sunday", 1: "Monday", 2: "Tuesday", 3: "Wednesday", 4: "Thursday", 5: "Friday", 6: "Saturday",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: business.name,
  telephone: contact.phone,
  image: images.hero.src,
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.street,
    addressLocality: "Annandale",
    addressRegion: "VA",
    postalCode: "22003",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", ...contact.geo },
  openingHoursSpecification: hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: dayNames[h.dayIndex],
    opens: h.opens,
    closes: h.closes,
  })),
  paymentAccepted: "Cash",
  currenciesAccepted: "USD",
  hasMap: contact.mapsUrl,
};

function SampleNote({ credit }: { credit: string }) {
  return (
    <p className="mt-2 text-xs text-muted">
      {business.sampleImageryNote} Photo: {credit}.
    </p>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <span className="text-accent" aria-hidden>
      {"★".repeat(Math.round(value))}
      <span className="text-rule">{"★".repeat(5 - Math.round(value))}</span>
    </span>
  );
}

const buttonBase =
  "inline-flex min-h-12 items-center justify-center rounded-pill px-6 text-base font-semibold transition-colors";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="sticky top-0 z-20 border-b border-rule bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="font-serif text-lg leading-tight font-semibold tracking-tight sm:text-2xl">
            {business.name}
          </a>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="rounded-pill border border-accent px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-accent sm:px-3 sm:text-sm">
              {payment.label}
            </span>
            <a href={contact.phoneHref} className={`${buttonBase} min-h-10 bg-accent px-4 text-sm text-accent-ink hover:bg-ink`}>
              <span className="sm:hidden">Call</span>
              <span className="hidden sm:inline">Call {contact.phone}</span>
            </a>
          </div>
        </div>
        <div className="pole-stripe h-1.5" aria-hidden />
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 pb-16 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-14 md:pt-16 md:pb-24">
          <div>
            <p className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">
              {contact.landmark} · Annandale, VA
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              {business.tagline}.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{business.intro}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={contact.phoneHref} className={`${buttonBase} bg-accent text-accent-ink hover:bg-ink`}>
                Call {contact.phone}
              </a>
              <a
                href={contact.directionsUrl}
                className={`${buttonBase} border border-ink text-ink hover:bg-ink hover:text-band-ink`}
              >
                Get directions
              </a>
            </div>

            <a href={rating.url} className="mt-8 inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted hover:text-ink">
              <Stars value={rating.value} />
              <span>
                <strong className="text-ink">{rating.value}</strong> on {rating.source} from {rating.count} reviews
              </span>
            </a>
          </div>

          <figure>
            <Image
              src={images.hero.src}
              alt={images.hero.alt}
              width={images.hero.width}
              height={images.hero.height}
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="aspect-[4/5] w-full rounded-image object-cover shadow-[0_24px_60px_-30px_rgba(30,26,23,0.45)]"
            />
            <figcaption>
              <SampleNote credit={images.hero.credit} />
            </figcaption>
          </figure>
        </section>

        {/* Cash only + highlights */}
        <section className="bg-band text-band-ink" aria-labelledby="good-to-know">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
            <h2 id="good-to-know" className="sr-only">Good to know before you come</h2>
            <div className="grid gap-10 md:grid-cols-3 md:gap-8">
              {highlights.map((item, i) => (
                <div key={item.title} className={i === 0 ? "md:border-r md:border-white/15 md:pr-8" : ""}>
                  <p className={`font-serif font-semibold ${i === 0 ? "text-4xl sm:text-5xl" : "text-2xl"}`}>
                    {item.title}
                    {i === 0 && <span className="text-accent-on-band">.</span>}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-band-ink/80">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24" aria-labelledby="services-title">
          <div className="grid gap-12 md:grid-cols-[1fr_0.8fr] md:gap-16">
            <div>
              <h2 id="services-title" className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
                Something for everyone
              </h2>
              <p className="mt-4 max-w-lg text-lg text-muted">
                Bring the whole family. Everyone gets a good haircut and a friendly chat.
              </p>
              <ul className="mt-10 divide-y divide-rule border-y border-rule">
                {services.map((s) => (
                  <li key={s.name} className="grid gap-1 py-6 sm:grid-cols-[12rem_1fr] sm:gap-6">
                    <h3 className="font-serif text-xl font-semibold">{s.name}</h3>
                    <p className="text-muted">{s.body}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted">
                Questions about prices? Call us at{" "}
                <a href={contact.phoneHref} className="font-semibold text-accent underline underline-offset-4">
                  {contact.phone}
                </a>
                . Remember, {payment.label.toLowerCase()}.
              </p>
            </div>
            <figure className="md:pt-4">
              <Image
                src={images.interior.src}
                alt={images.interior.alt}
                width={images.interior.width}
                height={images.interior.height}
                sizes="(min-width: 768px) 35vw, 100vw"
                className="aspect-[4/5] w-full rounded-image object-cover"
              />
              <figcaption>
                <SampleNote credit={images.interior.credit} />
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Reviews */}
        <section className="border-y border-rule bg-surface" aria-labelledby="reviews-title">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 id="reviews-title" className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
                From our neighbors
              </h2>
              <a href={rating.url} className="text-sm font-semibold text-accent underline underline-offset-4">
                Read all {rating.count} reviews on {rating.source}
              </a>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {reviews.map((r) => (
                <figure key={r.author} className="flex flex-col rounded-card border border-rule bg-background p-7 sm:p-9">
                  <div className="text-lg" aria-label={`${r.rating} out of 5 stars`}>
                    <Stars value={r.rating} />
                  </div>
                  <blockquote className="mt-4 flex-1 font-serif text-xl leading-relaxed sm:text-2xl">
                    “{r.text}”
                  </blockquote>
                  <figcaption className="mt-6 text-sm text-muted">
                    <span className="font-semibold text-ink">{r.author}</span>, review on{" "}
                    <a href={rating.url} className="underline underline-offset-4 hover:text-ink">
                      {rating.source}
                    </a>
                    ,{" "}
                    {new Date(r.date + "T12:00:00").toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Hours + visit */}
        <section id="visit" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24" aria-labelledby="visit-title">
          <h2 id="visit-title" className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
            Come on in
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <h3 className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">Hours</h3>
              <div className="mt-4">
                <HoursTable hours={hours} timezone={business.timezone} />
              </div>
              <p className="mt-6 rounded-card bg-band px-5 py-4 text-band-ink">
                <strong className="font-semibold">{payment.label}.</strong>{" "}
                <span className="text-band-ink/80">{payment.note}</span>
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-[0.14em] text-accent uppercase">Find us</h3>
              <address className="mt-4 text-lg not-italic">
                <span className="font-semibold">{contact.street}</span>
                <br />
                {contact.locality}
                <br />
                <span className="text-muted">In the {contact.landmark}</span>
              </address>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={contact.directionsUrl} className={`${buttonBase} min-h-11 bg-accent text-accent-ink hover:bg-ink`}>
                  Get directions
                </a>
                <a
                  href={contact.phoneHref}
                  className={`${buttonBase} min-h-11 border border-ink text-ink hover:bg-ink hover:text-band-ink`}
                >
                  {contact.phone}
                </a>
              </div>
              <iframe
                title={`Map showing ${business.name} at ${contact.street}, ${contact.locality}`}
                src={contact.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="mt-8 aspect-[4/3] w-full rounded-image border border-rule"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-band text-band-ink">
        <div className="pole-stripe h-1.5" aria-hidden />
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 text-sm sm:px-6 md:grid-cols-3">
          <div>
            <p className="font-serif text-2xl font-semibold">{business.name}</p>
            <p className="mt-2 text-band-ink/70">{business.tagline}.</p>
          </div>
          <div className="text-band-ink/80">
            <p>{contact.street}</p>
            <p>{contact.locality}</p>
            <a href={contact.phoneHref} className="mt-2 inline-block font-semibold text-band-ink underline underline-offset-4">
              {contact.phone}
            </a>
          </div>
          <div className="text-band-ink/70">
            <p className="font-semibold text-band-ink">{payment.label}. Walk-ins welcome.</p>
            <p className="mt-2">
              Reviews and rating from{" "}
              <a href={rating.url} className="underline underline-offset-4">
                Google
              </a>
              . {business.sampleImageryNote}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
