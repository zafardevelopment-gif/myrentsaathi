import type { Metadata } from "next";
import Link from "next/link";
import HomePageClient from "@/components/website/HomePageClient";
import Footer from "@/components/website/Footer";
import CTA from "@/components/website/CTA";
import { getActiveCities } from "@/lib/cities-data";
import { rentRules, RULES_CHECKED } from "@/lib/rent-rules";
import { SITE_URL } from "@/lib/seo/config";

const PATH = "/rent-management-software";
const TITLE = "Rent Agreement Rules by City: Stamp Duty and Registration";
const DESCRIPTION =
  "Stamp duty and registration rules for rent agreements in 25 Indian cities, side by side, with the official source for each state.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}${PATH}`, type: "website" },
};

export default async function CitiesPage() {
  const cities = await getActiveCities();
  const states = [...new Set(cities.map((c) => c.state))]
    .map((state) => ({ state, rules: rentRules(state), cities: cities.filter((c) => c.state === state) }))
    .sort((a, b) => a.state.localeCompare(b.state));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Cities", item: `${SITE_URL}${PATH}` },
    ],
  };

  return (
    <div className="bg-background text-ink overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <HomePageClient />
      <main className="pt-28 pb-16 px-6 max-w-[1000px] mx-auto">
        <h1 className="font-serif text-[36px] sm:text-[42px] font-extrabold leading-tight">
          Rent agreement rules in {cities.length} cities
        </h1>
        <p className="text-[16px] text-ink/75 leading-relaxed mt-4 max-w-[680px]">
          Many landlords sign for 11 months to avoid registration. That works in most states, but not in all: in
          Maharashtra and Rajasthan even a short agreement must be registered, and in Tamil Nadu it must be recorded
          with the Rent Authority. Open your city for the full rules and for what to settle before you sign.
        </p>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-[14px] border border-border-default bg-white">
            <thead className="bg-warm-50">
              <tr>
                <th scope="col" className="p-3 font-bold">State and cities</th>
                <th scope="col" className="p-3 font-bold">Stamp duty for a home</th>
                <th scope="col" className="p-3 font-bold">Registration needed</th>
              </tr>
            </thead>
            <tbody>
              {states.map((s) => (
                <tr key={s.state} className="border-t border-border-default align-top">
                  <th scope="row" className="p-3 font-normal">
                    {!(s.cities.length === 1 && s.cities[0].city_name === s.state) && (
                      <span className="block font-bold">{s.state}</span>
                    )}
                    {s.cities.map((c, i) => (
                      <span key={c.slug}>
                        {i > 0 && ", "}
                        <Link href={`${PATH}/${c.slug}`} className="text-brand-500 font-semibold hover:underline">{c.city_name}</Link>
                      </span>
                    ))}
                  </th>
                  <td className="p-3 text-ink/75">{s.rules?.dutyLine ?? "Ask at the Sub-Registrar office"}</td>
                  <td className="p-3 text-ink/75">{s.rules?.registerLine ?? "Above one year"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[13px] text-ink/60 mt-4 max-w-[680px]">
          Checked on {RULES_CHECKED}. States change these amounts by notification, so confirm on the state&apos;s
          registration portal before you pay. This is general information and not legal advice.
        </p>
      </main>
      <CTA />
      <Footer />
    </div>
  );
}
