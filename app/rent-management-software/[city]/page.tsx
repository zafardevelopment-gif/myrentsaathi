import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityLandingPage from "@/components/website/CityLandingPage";
import { getCityBySlug, getActiveCities, getAllCitySlugs } from "@/lib/cities-data";
import { rentRules, CITY_NOTES } from "@/lib/rent-rules";

const BASE_URL = "https://www.myrentsaathi.com";

// ── Static params for build-time pre-rendering ────────────────
export async function generateStaticParams() {
  const slugs = await getAllCitySlugs();
  return slugs.map((city) => ({ city }));
}

// ── Dynamic metadata per city ─────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: slug } = await params;
  const city = await getCityBySlug(slug);
  if (!city) return { title: "City Not Found" };

  const rules = rentRules(city.state);
  const title = `Rent Management Software in ${city.city_name}, with ${city.city_name === city.state ? "Local" : city.state} Rent Rules`;
  const description = rules
    ? `${rules.headline} What to settle in ${city.city_name} before you sign.`
    : `Collect rent by UPI and WhatsApp, keep tenant records and run a housing society in ${city.city_name}, ${city.state}.`;

  return {
    title,
    description,
    keywords: [
      `rent management software ${city.city_name}`,
      `landlord software ${city.city_name}`,
      `society management ${city.city_name}`,
      `rent collection app ${city.city_name}`,
      `tenant management ${city.city_name}`,
      `housing society software ${city.state}`,
      `property management ${city.city_name}`,
    ],
    alternates: {
      canonical: `${BASE_URL}/rent-management-software/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${BASE_URL}/rent-management-software/${slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

// ── City-specific neighborhood data ──────────────────────────
const CITY_NEIGHBORHOODS: Record<string, string[]> = {
  delhi:         ["Dwarka", "Rohini", "Pitampura", "Greater Kailash", "Lajpat Nagar", "Vasant Kunj", "Saket", "Janakpuri"],
  mumbai:        ["Andheri", "Bandra", "Powai", "Borivali", "Malad", "Goregaon", "Mulund", "Chembur"],
  bangalore:     ["Whitefield", "Koramangala", "HSR Layout", "Indiranagar", "Electronic City", "JP Nagar", "BTM Layout"],
  hyderabad:     ["Madhapur", "Gachibowli", "Banjara Hills", "Jubilee Hills", "Kondapur", "Kukatpally", "Begumpet"],
  pune:          ["Hinjewadi", "Baner", "Kothrud", "Wakad", "Aundh", "Viman Nagar", "Koregaon Park", "Hadapsar"],
  chennai:       ["Anna Nagar", "Adyar", "Velachery", "Porur", "Sholinganallur", "OMR", "Perambur", "Tambaram"],
  kolkata:       ["Salt Lake", "New Town", "Ballygunge", "Park Street", "Rajarhat", "Behala", "Dum Dum"],
  ahmedabad:     ["Prahlad Nagar", "Satellite", "Bopal", "Thaltej", "Navrangpura", "Vastrapur", "Maninagar"],
  noida:         ["Sector 62", "Sector 50", "Sector 137", "Greater Noida West", "Sector 18", "Sector 76"],
  gurgaon:       ["Sector 56", "DLF Phase 1-5", "Sohna Road", "Golf Course Road", "MG Road", "Palam Vihar"],
  "navi-mumbai": ["Vashi", "Kharghar", "Belapur", "Nerul", "Panvel", "Ulwe", "Airoli"],
  thane:         ["Ghodbunder Road", "Majiwada", "Kolshet", "Manpada", "Dombivli", "Kalyan"],
  chandigarh:    ["Sector 17", "Sector 35", "Mohali", "Panchkula", "IT Park", "Manimajra"],
  jaipur:        ["Malviya Nagar", "Vaishali Nagar", "C-Scheme", "Jagatpura", "Mansarovar", "Tonk Road"],
  lucknow:       ["Gomti Nagar", "Hazratganj", "Aliganj", "Indira Nagar", "Vibhuti Khand", "Alambagh"],
  indore:        ["Vijay Nagar", "Palasia", "Bhawarkuan", "Navlakha", "Scheme 140", "AB Road"],
  bhopal:        ["MP Nagar", "Arera Colony", "Kolar Road", "TT Nagar", "Shymla Hills", "Lalghati"],
  kochi:         ["Kakkanad", "Edapally", "Marine Drive", "Vyttila", "Maradu", "Tripunithura"],
  coimbatore:    ["RS Puram", "Gandhipuram", "Peelamedu", "Saibaba Colony", "Singanallur", "Vadavalli"],
  surat:         ["Adajan", "Vesu", "Pal", "Althan", "Katargam", "Citylight", "Rander"],
  nagpur:        ["Dharampeth", "Wardha Road", "Sitabuldi", "Civil Lines", "Manish Nagar", "Trimurti Nagar"],
  visakhapatnam: ["MVP Colony", "Gajuwaka", "Rushikonda", "Srinagar", "Dwaraka Nagar"],
  bhubaneswar:   ["Saheed Nagar", "Patia", "Nayapalli", "Chandrasekharpur", "Khandagiri"],
  ghaziabad:     ["Indirapuram", "Vaishali", "Raj Nagar", "Kaushambi", "Crossings Republik"],
  faridabad:     ["Sector 14", "Sector 21C", "NIT Faridabad", "Old Faridabad", "Neharpar"],
};

// ── Page Component ────────────────────────────────────────────
export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: slug } = await params;

  // Fetch city from DB (or fallback)
  const city = await getCityBySlug(slug);
  if (!city) notFound();

  // Fetch sibling cities for internal linking (parallel with city fetch above)
  const allCities = await getActiveCities();
  const otherCities = allCities
    .filter((c) => c.slug !== slug)
    // Same state first: the same rent rules apply there.
    .sort((a, b) => Number(b.state === city.state) - Number(a.state === city.state))
    .slice(0, 8)
    .map((c) => ({ city_name: c.city_name, slug: c.slug }));

  const neighborhoods = CITY_NEIGHBORHOODS[slug] ?? [];
  // Cities of one state share its rules. The first city of the state has them in full,
  // the others show what a landlord needs first and lead there, so the pages do not repeat each other.
  const first = allCities.find((c) => c.state === city.state);
  const fullRules = first && first.slug !== slug ? { city: first.city_name, slug: first.slug } : null;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Rent Management Software", item: `${BASE_URL}/rent-management-software` },
      { "@type": "ListItem", position: 3, name: city.city_name, item: `${BASE_URL}/rent-management-software/${slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <CityLandingPage
        city={city.city_name}
        state={city.state}
        slug={slug}
        neighborhoods={neighborhoods}
        fullRules={fullRules}
        otherCities={otherCities}
        rules={rentRules(city.state)}
        notes={CITY_NOTES[slug] ?? null}
      />
    </>
  );
}
