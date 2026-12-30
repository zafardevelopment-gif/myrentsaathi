import HomePageClient from "./HomePageClient";
import Footer from "./Footer";
import CTA from "./CTA";
import Link from "next/link";
import { RULES_CHECKED, type RentRules } from "@/lib/rent-rules";

interface CityLandingProps {
  city: string;
  state: string;
  slug: string;
  neighborhoods: string[];
  /** The city whose page has the state rules in full; null on that page itself. */
  fullRules: { city: string; slug: string } | null;
  /** Other active cities for internal linking — passed from server component */
  otherCities?: { city_name: string; slug: string }[];
  rules: RentRules | null;
  notes: { who: string; settle: string } | null;
}

export default function CityLandingPage({ city, state, slug, neighborhoods, fullRules, otherCities, rules, notes }: CityLandingProps) {
  const localBizJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `MyRentSaathi ${city}`,
    description: `Rent management software for landlords and housing societies in ${city}, ${state}. Automate rent collection, manage tenants, and run societies digitally.`,
    applicationCategory: "BusinessApplication",
    areaServed: { "@type": "City", name: city, containedInPlace: { "@type": "State", name: state } },
    url: `https://www.myrentsaathi.com/rent-management-software/${slug}`,
  };

  return (
    <div className="bg-background text-ink overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBizJsonLd).replace(/</g, "\\u003c") }}
      />
      <HomePageClient />

      {/* Hero */}
      <section className="pt-28 pb-16 px-6 bg-gradient-to-br from-brand-900 to-[#1a0f00] text-white text-center">
        <nav className="text-[12px] text-white/50 mb-6 flex items-center justify-center gap-2">
          <Link href="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link href="/rent-management-software" className="hover:text-white">Cities</Link>
          <span>/</span>
          <span>{city}</span>
        </nav>
        <span className="inline-block px-4 py-1.5 rounded-3xl text-xs font-bold text-brand-400 bg-brand-900/80 border border-brand-700 tracking-wider mb-4">
          {city.toUpperCase()}, {state.toUpperCase()}
        </span>
        <h1 className="font-serif text-[42px] font-extrabold leading-tight tracking-tight max-w-[760px] mx-auto">
          Rent Management Software in {city}
        </h1>
        <p className="text-[17px] text-white/70 mt-4 max-w-[620px] mx-auto leading-relaxed">
          {rules ? `${rules.headline} ` : ""}
          MyRentSaathi keeps the agreement, the monthly rent and the society&apos;s maintenance in one place,
          and reminds tenants on WhatsApp.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link href="/signup" className="px-8 py-3.5 rounded-xl bg-brand-500 text-white font-bold text-[15px] hover:bg-brand-600">
            Start Free Trial
          </Link>
          <Link href="/pricing" className="px-8 py-3.5 rounded-xl border border-white/30 text-white font-bold text-[15px] hover:bg-white/10">
            View Pricing
          </Link>
        </div>
      </section>

      {/* Renting in this city */}
      {notes && (
        <section className="pt-16 pb-4 px-6 max-w-[800px] mx-auto">
          <h2 className="font-serif text-[28px] font-extrabold text-ink mb-4">Renting out a home in {city}</h2>
          <p className="text-[15px] text-ink/75 leading-relaxed">{notes.who}</p>
          <h3 className="font-bold text-ink text-[17px] mt-6 mb-2">Settle this before you sign</h3>
          <p className="text-[15px] text-ink/75 leading-relaxed">{notes.settle}</p>
          {neighborhoods.length > 0 && (
            <p className="text-[13px] text-ink/60 mt-5">Areas: {neighborhoods.join(", ")}.</p>
          )}
        </section>
      )}

      {/* The state's rules */}
      {rules && (
        <section className="py-12 px-6 max-w-[800px] mx-auto">
          <h2 className="font-serif text-[28px] font-extrabold text-ink mb-6">
            Rent agreement rules in {state === city ? city : `${city}, ${state}`}
          </h2>
          <dl className="space-y-6">
            {[
              { name: "Agreement below one year", text: rules.shortTerm },
              ...(fullRules ? [{ name: "Stamp duty", text: `${rules.dutyLine}.` }] : [{ name: "Agreement above one year", text: rules.longTerm }]),
              ...(rules.tell && !fullRules ? [{ name: "Whom to inform", text: rules.tell }] : []),
              ...(fullRules ? [] : [{ name: "Deposit, increase and the law", text: rules.law }]),
            ].map((r) => (
              <div key={r.name}>
                <dt className="font-bold text-ink text-[17px] mb-1.5">{r.name}</dt>
                <dd className="text-[15px] text-ink/75 leading-relaxed">{r.text}</dd>
              </div>
            ))}
          </dl>
          {fullRules && (
            <p className="text-[15px] text-ink/75 leading-relaxed mt-6">
              Longer agreements, whom to inform and the law on deposits:{" "}
              <Link href={`/rent-management-software/${fullRules.slug}`} className="text-brand-500 font-semibold hover:underline">
                all {state} rules, on the {fullRules.city} page
              </Link>
            </p>
          )}
          <p className="text-[13px] text-ink/60 leading-relaxed mt-6">
            Checked on {RULES_CHECKED}. This is general information and not legal advice. Sources:{" "}
            {rules.sources.map((src, i) => (
              <span key={src.url}>
                {i > 0 && ", "}
                <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-brand-500 underline">{src.name}</a>
              </span>
            ))}
            .
          </p>
        </section>
      )}

      {/* What the software does */}
      <section className="py-12 px-6 bg-warm-50">
        <div className="max-w-[752px] mx-auto">
          <h2 className="font-serif text-[28px] font-extrabold text-ink mb-4">What MyRentSaathi does here</h2>
          <ul className="list-disc pl-5 space-y-2 text-[15px] text-ink/75 leading-relaxed">
            <li>
              <Link href="/whatsapp-rent-collection" className="text-brand-500 font-semibold hover:underline">Rent on WhatsApp</Link>
              : a UPI link each month, a reminder when it is late, a receipt when it is paid.
            </li>
            <li>
              <Link href="/rental-agreement-generator" className="text-brand-500 font-semibold hover:underline">Agreement draft</Link>
              : fill in the names, rent and term, and download the PDF.
            </li>
            <li>
              <Link href="/for-societies" className="text-brand-500 font-semibold hover:underline">Society accounts</Link>
              : maintenance bills, expenses, complaints and notices for the committee.
            </li>
            <li>
              <Link href="/nri-property-management" className="text-brand-500 font-semibold hover:underline">Owner abroad</Link>
              : see which flat has paid, from any country.
            </li>
          </ul>
          <p className="mt-5 text-[15px] text-ink/75">
            ₹49 per flat a month for landlords, ₹10 per flat a month for societies.{" "}
            <Link href="/pricing" className="text-brand-500 font-semibold hover:underline">See prices</Link>
          </p>
        </div>
      </section>

      {/* Internal links */}
      <section className="py-10 px-6 max-w-[900px] mx-auto">
        <div className="bg-warm-50 rounded-[16px] p-6 border border-border-default">
          <div className="text-[13px] font-bold text-ink mb-3">Other cities</div>
          <div className="flex flex-wrap gap-3 text-[13px]">
            {/* Dynamic city links from DB */}
            {(otherCities ?? [])
              .filter((c) => c.slug !== slug)
              .slice(0, 10)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/rent-management-software/${c.slug}`}
                  className="text-brand-500 font-semibold hover:underline"
                >
                  {c.city_name}
                </Link>
              ))}
            {/* Static links */}
            {[
              { label: "For Landlords", href: "/for-landlords" },
              { label: "For Societies", href: "/for-societies" },
              { label: "All cities", href: "/rent-management-software" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="text-brand-500 font-semibold hover:underline">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </div>
  );
}
