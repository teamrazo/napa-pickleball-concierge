/** @type {import("next").NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [],
  },
  async redirects() {
    return [
      { source: "/services/train-rides", destination: "/services", permanent: true },
      { source: "/services/airport-pickup", destination: "/services/car-services", permanent: true },
      { source: "/services/hotel-reservations", destination: "/services/lodging-recommendations", permanent: true },
      { source: "/services/restaurant-bookings", destination: "/services/dinner-reservations", permanent: true },
      { source: "/services/wine-tours", destination: "/services/wine-tastings", permanent: true },
      { source: "/services/private-cave-experiences", destination: "/services/wine-tastings", permanent: true },
      { source: "/services/wine-train", destination: "/services", permanent: true },
      { source: "/services/airbnb-vrbo-services", destination: "/services/chef-experiences", permanent: true },
      { source: "/services/boat-rides", destination: "/services/river-excursions", permanent: true },
      { source: "/services/bicycle-rides", destination: "/services", permanent: true },
      { source: "/services/pickleball-carneros", destination: "/services", permanent: true },
      { source: "/services/hiking-trails", destination: "/services", permanent: true },
    ];
  },
};

module.exports = nextConfig;
