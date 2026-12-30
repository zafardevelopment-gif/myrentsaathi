/**
 * Rent agreement rules of each state, for the city pages and the agreement page.
 *
 * Read on 30 Dec 2026 from the sources listed with each state. Stamp duty is set by the state and
 * changes by notification, so every page shows the date and tells the reader to confirm the amount.
 * Where published figures disagree, the text says so instead of picking one.
 * When you change a line, open its source again and move RULES_CHECKED.
 */

export const RULES_CHECKED = "30 December 2026";

export type RentRules = {
  /** One sentence a landlord must know before anything else. */
  headline: string;
  /** Short agreement, under one year. */
  shortTerm: string;
  /** Agreement for more than one year. */
  longTerm: string;
  /** Whom to tell about the tenant, or null when we have no reliable source. */
  tell: string | null;
  /** Deposit, rent increase and the rent law. */
  law: string;
  /** One line for tables. */
  dutyLine: string;
  registerLine: string;
  sources: { name: string; url: string }[];
};

const RULES: Record<string, RentRules> = {
  Maharashtra: {
    headline:
      "In Maharashtra every leave and licence agreement must be in writing and registered, even one for 11 months.",
    shortTerm:
      "The 11-month shortcut does not work here. Section 55 of the Maharashtra Rent Control Act, 1999 makes registration compulsory for any term and puts the duty on the landlord. If you skip it, the tenant's version of the terms is accepted unless you prove otherwise.",
    longTerm:
      "Stamp duty is the same 0.25% for terms up to 60 months. It is charged on the total licence fee for the term, plus 10% a year on the refundable deposit. The registration fee is ₹1,000 in municipal corporation areas and ₹500 elsewhere.",
    tell: "Report the tenant to the police after registration. Registration itself can be done online at IGR Maharashtra with an Aadhaar thumb check.",
    law: "Use a leave and licence agreement, not a lease: the licensee gets the right to live there but no tenancy. Write the deposit, the notice period and the yearly increase in the agreement.",
    dutyLine: "0.25% of total rent plus notional interest on the deposit",
    registerLine: "Compulsory for every term",
    sources: [
      { name: "IGR Maharashtra", url: "https://www.igrmaharashtra.gov.in" },
      { name: "Section 55, Maharashtra Rent Control Act", url: "https://indiankanoon.org/doc/8402442/" },
    ],
  },
  Delhi: {
    headline: "In Delhi the police verification of a tenant is a separate duty of the landlord, with or without a registered agreement.",
    shortTerm:
      "An agreement for up to one year does not have to be registered. A ₹50 or ₹100 e-stamp is common for 11 months, but published guides do not agree on the duty for this term, so ask at the Sub-Registrar office before you sign.",
    longTerm:
      "Above one year, register the agreement. Stamp duty is 2% of the average annual rent for terms up to five years.",
    tell: "Give the tenant's details to Delhi Police. The landlord carries the liability if this is skipped.",
    law: "The Delhi Rent Control Act, 1958 does not cover homes with a rent above ₹3,500 a month, so for most flats the agreement you sign decides the increase, the notice and the deposit.",
    dutyLine: "2% of average annual rent, up to 5 years",
    registerLine: "Above one year",
    sources: [
      { name: "Delhi Revenue Department", url: "https://revenue.delhi.gov.in" },
      { name: "Delhi Police", url: "https://delhipolice.gov.in" },
    ],
  },
  Karnataka: {
    headline: "In Karnataka the stamp duty on a home let for up to one year is small and capped at ₹500.",
    shortTerm:
      "Duty is 0.5% of the rent for the term plus the deposit, but not more than ₹500 for a home. With usual rents and deposits you reach the cap, so buy a ₹500 e-stamp and not the ₹100 or ₹200 paper that is often sold. An 11-month agreement need not be registered.",
    longTerm: "Above one year, register it on Kaveri 2.0. The ₹500 cap no longer applies.",
    tell: null,
    law: "Large deposits are a local habit. Write the exact amount, what may be cut for painting or repairs, and the day it is paid back. That is where most disputes start.",
    dutyLine: "0.5% of rent plus deposit, at most ₹500 for a home up to one year",
    registerLine: "Above one year, on Kaveri 2.0",
    sources: [
      { name: "Kaveri Online Services", url: "https://kaveri.karnataka.gov.in" },
      { name: "Karnataka Stamp Act, 1957", url: "https://www.indiacode.nic.in/bitstream/123456789/7744/1/34_of_1957%28e%29.pdf" },
    ],
  },
  Telangana: {
    headline: "In Telangana the stamp duty depends on the term: 0.4% of the total rent below one year.",
    shortTerm:
      "For 11 months at ₹20,000 a month, the total rent is ₹2,20,000 and the duty is ₹880. Registration is optional for this term.",
    longTerm:
      "From one to five years a home pays 0.5% of the average annual rent, and the registration fee is 0.2%. Registration is compulsory above one year.",
    tell: "Hyderabad, Cyberabad and Rachakonda police take tenant details from landlords at the local station or online.",
    law: "Write the yearly increase and the notice period in the agreement. If a lease that should have been registered was not, a court will not read it as proof of its terms.",
    dutyLine: "0.4% of total rent below one year; 0.5% of average annual rent for 1 to 5 years",
    registerLine: "Above one year",
    sources: [{ name: "Telangana Registration and Stamps Department", url: "https://registration.telangana.gov.in" }],
  },
  "Andhra Pradesh": {
    headline: "In Andhra Pradesh the stamp duty is 0.4% of the total rent for an agreement below one year.",
    shortTerm:
      "For 11 months at ₹15,000 a month, the total rent is ₹1,65,000 and the duty is ₹660. An 11-month agreement does not have to be registered.",
    longTerm:
      "From one to five years a home pays 0.5% of the average annual rent, plus a registration fee of 0.1%. Above one year registration is compulsory.",
    tell: null,
    law: "The IGRS Andhra Pradesh website has a duty and fee calculator. Use it on the day you buy the stamp and keep the printout with the agreement.",
    dutyLine: "0.4% of total rent below one year; 0.5% of average annual rent for 1 to 5 years",
    registerLine: "Above one year",
    sources: [{ name: "IGRS Andhra Pradesh", url: "https://registration.ap.gov.in/igrs" }],
  },
  "Tamil Nadu": {
    headline: "In Tamil Nadu cities every tenancy must be recorded with the Rent Authority, whatever its length.",
    shortTerm:
      "Sign a written agreement and register it at tenancy.tn.gov.in within 90 days. You get a Tenancy Registration Number. This applies to an 11-month agreement too.",
    longTerm:
      "Stamp duty is 1% for terms under 30 years, charged on the rent and the deposit, even a refundable one. Above one year the agreement must also go to the Sub-Registrar. That is a separate step.",
    tell: "The Rent Authority filing is the main one. Both sides need an ID and a scanned copy of the signed agreement.",
    law: "Under the state's tenancy Act of 2017 a deposit above three months' rent is unlawful unless the agreement says otherwise. If the agreement is silent on increases, the landlord gives three months' written notice.",
    dutyLine: "1% of rent and deposit",
    registerLine: "With the Rent Authority for every term; Sub-Registrar above one year",
    sources: [
      { name: "Tamil Nadu tenancy portal", url: "https://www.tenancy.tn.gov.in" },
      { name: "Tamil Nadu Act 42 of 2017", url: "https://www.indiacode.nic.in/bitstream/123456789/21810/1/2017tn42.pdf" },
    ],
  },
  "West Bengal": {
    headline: "In West Bengal a registered lease keeps the tenancy outside the state's rent control Act.",
    shortTerm:
      "An agreement for up to one year need not be registered, and most homes are let for 11 months on stamp paper. A notary stamp does not replace registration.",
    longTerm:
      "Above one year, register the lease. The duty depends on the term and the rent, and published tables differ, so use the calculator of the Registration Directorate before you sign.",
    tell: null,
    law: "The West Bengal Premises Tenancy Act, 1997 limits eviction and rent increases. It does not apply to homes above the rent limit written in the Act, or to tenancies under a registered lease.",
    dutyLine: "Depends on term and rent; use the state calculator",
    registerLine: "Above one year",
    sources: [
      { name: "West Bengal Registration Directorate", url: "https://wbregistration.gov.in" },
      { name: "West Bengal Premises Tenancy Act, 1997", url: "https://www.indiacode.nic.in/bitstream/123456789/14542/1/1997-37.pdf" },
    ],
  },
  Gujarat: {
    headline: "In Gujarat a home let for less than one year pays a fixed stamp duty since April 2025, not a percentage.",
    shortTerm:
      "The basic duty is ₹500 for a home and ₹1,000 for a shop or office. With the state's 40% additional duty that comes to ₹700 and ₹1,400. No registration is needed for 11 months.",
    longTerm:
      "From one to five years the basic duty is 1% of the average annual rent, with a minimum of ₹1,000 for a home. Above one year the lease must be registered.",
    tell: "Register the tenant at the local police station when they move in. Police notifications are issued for fixed periods, so ask for the current one.",
    law: "The Gujarat rent control Act of 1947 is still in force. The Assembly passed a new Rent Bill in September 2026, but we found no notification that it has become law.",
    dutyLine: "Fixed ₹500 basic (₹700 with additional duty) for a home below one year",
    registerLine: "Above one year",
    sources: [
      { name: "Garvi, Gujarat registration portal", url: "https://garvi.gujarat.gov.in" },
      { name: "Gujarat Rent Bill, 2026", url: "https://prsindia.org/files/bills_acts/bills_states/gujarat/2026/Bill22of2026GJ.pdf" },
    ],
  },
  "Uttar Pradesh": {
    headline: "In Uttar Pradesh the stamp duty on rent agreements is capped, and the cap starts at ₹1,000.",
    shortTerm:
      "For a term up to one year the cap is ₹1,000 when the annual rent is up to ₹2 lakh, ₹3,000 from ₹2 to 6 lakh, and ₹4,500 from ₹6 to 10 lakh. These amounts were notified in October 2026. The agreement must be in writing.",
    longTerm:
      "From one to five years the caps are ₹2,000, ₹6,000 and ₹10,000. Above one year the lease must be registered.",
    tell: "Landlord and tenant together inform the district Rent Authority within two months at upawas.up.gov.in. A home let for less than 12 months is exempt. There is no fee.",
    law: "The UP tenancy Act of 2021 limits the deposit for a home to two months' rent, and to six months' for a shop or office. The increase is the one written in the agreement.",
    dutyLine: "Capped: from ₹1,000 up to one year, from ₹2,000 for 1 to 5 years",
    registerLine: "Above one year",
    sources: [
      { name: "IGRS Uttar Pradesh", url: "https://igrsup.gov.in" },
      { name: "UP Act 16 of 2021", url: "https://www.indiacode.nic.in/bitstream/123456789/21157/1/english_16_of_2021.pdf" },
    ],
  },
  Haryana: {
    headline: "In Haryana the stamp duty is 1.5% of the average annual rent for terms up to five years.",
    shortTerm:
      "An 11-month agreement need not be registered. Audit reports quote the 1.5% rate once for terms up to five years and once for one to five years, so confirm the amount for a shorter term at the Sub-Registrar office.",
    longTerm:
      "At ₹40,000 a month the duty for a two-year lease is ₹7,200. An advance or premium is charged in addition. Above one year registration is compulsory; from five to ten years the rate is 3%.",
    tell: "Tenant verification can be requested from Haryana Police online or at the police station.",
    law: "The Haryana Urban (Control of Rent and Eviction) Act, 1973 covers towns in the state. Write who pays the society maintenance, because in high-rise flats it can be a large part of the monthly cost.",
    dutyLine: "1.5% of average annual rent, up to 5 years",
    registerLine: "Above one year",
    sources: [
      { name: "Haryana land and registration portal", url: "https://jamabandi.nic.in" },
      { name: "Haryana Act 11 of 1973", url: "https://prsindia.org/files/bills_acts/acts_states/haryana/1973/1973HR11.pdf" },
    ],
  },
  Chandigarh: {
    headline: "Chandigarh's rent law was changed and put on hold in 2026, so check the position before you sign.",
    shortTerm:
      "In May 2026 the Centre replaced the old rent Act of 1949 with the Assam Tenancy Act, 2021. On 29 May the High Court put that on hold and told the city to go on with the 1949 Act. We found no later order that lifts the hold.",
    longTerm:
      "A lease above one year must be registered. We found no official table of the duty for the Union Territory, so ask at the Sub-Registrar office.",
    tell: "Police verification of tenants is required under District Magistrate orders. Apply to Chandigarh Police or at the police station. The city also notified Tenancy Rules in September 2026, with online reporting within two months of signing.",
    law: "Mohali and Panchkula follow other laws. In Mohali agreements under the Punjab Rent Act must be registered for any term; Panchkula follows Haryana.",
    dutyLine: "Ask at the Sub-Registrar office",
    registerLine: "Above one year",
    sources: [
      { name: "Chandigarh Administration", url: "https://chandigarh.gov.in" },
      { name: "The Tribune on the 2026 rules", url: "https://www.tribuneindia.com/news/chandigarh/you-rent-in-chandigarh-everything-just-changed/" },
    ],
  },
  Rajasthan: {
    headline: "In Rajasthan a rent agreement has to be registered even when it is for less than one year.",
    shortTerm:
      "The state changed this in 2025. The stamp duty for these short agreements was reported as a fixed ₹200, and the registration can be started online on e-Panjiyan.",
    longTerm:
      "For a longer lease the duty is worked out on the market value of the property and rises with the term. Use the calculator on e-Panjiyan and do not trust a flat percentage from an old article.",
    tell: null,
    law: "Under the Rajasthan Rent Control Act, 2001 the rent of a new tenancy goes up by 5% a year, compounding, unless the agreement says something else.",
    dutyLine: "₹200 reported for terms below one year",
    registerLine: "For every term",
    sources: [
      { name: "e-Panjiyan, Rajasthan", url: "https://epanjiyan.rajasthan.gov.in" },
      { name: "Rajasthan Rent Control Act, 2001", url: "https://www.indiacode.nic.in/bitstream/123456789/18822/1/rajasthan_rent_control_act_2001_with_amendments.pdf" },
    ],
  },
  "Madhya Pradesh": {
    headline: "In Madhya Pradesh a rent agreement below one year pays a fixed stamp duty of ₹500.",
    shortTerm:
      "The amount is the same for a small room and a large flat. A ₹100 stamp paper is not enough. An 11-month agreement does not have to be registered.",
    longTerm:
      "Above one year, register the lease through SAMPADA, the state's registration portal, which also works out the duty.",
    tell: null,
    law: "The Madhya Pradesh Accommodation Control Act, 1961 covers rent and eviction. Write the reasons for which either side may end the tenancy, and the notice for each.",
    dutyLine: "Fixed ₹500 below one year",
    registerLine: "Above one year",
    sources: [
      { name: "SAMPADA, Madhya Pradesh", url: "https://sampada.mpigr.gov.in" },
      { name: "M.P. Accommodation Control Act, 1961", url: "https://indiankanoon.org/doc/50284817/" },
    ],
  },
  Kerala: {
    headline: "In Kerala the stamp duty for an 11-month agreement went up from ₹200 to ₹500 in April 2024.",
    shortTerm:
      "Buy a ₹500 stamp and not the ₹200 one that older formats mention. The newspaper Malayala Manorama also reported that these agreements must now be registered. Other guides say it is optional, so ask the Sub-Registrar.",
    longTerm: "Above one year the lease must be registered, and the duty depends on the term, the rent and the deposit.",
    tell: null,
    law: "The Kerala Buildings (Lease and Rent Control) Act, 1965 protects a tenant even after the 11 months end. A new agreement is safer than a silent extension.",
    dutyLine: "₹500 for 11 months",
    registerLine: "Above one year; ask about shorter terms",
    sources: [
      { name: "Kerala Registration Department", url: "https://keralaregistration.gov.in" },
      { name: "Onmanorama, 9 April 2024", url: "https://www.onmanorama.com/news/kerala/2024/04/09/stamp-duty-rent-lease-agreement-increased-steeply-kerala.html" },
    ],
  },
  Odisha: {
    headline: "Odisha is rewriting its rent law: the draft of 2026 makes written agreements compulsory.",
    shortTerm:
      "An 11-month agreement does not have to be registered. A ₹200 stamp is common for it. Published figures differ, so check the fee page of IGR Odisha.",
    longTerm:
      "Above one year the lease must be registered. Some guides give the duty as 1% of the annual rent, others read 2% duty and 2% fee from the department's table. Ask before you pay.",
    tell: null,
    law: "The Orissa House Rent Control Act, 1967 is the law the draft Odisha Urban Area Rent Control Act, 2026 would replace. Put the agreement in writing now and you will not have to redo it.",
    dutyLine: "₹200 is common for 11 months; published figures differ",
    registerLine: "Above one year",
    sources: [
      { name: "IGR Odisha", url: "https://www.igrodisha.gov.in" },
      { name: "Draft Act, Government of Odisha", url: "https://inpr.odisha.gov.in/sites/default/files/2026-06/News-HUD_22062026EEEE.pdf" },
    ],
  },
};

