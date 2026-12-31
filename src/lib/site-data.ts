export const siteUrl = "https://napasonomawinecountryconcierge.com";
export const siteName = "Napa Sonoma Wine Country Concierge";
export const contactEmail = "deb@conciergenapasonoma.com";
export const contactPhoneDisplay = "707-732-3692";
export const contactPhoneTel = "+17077323692";

export interface ServiceGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Service {
  slug: string;
  name: string;
  eyebrow: string;
  hook: string;
  heroTitle: string;
  subheadline: string;
  intro: string;
  metaDescription: string;
  related: string[];
  image: string;
  imageAlt: string;
  whatYouGet: string[];
  gallery?: ServiceGalleryImage[];
}

export const services: Service[] = [
  {
    slug: "car-services",
    name: "Designated Driver and Luxury Car Service",
    eyebrow: "Transportation",
    hook: "A designated driver or luxury car service for your Wine Country days.",
    heroTitle: "A designated driver or luxury car service.",
    subheadline:
      "We can assist you with a driving company, whether it be designated driver service or luxury car services.",
    intro:
      "We can assist you with a driving company, whether it be designated driver service or luxury car services. We also help with suggested itineraries tailored to your group's likes and requests.",
    metaDescription:
      "Designated driver service and luxury car service for Napa and Sonoma Wine Country visits. Contact us today for a free quote on pricing.",
    related: ["suggested-itineraries", "wine-tastings", "dinner-reservations"],
    image: "/images/car-services.jpg",
    imageAlt: "Guests in the vineyards with their driver and guide",
    whatYouGet: [
      "Designated driver service for your Wine Country plans",
      "Luxury car service when you prefer a chauffeured vehicle",
      "Suggested itineraries tailored to your group's likes and requests",
    ],
  },
  {
    slug: "suggested-itineraries",
    name: "Suggested Itineraries",
    eyebrow: "Trip Planning",
    hook: "Suggested itineraries tailored to your group's likes and requests.",
    heroTitle: "Suggested itineraries for your group.",
    subheadline:
      "We assist with suggested itineraries tailored to your group's likes and requests.",
    intro:
      "We provide concierge services tailored to your requests and goals when you visit Wine Country in Northern California. We can assist with suggested itineraries tailored to your group's likes and requests.",
    metaDescription:
      "Suggested Napa and Sonoma itineraries tailored to your group's likes and requests. Contact us today for a free quote on pricing.",
    related: ["wine-tastings", "car-services", "dinner-reservations"],
    image: "/images/suggested-itineraries.jpg",
    imageAlt: "Guests enjoying grapes among vineyard rows in Wine Country",
    whatYouGet: [
      "Itineraries tailored to your group's likes and requests",
      "Help matching tastings, meals, and activities to your visit",
      "Bike rentals and guided e-bike tours through Napa Valley, including Yountville, St. Helena, and Napa",
      "One concierge contact for the plans you want arranged",
    ],
  },
  {
    slug: "wine-tastings",
    name: "Wine Tasting Bookings",
    eyebrow: "Wine Country",
    hook: "We take care of your bookings for wine tastings.",
    heroTitle: "Wine tasting bookings, handled for you.",
    subheadline:
      "We can take care of your bookings for wine tastings across Napa and Sonoma.",
    intro:
      "We can take care of your bookings for wine tastings, dinner reservations, picnic options, and more. Contact us with the days you will be here and the kind of tasting your group enjoys.",
    metaDescription:
      "Wine tasting bookings for visitors to Napa and Sonoma Valleys. Contact us today for a free quote on pricing.",
    related: ["suggested-itineraries", "picnic-bookings", "car-services"],
    image: "/images/wine-tastings.jpg",
    imageAlt: "Outdoor wine tasting table set for guests in Sonoma",
    whatYouGet: [
      "Wine tasting bookings arranged for your group",
      "Timing coordinated with the rest of your visit",
      "Contact us today for a free quote on pricing",
    ],
  },
  {
    slug: "dinner-reservations",
    name: "Dinner Reservations",
    eyebrow: "Dining",
    hook: "We take care of dinner reservations for your visit.",
    heroTitle: "Dinner reservations for your Wine Country stay.",
    subheadline:
      "We can take care of your dinner reservations while you visit Napa and Sonoma.",
    intro:
      "We can take care of your bookings for wine tastings, dinner reservations, picnic options, grocery shopping for your vacation lodging, and more.",
    metaDescription:
      "Dinner reservations for Napa and Sonoma Wine Country visitors. Contact us today for a free quote on pricing.",
    related: ["wine-tastings", "picnic-bookings", "chef-experiences"],
    image: "/images/dinner-reservations.jpg",
    imageAlt: "Charcuterie board prepared for guests",
    whatYouGet: [
      "Dinner reservations arranged for your group",
      "Meal timing coordinated with tastings and transportation",
      "Contact us today for a free quote on pricing",
    ],
  },
  {
    slug: "picnic-bookings",
    name: "Picnic Bookings",
    eyebrow: "Dining",
    hook: "Picnic options booked for your Wine Country day.",
    heroTitle: "Picnic bookings for your visit.",
    subheadline:
      "We can take care of picnic options during your stay in Napa and Sonoma.",
    intro:
      "We can take care of picnic options along with wine tastings and dinner reservations. Tell us your dates, group size, and the kind of day you have in mind.",
    metaDescription:
      "Picnic bookings for Napa and Sonoma Wine Country visitors. Contact us today for a free quote on pricing.",
    related: ["wine-tastings", "dinner-reservations", "grocery-shopping"],
    image: "/images/picnic-bookings.jpg",
    imageAlt: "Charcuterie board prepared for guests",
    whatYouGet: [
      "Picnic options booked for your group",
      "Timing coordinated with tastings and the rest of your day",
      "Contact us today for a free quote on pricing",
    ],
  },
  {
    slug: "grocery-shopping",
    name: "Grocery Shopping for Vacation Lodging",
    eyebrow: "Vacation Lodging",
    hook: "Grocery shopping for your vacation lodging, handled before or during your stay.",
    heroTitle: "Grocery shopping for your vacation lodging.",
    subheadline:
      "We can take care of grocery shopping for your vacation lodging.",
    intro:
      "We can take care of grocery shopping for your vacation lodging, so your rental is stocked for the stay. Share your arrival details and what you would like on hand.",
    metaDescription:
      "Grocery shopping for vacation lodging in Napa and Sonoma. Contact us today for a free quote on pricing.",
    related: ["chef-experiences", "lodging-recommendations", "picnic-bookings"],
    image: "/images/grocery-shopping.jpg",
    imageAlt: "Outdoor dining table set on a vacation rental deck",
    whatYouGet: [
      "Grocery shopping for your vacation lodging",
      "Staples and guest requests coordinated around your arrival",
      "Contact us today for a free quote on pricing",
    ],
  },
  {
    slug: "marriage-proposals",
    name: "Marriage Proposals at Wineries",
    eyebrow: "Celebrations",
    hook: "Marriage proposals at wineries, planned with care.",
    heroTitle: "Marriage proposals at wineries.",
    subheadline:
      "We can assist with marriage proposals at wineries during your Wine Country visit.",
    intro:
      "We can take care of marriage proposals at wineries and more. Tell us the date, the setting you hope for, and how you would like the day to feel.",
    metaDescription:
      "Marriage proposal planning at wineries in Napa and Sonoma. Contact us today for a free quote on pricing.",
    related: ["wine-tastings", "dinner-reservations", "suggested-itineraries"],
    image: "/images/marriage-proposals.jpg",
    imageAlt: "Green grape clusters hanging on the vine",
    whatYouGet: [
      "Help planning a marriage proposal at a winery",
      "Timing coordinated with tastings, dining, and transportation",
      "Contact us today for a free quote on pricing",
    ],
  },
  {
    slug: "lodging-recommendations",
    name: "Lodging Recommendations",
    eyebrow: "Where to Stay",
    hook: "Recommendations for lodging during your Wine Country visit.",
    heroTitle: "Lodging recommendations for your stay.",
    subheadline:
      "We have recommendations for lodging while you visit Napa and Sonoma.",
    intro:
      "We have great recommendations for lodging, spa treatments, balloon rides, river excursions, and chef experiences at your Airbnb or VRBO, and so many more things to enjoy while visiting Wine Country.",
    metaDescription:
      "Lodging recommendations for Napa and Sonoma Wine Country visitors. Contact us today for a free quote on pricing.",
    related: ["grocery-shopping", "spa-treatments", "suggested-itineraries"],
    image: "/images/lodging-recommendations.jpg",
    imageAlt: "Vineyard valley overlook across Wine Country hills",
    whatYouGet: [
      "Lodging recommendations for your dates and group",
      "Stay details coordinated with tastings, dining, and transportation",
      "Contact us today for a free quote on pricing",
    ],
  },
  {
    slug: "spa-treatments",
    name: "Spa Treatments",
    eyebrow: "Wellness",
    hook: "Recommendations for spa treatments while you visit Wine Country.",
    heroTitle: "Spa treatment recommendations.",
    subheadline:
      "We have recommendations for spa treatments during your Napa or Sonoma stay.",
    intro:
      "We have great recommendations for lodging, spa treatments, balloon rides, river excursions, and chef experiences. Contact us with the days you will be here and what you would like to enjoy.",
    metaDescription:
      "Spa treatment recommendations for Napa and Sonoma visitors. Contact us today for a free quote on pricing.",
    related: ["lodging-recommendations", "suggested-itineraries", "dinner-reservations"],
    image: "/images/spa-treatments.jpg",
    imageAlt: "Dark wine grape clusters hanging on the vine in Wine Country",
    whatYouGet: [
      "Spa treatment recommendations for your visit",
      "Timing coordinated with the rest of your itinerary",
      "Contact us today for a free quote on pricing",
    ],
  },
  {
    slug: "balloon-rides",
    name: "Balloon Rides",
    eyebrow: "Aerial Experiences",
    hook: "A wonderful balloon ride for one, two, or many guests in the Napa Valley.",
    heroTitle: "Balloon rides in the Napa Valley.",
    subheadline:
      "You book a wonderful balloon ride for one, two, or many guests in the Napa Valley. Contact us today for pricing and promotions.",
    intro:
      "You book a wonderful balloon ride for one, two, or many guests in the Napa Valley. Contact us today for pricing and promotions.",
    metaDescription:
      "Napa Valley balloon rides for one, two, or many guests. Contact us today for pricing and promotions.",
    related: ["suggested-itineraries", "wine-tastings", "river-excursions"],
    image: "/images/balloon-rides.jpg",
    imageAlt: "Hot air balloon rising over a grassy field",
    whatYouGet: [
      "Balloon ride booking for one, two, or many guests",
      "A Napa Valley flight arranged as part of your visit",
      "Contact us today for pricing and promotions",
    ],
  },
  {
    slug: "river-excursions",
    name: "Napa River Boat Excursions with Pono Wines",
    eyebrow: "Pono Wine Excursions",
    hook: "Napa River Boat Excursions with Pono Wines.",
    heroTitle: "Napa River Boat Excursions with Pono Wines.",
    subheadline:
      "Pono Wine Excursions for your visit to Wine Country.",
    intro:
      "We have great recommendations for river excursions, including Napa River Boat Excursions with Pono Wines. Contact us and we will help you choose what fits your group.",
    metaDescription:
      "Napa River Boat Excursions with Pono Wines. Contact us today for a free quote on pricing.",
    related: ["balloon-rides", "suggested-itineraries", "picnic-bookings"],
    image: "/images/napa-river-boat-excursion-pono-wines-2.jpg",
    imageAlt: "Guests waving from a white boat on the Napa River",
    whatYouGet: [
      "Pono Wine Excursions arranged for your group",
      "Napa River Boat Excursions with Pono Wines",
      "Contact us today for a free quote on pricing",
    ],
    gallery: [
      {
        src: "/images/napa-river-boat-excursion-pono-wines-1.jpg",
        alt: "Guests toasting with wine aboard a covered boat on the Napa River",
        caption: "Pono Wine Excursions",
      },
      {
        src: "/images/napa-river-boat-excursion-pono-wines-2.jpg",
        alt: "A white boat with guests waving on the Napa River",
        caption: "Napa River Boat Excursions with Pono Wines",
      },
      {
        src: "/images/napa-river-boat-excursion-pono-wines-3.jpg",
        alt: "Guests seated on a Napa River boat with a picnic box and wine glasses",
        caption: "Pono Wine Excursions",
      },
    ],
  },
  {
    slug: "chef-experiences",
    name: "Chef Experiences",
    eyebrow: "In Your Rental",
    hook: "Chef experiences at your Airbnb or VRBO.",
    heroTitle: "Chef experiences at your Airbnb or VRBO.",
    subheadline:
      "We have recommendations for chef experiences at your Airbnb or VRBO.",
    intro:
      "We have great recommendations for chef experiences at your Airbnb or VRBO, along with grocery shopping for your vacation lodging. Contact us with your dates, group size, and the kind of meal you would like.",
    metaDescription:
      "Chef experiences at Airbnb or VRBO vacation lodging in Napa and Sonoma. Contact us today for a free quote on pricing.",
    related: ["grocery-shopping", "dinner-reservations", "lodging-recommendations"],
    image: "/images/chef-experience.jpg",
    imageAlt: "Chef presenting plated dishes for guests at a vacation rental",
    whatYouGet: [
      "Chef experiences at your Airbnb or VRBO",
      "Meal plans coordinated with grocery shopping for your lodging",
      "Contact us today for a free quote on pricing",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
