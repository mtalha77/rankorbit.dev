export type BookingTestimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  logo?: string;
  logoAlt?: string;
  logoClassName?: string;
};

export const BOOKING_TESTIMONIALS: BookingTestimonial[] = [
  {
    id: "rickey",
    quote:
      "Working with this team on ALTR House has been one of the best decisions we've made. They approached the project with care, ownership, and attention to detail.",
    name: "Rickey Jasper",
    role: "Co-Founder, ALTR House",
    avatar: "/custom-software/avatars/avatar-1.jpg",
    logo: "/custom-software/altr-house-logo.png",
    logoAlt: "ALTR House",
  },
  {
    id: "sean",
    quote:
      "Bookings, profiles, and payments finally live in one marketplace. Exactly the two-sided product we set out to build.",
    name: "Sean Moriarty",
    role: "Founder, WebookGuides",
    avatar: "/custom-software/avatars/avatar-6.jpg",
    logo: "/custom-software/WeBookGuides-horizontal-white-stacked-Logo__1_-removebg-preview__1_-removebg-preview.png",
    logoAlt: "WebookGuides",
    logoClassName: "h-7 w-auto object-contain brightness-0",
  },
  {
    id: "ed",
    quote:
      "We needed booking, payments, dashboards, and video in one product. Rank Orbit Dev delivered the full telehealth system we run on.",
    name: "Dr. Ed",
    role: "Teledental",
    avatar: "/custom-software/avatars/avatar-2.jpg",
    logo: "/client-logos/teledental.webp",
    logoAlt: "Teledental",
    logoClassName: "h-6 w-auto object-contain",
  },
  {
    id: "brendan",
    quote:
      "Talha did a great job from start to finish. He handled all client communications independently, was extremely responsive, and explained everything clearly.",
    name: "Brendan",
    role: "Client",
    avatar: "/custom-software/avatars/avatar-4.jpg",
  },
  {
    id: "sam",
    quote:
      "Talha delivered solid work and communicated clearly throughout the project. He understood requirements fast and executed without handholding.",
    name: "Sam",
    role: "Client",
    avatar: "/custom-software/avatars/avatar-2.jpg",
  },
];
