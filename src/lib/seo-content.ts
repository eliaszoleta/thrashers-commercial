// Content for the individual service pages (/services/:slug) and service-area pages
// (/service-areas/:slug). Each page targets a specific search ("new construction cleaning
// clarksville tn", "carpet cleaning dickson tn", ...), so keep titles, descriptions and copy
// unique per page.
//
// Only facts from the owners' application are stated as facts: the business name, the owners
// (two sisters, Lisa Thrasher and Michelle Roden), that they clean newly built homes, the phone,
// email, services and towns. No prices, years in business, insurance or certifications -- add
// those only once the owners confirm them.

import { BUSINESS_INFO } from "./business-data";

export interface Faq {
  question: string;
  answer: string;
}

export interface ServicePage {
  slug: string;
  /** Short name used in navigation, links and schema. */
  name: string;
  /** Matching option value in the quote form's service dropdown. */
  formValue: string;
  /** id of the CORE_SPECIALTIES card that links to this page. */
  specialtyId?: string;
  metaTitle: string;
  metaDescription: string;
  /** One-line, location-neutral summary used on cards (city pages, etc.). */
  summary: string;
  h1: string;
  intro: string[];
  idealFor: string[];
  included: { area: string; tasks: string[] }[];
  whyUs: { title: string; text: string }[];
  faqs: Faq[];
  /** Photo shown on the page (and used as its social sharing image). Optional until a real photo exists. */
  image?: string;
  imageAlt?: string;
}

export interface AreaPage {
  slug: string;
  city: string;
  state: string;
  stateName: string;
  /** Matching option value in the quote form's city dropdown. */
  formValue: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  localNotes: { title: string; text: string }[];
  /** Nearby communities / parts of town shown as chips. */
  neighborhoods: string[];
  nearby: string[];
  faqs: Faq[];
}

const AREAS_LINE = "Erin, Clarksville, Dickson, Dover, Waverly, McEwen and Cumberland City";
const PHONE = BUSINESS_INFO.phone;