export function rentRules(state: string): RentRules | null {
  return RULES[state] ?? null;
}

/** What renting is like in one city: who rents where, and what to settle first. */
export const CITY_NOTES: Record<string, { who: string; settle: string }> = {
  delhi: {
    who: "Builder floors in Lajpat Nagar, Greater Kailash and Saket are usually let one floor at a time, while Dwarka and Rohini have many group housing societies with their own office and gate.",
    settle: "On a builder floor, agree on who pays for the common water pump, the lift and the stair light. In a Dwarka society, ask for the move-in form and the monthly maintenance before you fix the rent.",
  },
  mumbai: {
    who: "In Andheri, Powai, Malad and Goregaon most flats are in co-operative housing societies, and the society usually wants a copy of the registered agreement before the tenant moves in.",
    settle: "Keep time for the society's no-objection letter, and check the parking and pet rules. A new registration is needed at every renewal, so note the end date on the day you sign.",
  },
  bangalore: {
    who: "Whitefield, Electronic City and HSR Layout fill up with technology staff who change homes when they change offices. Indiranagar and Koramangala have many independent floors.",
    settle: "Water by tanker, power backup and maintenance can add thousands to the rent. Put each one in the agreement as included or extra, with the painting charge at exit.",
  },
  hyderabad: {
    who: "Madhapur, Gachibowli and Kondapur are near the technology offices and are mostly gated communities. Begumpet and Kukatpally have older apartment blocks.",
    settle: "In gated communities the association bills maintenance by area. Decide if the owner or the tenant pays it, and who pays the one-time club or move-in charge.",
  },
  pune: {
    who: "Hinjewadi, Wakad and Baner house people working in the technology parks, Viman Nagar and Kothrud also many students who share a flat.",
    settle: "With shared flats, name every occupant in the leave and licence agreement and decide what happens to the deposit when one of them leaves before the others.",
  },
  chennai: {
    who: "OMR, Sholinganallur and Velachery serve the technology corridor. Anna Nagar and Adyar have more independent houses with the owner on another floor.",
    settle: "Ask how the building got its water last summer and who paid for the tankers. If the owner lives in the same house, get separate electricity meters or a written way to split the bill.",
  },
  kolkata: {
    who: "New Town, Rajarhat and Salt Lake Sector V draw office staff to new complexes, while Ballygunge and Behala have older houses let floor by floor.",
    settle: "In an older house, find out if an earlier tenant still has rights under the rent control Act. In a new complex, ask for the association's maintenance rate per square foot.",
  },
  ahmedabad: {
    who: "Bopal, Satellite and Prahlad Nagar are mostly apartment societies with a managing committee. Navrangpura is close to the colleges and has many paying guests.",
    settle: "Several societies have their own rules for paying guests and shared flats. Read them before you let to a group, and keep the police registration slip with the agreement.",
  },
  noida: {
    who: "Sectors 50, 62, 76 and 137 and Greater Noida West are high-rise societies run by a builder or an apartment owners' association, with maintenance paid through a prepaid meter in many of them.",
    settle: "Check that the prepaid electricity and maintenance account has no dues before handing over the keys, and write who recharges it.",
  },
  gurgaon: {
    who: "Golf Course Road and Sohna Road are condominiums with a resident association. In the DLF phases and Palam Vihar you find builder floors in plotted colonies.",
    settle: "In condominiums the maintenance is a real part of the cost. Quote rent and maintenance as two amounts so that the yearly increase applies only to the rent.",
  },
  "navi-mumbai": {
    who: "Vashi, Nerul and Belapur are planned CIDCO nodes with co-operative societies, and Kharghar, Ulwe and Panvel have newer towers at lower rents.",
    settle: "On CIDCO leasehold plots, ask the society which papers it needs for a licensee. In a new tower, confirm that the society is formed or that the builder still runs the maintenance.",
  },
  thane: {
    who: "Ghodbunder Road, Majiwada and Kolshet have large townships, and Dombivli and Kalyan older buildings near the railway stations.",
    settle: "In a township there can be two maintenance bills, one for the building and one for the township. Say in the agreement who pays which.",
  },
  chandigarh: {
    who: "Sector houses in the city are often let by floor with the owner in the same house. Flats are more common in Mohali, Panchkula and Zirakpur.",
    settle: "The three cities have three rent laws, so write the full address and the state in the agreement. For a floor in a house, agree on the terrace, the parking and the gate time.",
  },
  jaipur: {
    who: "Malviya Nagar, Mansarovar and Vaishali Nagar have independent houses with rented floors, and Jagatpura has new apartment towers near the colleges.",
    settle: "Decide who pays for registration, because it is needed even for a few months here. For students, take a parent's number and signature as well.",
  },
  lucknow: {
    who: "Gomti Nagar and Vibhuti Khand are popular with office staff, Aliganj and Indira Nagar with families and students. Many homes are floors in the owner's own house.",
    settle: "Fix the deposit within the two months the law allows. If both live in one house, write the rules for the main gate, water motor and electricity meter.",
  },
  indore: {
    who: "Vijay Nagar and Scheme 140 are near the offices and malls, and Bhawarkuan is full of students from the coaching classes who rent rooms by the month.",
    settle: "For student rooms, collect the rent per bed and note the date each student came. A single agreement for a whole floor makes it hard to see who has paid.",
  },
  bhopal: {
    who: "Arera Colony and MP Nagar are central and costlier. Kolar Road has many newer colonies with covered campuses and a common maintenance fee.",
    settle: "Government staff may be transferred in the middle of a term, so add a transfer clause with one month's notice. In a covered campus, ask for the colony's maintenance receipt.",
  },
  kochi: {
    who: "Kakkanad and Edapally are close to Infopark and Smart City, Marine Drive and Vyttila to the business centre. Many owners live in the Gulf and let through a relative.",
    settle: "If the owner is abroad, name the person in Kochi who can sign, repair and hold the keys. Keep the rent going to the owner's own NRO account.",
  },
  coimbatore: {
    who: "Peelamedu and Singanallur are near the colleges and technology parks, RS Puram and Saibaba Colony are older family areas.",
    settle: "Record the tenancy on the state portal within 90 days, even for a relative's friend. Note the condition of the borewell, motor and fittings with photos.",
  },
  surat: {
    who: "Vesu, Pal and Althan are new high-rise areas, Adajan and Rander established family localities, and Katargam is close to the diamond and textile units.",
    settle: "Many tenants are workers who move with the season, so keep an ID and home address for every person in the flat, and not only for the one who signs.",
  },
  nagpur: {
    who: "Dharampeth and Civil Lines are the older central areas. Wardha Road and Manish Nagar have grown with MIHAN and the metro.",
    settle: "Owners here often still use a plain 11-month paper. In Maharashtra that is not enough: register the leave and licence agreement online.",
  },
  visakhapatnam: {
    who: "MVP Colony and Dwaraka Nagar are central, Gajuwaka is close to the steel plant and port, and Rushikonda has the technology park and the beach.",
    settle: "For company leases, ask if the employer or the employee signs and who pays the deposit back. Near the sea, agree on who repairs rusted grills and air conditioners.",
  },
  bhubaneswar: {
    who: "Patia and Chandrasekharpur are near Infocity and the universities, Saheed Nagar and Nayapalli near the offices.",
    settle: "Student and bachelor groups change often. Name one main tenant, list the others, and agree on a fixed day when the list is updated.",
  },
  ghaziabad: {
    who: "Indirapuram, Vaishali and Crossings Republik are apartment societies used by people who work in Delhi and Noida. Raj Nagar has more independent houses.",
    settle: "Ask the residents' association for its move-in charge and a dues letter. Many flats are owned by people living elsewhere, so agree on who meets the plumber.",
  },
  faridabad: {
    who: "Neharpar, now called Greater Faridabad, has the new high-rise societies. NIT and Old Faridabad have houses let by floor, many to people from the nearby factories.",
    settle: "In Neharpar, check if the society has its electricity connection or runs on the builder's supply, because the unit rate differs. Write the rate in the agreement.",
  },
};
