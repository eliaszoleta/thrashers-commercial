export interface BusinessInfo {
  name: string;
  /** Short brand line used under the logo and in the hero. */
  tagline: string;
  owners: string[];
  phone: string;
  phoneRaw: string;
  email: string;
  /** Street address from the application. The city/ZIP weren't given -- add them once confirmed. */
  address: string;
  /** Home state of the service area. */
  state: string;
  stateName: string;
  facebookUrl?: string;
  googleBusinessUrl?: string;
}

// Everything here comes from the owners' website application (Dec 6, 2026). Don't add claims
// (years in business, licensed/insured, reviews) that they haven't given us.
export const BUSINESS_INFO: BusinessInfo = {
  name: "Thrasher's Commercial Cleaning",
  tagline: "Two sisters cleaning newly built homes and businesses across Middle Tennessee",
  owners: ["Lisa Thrasher", "Michelle Roden"],
  phone: "(931) 305-3494",
  phoneRaw: "9313053494",
  email: "lisagore957@gmail.com",
  address: "311 H and K Drive",
  state: "TN",
  stateName: "Tennessee",
  // No Facebook page or Google Business profile yet (per the application).
};

/** tel: link for call buttons. */
export const PHONE_HREF = `tel:+1${BUSINESS_INFO.phoneRaw}`;

/** Social / review profiles that exist (used for schema sameAs and footer links). None yet. */
export const SOCIAL_LINKS = [
  BUSINESS_INFO.facebookUrl && { label: "Facebook", url: BUSINESS_INFO.facebookUrl },
  BUSINESS_INFO.googleBusinessUrl && { label: "Google", url: BUSINESS_INFO.googleBusinessUrl },
].filter((link): link is { label: string; url: string } => Boolean(link));

/** Towns from the application, in the order the owners listed them. */
export const SERVICE_TOWNS = [
  "Erin",
  "Clarksville",
  "Dickson",
  "Dover",
  "Waverly",
  "McEwen",
  "Cumberland City",
];

export const AREAS_SHORT = "Erin, Clarksville, Dickson & nearby";

export interface Specialty {
  /** Same as the service page slug. */
  id: string;
  title: string;
  badge: string;
  summary: string;
  image?: string;
  imageAlt?: string;
}

// The services the owners picked on their application, plus new construction cleaning --
// "2 sisters cleaning newly built homes" is how they describe the business, so it leads.
export const CORE_SPECIALTIES: Specialty[] = [
  {
    id: "new-construction-cleaning",
    title: "New Construction Cleaning",
    badge: "Our Specialty",
    summary:
      "Builder's dust, stickers and debris gone, so a newly built home is ready to move into.",
    image: "/images/new-construction-job-site-clarksville-tn.jpg",
    imageAlt: "Newly built home interior with construction materials and dust before final cleaning near Clarksville, TN",
  },
  {
    id: "commercial-cleaning",
    title: "Commercial Cleaning",
    badge: "For Businesses",
    summary: "Offices, shops and workspaces cleaned on a schedule that fits your business hours.",
    image: "/images/commercial-cleaning-clarksville-tn.jpg",
    imageAlt: "Clean office meeting area with fresh floors in Clarksville, TN",
  },
  {
    id: "house-cleaning",
    title: "House Cleaning",
    badge: "Most Requested",
    summary: "Regular or one-time house cleaning that keeps every room fresh.",
    image: "/images/house-cleaning-dickson-tn.jpg",
    imageAlt: "Open kitchen and living room after a house cleaning in Dickson, TN",
  },
  {
    id: "apartment-cleaning",
    title: "Apartment Cleaning",
    badge: "Renters & Landlords",
    summary: "Detailed apartment cleans, including move-in and move-out.",
    image: "/images/apartment-cleaning-clarksville-tn.jpg",
    imageAlt: "Tidy apartment living area after cleaning in Clarksville, TN",
  },
  {
    id: "carpet-cleaning",
    title: "Carpet Cleaning",
    badge: "Fresh Floors",
    summary: "Carpets and rugs cleaned to lift ground-in dirt, spots and traffic lanes.",
    image: "/images/carpet-cleaning-erin-tn.jpg",
    imageAlt: "Vacuum head cleaning a carpet in Erin, TN",
  },
  {
    id: "tile-and-grout-cleaning",
    title: "Tile & Grout Cleaning",
    badge: "Kitchens & Baths",
    summary: "Grimy grout lines and dull tile scrubbed back to clean.",
    image: "/images/tile-grout-cleaning-dickson-tn.jpg",
    imageAlt: "Tile floor being steam cleaned with a spinning surface tool, showing clean grout lines, in Dickson, TN",
  },
  {
    id: "dryer-vent-cleaning",
    title: "Dryer Vent Cleaning",
    badge: "Safety First",
    summary: "Lint cleared from the dryer vent so your dryer runs better and safer.",
    image: "/images/dryer-vent-cleaning-erin-tn.jpg",
    imageAlt: "Technician fitting a foil dryer vent duct to the wall vent in Erin, TN",
  },
  {
    id: "air-duct-cleaning",
    title: "Air Duct Cleaning",
    badge: "Cleaner Air",
    summary: "Dust and debris cleaned out of your home's or building's air ducts.",
    image: "/images/air-duct-cleaning-clarksville-tn.jpg",
    imageAlt: "Ceiling air vent cover being removed for air duct cleaning in Clarksville, TN",
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  detail: string;
}

// No reviews were provided -- don't invent testimonials until real ones come in.
export const TESTIMONIALS: Testimonial[] = [];

export interface GalleryProject {
  id: string;
  /** Service page slug this photo belongs to (also picks the placeholder icon). */
  serviceSlug: string;
  title: string;
  category: string;
  location: string;
  /** Photo path in public/gallery/. Leave empty to show a "photo coming soon" panel. */
  imageUrl?: string;
  seoAlt: string;
  seoDescription: string;
  highlights: string[];
  description: string;
}

// Home page "Our Work" gallery. Empty on purpose: it's for real job photos (it shows each photo's
// town), and the owners haven't sent any yet. The section only renders once this has entries.
export const WORK_GALLERY: GalleryProject[] = [];