const QUOTE_FAQ: Faq = {
  question: "How do I get a quote?",
  answer: `Fill out the free quote form or call ${PHONE}. Tell us what you need cleaned and we'll get back to you with a price.`,
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "new-construction-cleaning",
    name: "New Construction Cleaning",
    formValue: "New Construction Cleaning",
    specialtyId: "new-construction-cleaning",
    metaTitle: "New Construction Cleaning in Clarksville & Dickson, TN | Thrasher's",
    metaDescription:
      "Post-construction cleaning for newly built homes in Clarksville, Dickson, Erin and nearby Tennessee towns. Builders and homeowners: call (931) 305-3494.",
    summary: "Builder's dust, stickers and debris cleaned up so a new home is move-in ready.",
    h1: "New Construction Cleaning in Middle Tennessee",
    intro: [
      'Cleaning newly built homes is what Thrasher\'s Commercial Cleaning is known for. Sisters Lisa Thrasher and Michelle Roden take a house from "the crew just left" to "ready for the keys": drywall dust off every surface, stickers and residue off windows and fixtures, and floors cleaned from wall to wall.',
      `We work with builders, contractors and new homeowners across ${AREAS_LINE}, Tennessee. Tell us where the house is and when it needs to be ready, and we'll fit it into the schedule.`,
    ],
    idealFor: [
      "Home builders and general contractors",
      "Homeowners moving into a newly built house",
      "Remodels and additions once the work is done",
      "Realtors getting a new listing ready to show",
    ],
    included: [
      {
        area: "Dust & debris",
        tasks: [
          "Construction dust wiped from every surface",
          "Leftover debris and packaging cleared out",
          "Light fixtures and ceiling fans dusted",
          "Vents and returns wiped",
        ],
      },
      {
        area: "Kitchen & baths",
        tasks: [
          "Cabinets wiped inside and out",
          "Counters, sinks and fixtures cleaned",
          "Appliances wiped down",
          "Tubs, showers and toilets cleaned",
        ],
      },
      {
        area: "Windows & trim",
        tasks: [
          "Stickers and labels removed",
          "Window sills and tracks cleaned",
          "Baseboards, doors and trim wiped",
          "Light switches and outlets wiped",
        ],
      },
      {
        area: "Floors",
        tasks: [
          "Hard floors swept and mopped",
          "Carpets vacuumed",
          "Closets and corners cleaned out",
          "Final walk-through before handover",
        ],
      },
    ],
    whyUs: [
      {
        title: "It's what we do",
        text: "Newly built homes are our specialty, so we know where construction dust hides.",
      },
      {
        title: "Owner-run",
        text: "Two sisters, Lisa and Michelle, running the business and doing the work.",
      },
      {
        title: "Works around your schedule",
        text: "Tell us your closing or move-in date and we'll plan the clean around it.",
      },
    ],
    faqs: [
      {
        question: "What is new construction cleaning?",
        answer:
          "It's the clean a newly built home needs before anyone moves in: construction dust removed from every surface, stickers and residue taken off windows and fixtures, cabinets and appliances wiped, and floors cleaned.",
      },
      {
        question: "Do you work with builders and contractors?",
        answer:
          "Yes. We clean newly built homes for builders and contractors as well as for homeowners. Call us to talk about one house or several.",
      },
      {
        question: "How much does new construction cleaning cost?",
        answer:
          "It depends on the size of the home and how much dust and debris is left. Send us the details through the quote form and we'll give you a price.",
      },
      QUOTE_FAQ,
    ],
    image: "/images/new-construction-job-site-clarksville-tn.jpg",
    imageAlt: "Newly built home interior with construction materials and dust before final cleaning near Clarksville, TN",
  },
  {
    slug: "commercial-cleaning",
    name: "Commercial Cleaning",
    formValue: "Commercial Cleaning",
    specialtyId: "commercial-cleaning",
    metaTitle: "Commercial Cleaning in Clarksville & Dickson, TN | Thrasher's",
    metaDescription:
      "Office and commercial cleaning in Clarksville, Dickson, Erin, Dover and Waverly, TN. Scheduled around your business hours. Call (931) 305-3494.",
    summary: "Offices and workspaces cleaned on a schedule that fits your hours.",
    h1: "Commercial Cleaning in Clarksville, Dickson & Nearby",
    intro: [
      "A clean workplace makes a better first impression on customers and a better day for your staff. Thrasher's Commercial Cleaning cleans offices, shops and other commercial spaces across Middle Tennessee.",
      `Pick a weekly, bi-weekly or monthly schedule, or book a one-time deep clean. We can come before you open or after you close, so the work never gets in your way. We serve ${AREAS_LINE}.`,
    ],
    idealFor: [
      "Offices and professional suites",
      "Retail shops and showrooms",
      "Churches, clubs and community spaces",
      "Newly finished commercial build-outs",
    ],
    included: [
      {
        area: "Work areas",
        tasks: [
          "Desks and surfaces dusted and wiped",
          "Trash and recycling emptied",
          "Glass doors and partitions cleaned",
          "Light switches and door handles wiped",
        ],
      },
      {
        area: "Restrooms",
        tasks: [
          "Toilets and sinks cleaned",
          "Mirrors and fixtures shined",
          "Floors mopped",
          "Supplies restocked (yours, on request)",
        ],
      },
      {
        area: "Break rooms",
        tasks: [
          "Counters and tables wiped",
          "Sink cleaned",
          "Microwave and appliance fronts wiped",
          "Floors cleaned",
        ],
      },
      {
        area: "Floors & entry",
        tasks: [
          "Carpets vacuumed",
          "Hard floors swept and mopped",
          "Entry glass cleaned",
          "Lobby and waiting area tidied",
        ],
      },
    ],
    whyUs: [
      {
        title: "Fits your hours",
        text: "Before opening, after closing or on weekends: whatever keeps your business running.",
      },
      {
        title: "The owners on the job",
        text: "Lisa and Michelle run the business themselves, so you always know who's cleaning.",
      },
      {
        title: "One call for more",
        text: "Carpet, tile and grout and air duct cleaning are available from the same team.",
      },
    ],
    faqs: [
      {
        question: "Can you clean after business hours?",
        answer:
          "Yes. We schedule commercial cleaning around your hours, including early mornings, evenings and weekends.",
      },
      {
        question: "How often should an office be cleaned?",
        answer:
          "Most offices choose weekly or bi-weekly cleaning; busy spaces with a lot of foot traffic may need more. We'll suggest a schedule when we quote.",
      },
      {
        question: "How much does commercial cleaning cost?",
        answer:
          "It depends on the size of the space, what needs cleaning and how often. Tell us about your business through the quote form and we'll send a price.",
      },
      QUOTE_FAQ,
    ],
    image: "/images/commercial-cleaning-clarksville-tn.jpg",
    imageAlt: "Clean office meeting area with fresh floors in Clarksville, TN",
  },
  {
    slug: "house-cleaning",
    name: "House Cleaning",
    formValue: "House Cleaning",
    specialtyId: "house-cleaning",
    metaTitle: "House Cleaning in Clarksville, Dickson & Erin, TN | Thrasher's",
    metaDescription:
      "Weekly, bi-weekly, monthly or one-time house cleaning in Clarksville, Dickson, Erin and nearby Tennessee towns. Call (931) 305-3494 for a free quote.",
    summary: "Regular or one-time house cleaning that keeps every room fresh.",
    h1: "House Cleaning in Clarksville, Dickson & Erin",
    intro: [
      "Come home to a clean house without giving up your weekend. Thrasher's Commercial Cleaning cleans homes across Middle Tennessee, room by room, kitchen to bathrooms.",
      `Choose weekly, bi-weekly or monthly cleaning, or book a one-time clean to catch up before guests arrive. We serve ${AREAS_LINE}.`,
    ],
    idealFor: [
      "Busy families and working parents",
      "Homeowners who want their weekends back",
      "Getting ready for guests or the holidays",
      "Move-in and move-out cleans",
    ],
    included: [
      {
        area: "Kitchen",
        tasks: [
          "Counters and sink cleaned",
          "Stovetop and appliance fronts wiped",
          "Cabinet fronts wiped",
          "Floors swept and mopped",
        ],
      },
      {
        area: "Bathrooms",
        tasks: [
          "Toilets, tubs and showers scrubbed",
          "Sinks, mirrors and fixtures shined",
          "Floors washed",
          "Trash emptied",
        ],
      },
      {
        area: "Bedrooms & living areas",
        tasks: [
          "Surfaces and decor dusted",
          "Beds made (linen change on request)",
          "Carpets and rugs vacuumed",
          "Hard floors mopped",
        ],
      },
      {
        area: "Throughout",
        tasks: [
          "Light switches and door handles wiped",
          "Baseboards dusted",
          "Mirrors and glass cleaned",
          "Trash taken out",
        ],
      },
    ],
    whyUs: [
      {
        title: "Room by room",
        text: "We work through the house in order so nothing gets skipped.",
      },
      {
        title: "Two sisters, one standard",
        text: "Lisa and Michelle run the business and hold every clean to the same standard.",
      },
      {
        title: "Your schedule",
        text: "Weekly, bi-weekly, monthly or one-time, whatever suits your home.",
      },
    ],
    faqs: [
      {
        question: "How often should I have my house cleaned?",
        answer:
          "Most families choose weekly or bi-weekly cleaning to stay on top of everyday mess. Monthly works for smaller or quieter homes, and we also do one-time cleans.",
      },
      {
        question: "Do I need to be home while you clean?",
        answer:
          "No. Plenty of clients let us in and head to work. We'll agree on what works for you when we book.",
      },
      {
        question: "How much does house cleaning cost?",
        answer:
          "It depends on the size of your home, its condition and how often you'd like us to come. Request a free quote and we'll send you a price.",
      },
      QUOTE_FAQ,
    ],
    image: "/images/house-cleaning-dickson-tn.jpg",
    imageAlt: "Open kitchen and living room after a house cleaning in Dickson, TN",
  },
  {
    slug: "apartment-cleaning",
    name: "Apartment Cleaning",
    formValue: "Apartment Cleaning",
    specialtyId: "apartment-cleaning",
    metaTitle: "Apartment Cleaning in Clarksville, TN | Move-In & Move-Out | Thrasher's",
    metaDescription:
      "Apartment cleaning in Clarksville, Dickson and nearby, including move-in and move-out cleans for renters and landlords. Call (931) 305-3494.",
    summary: "Detailed apartment cleans, including move-in and move-out.",
    h1: "Apartment Cleaning in Clarksville & Nearby",
    intro: [
      "Whether you're settling in, moving out or just want your place to feel fresh again, Thrasher's Commercial Cleaning cleans apartments of every size, from studios to multi-bedroom units.",
      "Landlords and property managers can book us between tenants to get a unit ready to show. Renters can book a move-out clean before the final walk-through.",
    ],
    idealFor: [
      "Renters moving in or out",
      "Landlords turning over a unit",
      "Property managers with several units",
      "Regular cleaning for busy renters",
    ],
    included: [
      {
        area: "Kitchen",
        tasks: [
          "Counters, sink and backsplash cleaned",
          "Appliance fronts wiped (inside on request)",
          "Cabinets wiped",
          "Floors swept and mopped",
        ],
      },
      {
        area: "Bathroom",
        tasks: [
          "Toilet, tub and shower scrubbed",
          "Sink, mirror and fixtures shined",
          "Floor washed",
          "Trash emptied",
        ],
      },
      {
        area: "Living & bedrooms",
        tasks: [
          "Surfaces dusted",
          "Closets and shelves wiped (empty units)",
          "Carpets vacuumed",
          "Hard floors mopped",
        ],
      },
      {
        area: "Move-out extras",
        tasks: [
          "Inside cabinets and drawers",
          "Baseboards and door frames wiped",
          "Window sills cleaned",
          "Light switches and outlets wiped",
        ],
      },
    ],
    whyUs: [
      {
        title: "Ready for the walk-through",
        text: "Move-out cleans focus on what landlords check: kitchens, bathrooms, floors and inside cabinets.",
      },
      {
        title: "Landlords welcome",
        text: "Book a clean between tenants so the unit is ready to show sooner.",
      },
      {
        title: "Flexible timing",
        text: "We plan around move dates and leasing office rules.",
      },
    ],
    faqs: [
      {
        question: "Do you do move-out cleaning?",
        answer:
          "Yes. A move-out clean covers the whole empty unit, including inside cabinets and drawers, so it's ready for the final walk-through.",
      },
      {
        question: "Do you clean for landlords and property managers?",
        answer: "Yes. We clean units between tenants. Call us to set up one unit or several.",
      },
      {
        question: "How much does apartment cleaning cost?",
        answer:
          "It depends on the size of the apartment and the kind of clean. Request a free quote and we'll send you a price.",
      },
      QUOTE_FAQ,
    ],
    image: "/images/apartment-cleaning-clarksville-tn.jpg",
    imageAlt: "Tidy apartment living area after cleaning in Clarksville, TN",
  },
  {
    slug: "carpet-cleaning",
    name: "Carpet Cleaning",
    formValue: "Carpet Cleaning",
    specialtyId: "carpet-cleaning",
    metaTitle: "Carpet Cleaning in Erin, Dickson & Clarksville, TN | Thrasher's",
    metaDescription:
      "Carpet and rug cleaning for homes and businesses in Erin, Dickson, Clarksville and nearby Tennessee towns. Call (931) 305-3494 for a free quote.",
    summary: "Carpets and rugs cleaned to lift ground-in dirt and spots.",
    h1: "Carpet Cleaning in Erin, Dickson & Clarksville",
    intro: [
      "Vacuuming only gets the top layer. Thrasher's Commercial Cleaning deep cleans carpets and rugs to lift the dirt that's ground in, freshen up traffic lanes and work on spots and stains.",
      `We clean carpet in homes, apartments and businesses across ${AREAS_LINE}. Pair it with a house, move-out or commercial clean and the whole place is done in one visit.`,
    ],
    idealFor: [
      "Homes with kids and pets",
      "Move-in and move-out cleans",
      "Office carpet with heavy foot traffic",
      "Getting a house ready to sell or rent",
    ],
    included: [
      {
        area: "Before cleaning",
        tasks: [
          "Walk-through to point out problem spots",
          "Light furniture moved where possible",
          "Thorough vacuum",
          "Spots and stains pre-treated",
        ],
      },
      {
        area: "Cleaning",
        tasks: [
          "Carpet deep cleaned room by room",
          "Traffic lanes given extra attention",
          "Area rugs cleaned on request",
          "Stairs and hallways on request",
        ],
      },
    ],
    whyUs: [
      {
        title: "Part of a full clean",
        text: "Add carpet cleaning to a house, apartment or commercial clean and get it all done at once.",
      },
      {
        title: "Homes and businesses",
        text: "From a single bedroom to an office floor.",
      },
      {
        title: "Straight answers",
        text: "We'll tell you up front if a stain is unlikely to come out.",
      },
    ],
    faqs: [
      {
        question: "How often should carpet be cleaned?",
        answer:
          "Most homes benefit from a deep carpet clean every 12 to 18 months, and more often with pets, kids or heavy foot traffic.",
      },
      {
        question: "Can you get every stain out?",
        answer:
          "Many spots and stains come out, but some (like old dye or bleach marks) are permanent. We'll let you know what to expect before we start.",
      },
      {
        question: "How much does carpet cleaning cost?",
        answer:
          "It depends on how many rooms or how many square feet need cleaning and the condition of the carpet. Request a free quote for a price.",
      },
      QUOTE_FAQ,
    ],
    image: "/images/carpet-cleaning-erin-tn.jpg",
    imageAlt: "Vacuum head cleaning a carpet in Erin, TN",
  },
  {
    slug: "tile-and-grout-cleaning",
    name: "Tile & Grout Cleaning",
    formValue: "Tile & Grout Cleaning",
    specialtyId: "tile-and-grout-cleaning",
    metaTitle: "Tile & Grout Cleaning in Clarksville & Dickson, TN | Thrasher's",
    metaDescription:
      "Tile and grout cleaning for kitchens, bathrooms, showers and floors in Clarksville, Dickson, Erin and nearby. Call (931) 305-3494 for a free quote.",
    summary: "Grimy grout lines and dull tile scrubbed back to clean.",
    h1: "Tile & Grout Cleaning in Clarksville & Dickson",
    intro: [
      "Grout is porous, so it soaks up dirt, grease and soap scum that a mop just spreads around. Thrasher's Commercial Cleaning scrubs tile floors, showers and backsplashes and the grout lines between them.",
      `We clean tile in kitchens, bathrooms, entryways and commercial spaces across ${AREAS_LINE}.`,
    ],
    idealFor: [
      "Kitchen and bathroom floors",
      "Tile showers and tub surrounds",
      "Backsplashes",
      "Entryways and commercial tile",
    ],
    included: [
      {
        area: "Tile & grout",
        tasks: [
          "Grout lines scrubbed",
          "Tile surfaces cleaned",
          "Soap scum and buildup removed in showers",
          "Edges and corners detailed",
        ],
      },
      {
        area: "Finish",
        tasks: [
          "Residue rinsed and wiped away",
          "Floors dried",
          "Fixtures wiped",
          "Walk-through with you",
        ],
      },
    ],
    whyUs: [
      {
        title: "Kitchens, baths and more",
        text: "Floors, showers, tub surrounds and backsplashes.",
      },
      {
        title: "Add it to a clean",
        text: "Pair it with a house, move-out or new construction clean.",
      },
      {
        title: "Owner-run",
        text: "Lisa and Michelle run the business and stand behind the work.",
      },
    ],
    faqs: [
      {
        question: "Can dirty grout really come clean?",
        answer:
          "Most dirty grout is just packed with grime and comes up a lot lighter with a proper scrub. Grout that's stained deep or crumbling may need sealing or regrouting instead; we'll tell you if that's the case.",
      },
      {
        question: "Do you clean tile showers?",
        answer: "Yes. Showers and tub surrounds are some of the most common tile we clean.",
      },
      {
        question: "How much does tile and grout cleaning cost?",
        answer:
          "It depends on how much tile there is and its condition. Tell us which areas need cleaning and we'll send a price.",
      },
      QUOTE_FAQ,
    ],
    image: "/images/tile-grout-cleaning-dickson-tn.jpg",
    imageAlt: "Tile floor being steam cleaned with a spinning surface tool, showing clean grout lines, in Dickson, TN",
  },
  {
    slug: "dryer-vent-cleaning",
    name: "Dryer Vent Cleaning",
    formValue: "Dryer Vent Cleaning",
    specialtyId: "dryer-vent-cleaning",
    metaTitle: "Dryer Vent Cleaning in Erin, Clarksville & Dickson, TN | Thrasher's",
    metaDescription:
      "Dryer vent cleaning in Erin, Clarksville, Dickson and nearby Tennessee towns. Clear the lint, help your dryer work better. Call (931) 305-3494.",
    summary: "Lint cleared from the dryer vent so your dryer runs better and safer.",
    h1: "Dryer Vent Cleaning in Erin, Clarksville & Dickson",
    intro: [
      "The lint trap only catches part of the lint. The rest builds up in the vent line, which makes the dryer work harder, takes longer to dry clothes and is a fire risk.",
      `Thrasher's Commercial Cleaning clears lint out of dryer vents for homes and rentals across ${AREAS_LINE}.`,
    ],
    idealFor: [
      "Clothes taking more than one cycle to dry",
      "A dryer or laundry room that gets very hot",
      "Homes that have never had the vent cleaned",
      "Rentals between tenants",
    ],
    included: [
      {
        area: "Dryer vent",
        tasks: [
          "Lint cleared from the vent line",
          "Lint cleared from behind the dryer",
          "Outside vent cover cleaned",
          "Airflow checked when we're done",
        ],
      },
    ],
    whyUs: [
      {
        title: "Quick visit",
        text: "Most dryer vent cleanings don't take long, and you can add one to any other clean.",
      },
      {
        title: "Homes and rentals",
        text: "Easy to add when a unit is being turned over.",
      },
      {
        title: "Straight answers",
        text: "If we spot a crushed or damaged vent line, we'll tell you.",
      },
    ],
    faqs: [
      {
        question: "How often should a dryer vent be cleaned?",
        answer:
          "Fire safety groups recommend cleaning the dryer vent about once a year, more often for big families or long vent runs.",
      },
      {
        question: "How do I know my dryer vent needs cleaning?",
        answer:
          "Clothes taking longer to dry, the dryer getting hot to the touch, a burning smell or lots of lint around the outside vent are all common signs.",
      },
      {
        question: "How much does dryer vent cleaning cost?",
        answer:
          "It depends on how long the vent run is and where it exits the house. Request a free quote for a price.",
      },
      QUOTE_FAQ,
    ],
    image: "/images/dryer-vent-cleaning-erin-tn.jpg",
    imageAlt: "Technician fitting a foil dryer vent duct to the wall vent in Erin, TN",
  },
  {
    slug: "air-duct-cleaning",
    name: "Air Duct Cleaning",
    formValue: "Air Duct Cleaning",
    specialtyId: "air-duct-cleaning",
    image: "/images/air-duct-cleaning-clarksville-tn.jpg",
    imageAlt: "Ceiling air vent cover being removed for air duct cleaning in Clarksville, TN",
    metaTitle: "Air Duct Cleaning in Clarksville & Dickson, TN | Thrasher's",
    metaDescription:
      "Air duct cleaning for homes and businesses in Clarksville, Dickson, Erin and nearby Tennessee towns. Great after construction. Call (931) 305-3494.",
    summary: "Dust and debris cleaned out of your air ducts.",
    h1: "Air Duct Cleaning in Clarksville & Dickson",
    intro: [
      "Dust, pet hair and construction debris collect inside air ducts and get blown back out every time the system runs. Thrasher's Commercial Cleaning cleans air ducts in homes and businesses across Middle Tennessee.",
      "It's especially worth doing after construction or a remodel, when drywall dust has settled into the vents. We serve " +
        AREAS_LINE +
        ".",
    ],
    idealFor: [
      "Newly built or remodeled homes",
      "Homes with pets",
      "Moving into a home that's new to you",
      "Offices and commercial spaces",
    ],
    included: [
      {
        area: "Ducts & vents",
        tasks: [
          "Supply and return vents cleaned",
          "Dust and debris removed from duct runs",
          "Vent covers removed and washed",
          "Area around each vent wiped down",
        ],
      },
    ],
    whyUs: [
      {
        title: "Great after construction",
        text: "Newly built homes are our specialty, so we know how much dust ends up in the vents.",
      },
      {
        title: "Homes and businesses",
        text: "From a single-family home to a commercial space.",
      },
      {
        title: "One team for the whole job",
        text: "Pair it with a new construction or house clean.",
      },
    ],
    faqs: [
      {
        question: "Should air ducts be cleaned after construction?",
        answer:
          "It's a good idea. Drywall dust and debris from building or remodeling often ends up in the ducts and gets blown around the house once the system runs.",
      },
      {
        question: "How often should air ducts be cleaned?",
        answer:
          "There's no fixed rule. It's worth doing after construction or a remodel, when moving into a home, or if you notice dust blowing from the vents.",
      },
      {
        question: "How much does air duct cleaning cost?",
        answer:
          "It depends on the size of the home or building and the number of vents. Request a free quote for a price.",
      },
      QUOTE_FAQ,
    ],
  },
];

function areaFaqs(city: string, extra: Faq): Faq[] {
  return [
    {
      question: `What cleaning services do you offer in ${city}?`,
      answer: `In ${city} we offer new construction cleaning, commercial cleaning, house and apartment cleaning, carpet cleaning, tile and grout cleaning, dryer vent cleaning and air duct cleaning.`,
    },
    extra,
    {
      question: `How do I get a cleaning quote in ${city}?`,
      answer: `Fill out the free quote form on this page or call ${PHONE}. We'll get back to you with a price.`,
    },
  ];
}

function area(
  slug: string,
  city: string,
  county: string,
  intro: string,
  localNotes: { title: string; text: string }[],
  neighborhoods: string[],
  nearby: string[],
  extra: Faq,
): AreaPage {
  return {
    slug,
    city,
    state: "TN",
    stateName: "Tennessee",
    formValue: city,
    metaTitle: `Cleaning Services in ${city}, TN | Thrasher's Commercial Cleaning`,
    metaDescription: `New construction, commercial, house and carpet cleaning in ${city}, TN (${county}). Owner-run by two sisters. Call ${PHONE} for a free quote.`,
    h1: `Cleaning Services in ${city}, TN`,
    intro: [
      intro,
      `From newly built homes and offices to apartments, carpet and air ducts, one owner-run team handles it. Call ${PHONE} or request a free quote below.`,
    ],
    localNotes,
    neighborhoods,
    nearby,
    faqs: areaFaqs(city, extra),
  };
}

// Towns from the application, in the order the owners listed them. County names and nearby
// communities are public geography, not claims about the business.
export const AREA_PAGES: AreaPage[] = [
  area(
    "erin",
    "Erin",
    "Houston County",
    "Thrasher's Commercial Cleaning cleans homes and businesses in Erin and around Houston County, from newly built houses to offices and rentals.",
    [
      {
        title: "Close to home",
        text: "Erin is right in the middle of the towns we cover, so getting on the schedule is easy.",
      },
      {
        title: "New builds",
        text: "Newly built homes get a full construction clean before move-in day.",
      },
      {
        title: "Homes and rentals",
        text: "Regular house cleaning, move-out cleans and carpet cleaning.",
      },
    ],
    ["Houston County", "Tennessee Ridge", "Stewart"],
    ["cumberland-city", "dover", "waverly"],
    {
      question: "Do you clean newly built homes in Erin?",
      answer: "Yes. New construction cleaning is our specialty, in Erin and every town we serve.",
    },
  ),
  area(
    "clarksville",
    "Clarksville",
    "Montgomery County",
    "Clarksville is growing fast, with new neighborhoods going up all the time. Thrasher's Commercial Cleaning helps builders and new homeowners get those houses move-in ready, and keeps Clarksville homes, apartments and offices clean.",
    [
      {
        title: "New neighborhoods",
        text: "New construction cleaning for builders and buyers in Clarksville's growing subdivisions.",
      },
      {
        title: "Apartments & rentals",
        text: "Move-in and move-out cleans for renters, landlords and property managers.",
      },
      {
        title: "Local businesses",
        text: "Commercial cleaning scheduled around your hours.",
      },
    ],
    ["Montgomery County", "Sango", "St. Bethlehem", "Downtown Clarksville"],
    ["cumberland-city", "erin", "dover"],
    {
      question: "Do you do move-out cleaning in Clarksville?",
      answer:
        "Yes. We clean apartments and houses in Clarksville when tenants move in or out, for renters and for landlords.",
    },
  ),
  area(
    "dickson",
    "Dickson",
    "Dickson County",
    "Thrasher's Commercial Cleaning serves Dickson and Dickson County with new construction cleaning, commercial cleaning and regular house cleaning.",
    [
      {
        title: "New construction",
        text: "Newly built homes cleaned top to bottom before the keys are handed over.",
      },
      {
        title: "Offices and shops",
        text: "Commercial cleaning for Dickson businesses, before or after hours.",
      },
      {
        title: "Carpet, tile & ducts",
        text: "Specialty cleaning from the same team.",
      },
    ],
    ["Dickson County", "Burns", "Charlotte", "White Bluff"],
    ["mcewen", "waverly", "erin"],
    {
      question: "Do you offer commercial cleaning in Dickson?",
      answer:
        "Yes. We clean offices and commercial spaces in Dickson on a schedule that fits your hours.",
    },
  ),
  area(
    "dover",
    "Dover",
    "Stewart County",
    "From homes near Lake Barkley to businesses in town, Thrasher's Commercial Cleaning brings the same careful work to Dover and Stewart County.",
    [
      {
        title: "Homes & lake houses",
        text: "Regular, one-time and move-in/move-out cleaning.",
      },
      {
        title: "New builds",
        text: "Construction cleaning for newly built homes.",
      },
      {
        title: "Businesses",
        text: "Commercial cleaning around your business hours.",
      },
    ],
    ["Stewart County", "Indian Mound", "Bumpus Mills"],
    ["cumberland-city", "erin", "clarksville"],
    {
      question: "Do you clean vacation or lake homes near Dover?",
      answer:
        "Yes. Call us to set up a one-time or regular clean for a lake home or rental near Dover.",
    },
  ),
  area(
    "waverly",
    "Waverly",
    "Humphreys County",
    "Thrasher's Commercial Cleaning serves Waverly and Humphreys County with new construction, commercial, house and specialty cleaning.",
    [
      {
        title: "New and rebuilt homes",
        text: "Post-construction cleaning once the builders are done.",
      },
      {
        title: "Homes",
        text: "Weekly, bi-weekly, monthly or one-time house cleaning.",
      },
      {
        title: "Businesses",
        text: "Office and commercial cleaning scheduled around you.",
      },
    ],
    ["Humphreys County", "New Johnsonville", "McEwen"],
    ["mcewen", "erin", "dickson"],
    {
      question: "Do you do carpet cleaning in Waverly?",
      answer: "Yes. We clean carpet and rugs for homes and businesses in Waverly.",
    },
  ),
  area(
    "mcewen",
    "McEwen",
    "Humphreys County",
    "Thrasher's Commercial Cleaning cleans homes, new builds and businesses in McEwen and the surrounding part of Humphreys County.",
    [
      {
        title: "New builds",
        text: "Construction dust and debris cleaned out before move-in.",
      },
      {
        title: "House cleaning",
        text: "Regular or one-time cleaning for McEwen homes.",
      },
      {
        title: "Specialty cleaning",
        text: "Carpet, tile and grout, dryer vent and air duct cleaning.",
      },
    ],
    ["Humphreys County", "Waverly", "Dickson"],
    ["waverly", "dickson", "erin"],
    {
      question: "Do you clean air ducts in McEwen?",
      answer: "Yes. We clean air ducts for homes and businesses in McEwen.",
    },
  ),
  area(
    "cumberland-city",
    "Cumberland City",
    "Stewart County",
    "Thrasher's Commercial Cleaning serves Cumberland City along the Cumberland River with house, new construction and commercial cleaning.",
    [
      {
        title: "Close by",
        text: "Cumberland City sits between Erin, Dover and Clarksville, all towns we cover.",
      },
      {
        title: "Homes",
        text: "Regular, one-time and move-out cleaning.",
      },
      {
        title: "New builds and businesses",
        text: "Construction cleaning and commercial cleaning.",
      },
    ],
    ["Stewart County", "Erin", "Dover"],
    ["erin", "dover", "clarksville"],
    {
      question: "Do you serve Cumberland City?",
      answer:
        "Yes. Cumberland City is one of the towns we serve, along with Erin, Dover and Clarksville.",
    },
  ),
];

export function getServicePage(slug: string) {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}

export function getAreaPage(slug: string) {
  return AREA_PAGES.find((page) => page.slug === slug);
}

export function servicePathForSpecialty(specialtyId: string) {
  const page = SERVICE_PAGES.find((p) => p.specialtyId === specialtyId);
  return page ? `/services/${page.slug}` : "/services";
}

export const HOME_FAQS: Faq[] = [
  {
    question: "What areas do you serve?",
    answer: `We serve ${AREAS_LINE}, Tennessee.`,
  },
  {
    question: "What cleaning services do you offer?",
    answer:
      "New construction cleaning, commercial cleaning, house cleaning, apartment cleaning, carpet cleaning, tile and grout cleaning, dryer vent cleaning and air duct cleaning.",
  },
  {
    question: "Do you work with home builders?",
    answer:
      "Yes. Cleaning newly built homes is our specialty, and we work with builders and contractors as well as homeowners.",
  },
  {
    question: "How much does a cleaning cost?",
    answer:
      "It depends on the size and condition of the space, the type of cleaning and how often you'd like us to come. Request a free quote and we'll send you a price.",
  },
  {
    question: "How do I book a cleaning?",
    answer: `Fill out the free quote form or call us at ${PHONE}. We'll get back to you with a price and find a time that works.`,
  },
];
