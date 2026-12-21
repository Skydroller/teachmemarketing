/**
 * Teach Me Marketing — central site configuration
 * Edit prices, contact placeholders, and course details here.
 */
export const siteConfig = {
  brand: "Teach Me Marketing",
  tagline: "The Ultimate Digital Marketing Course 2027",
  footerDescription:
    "Teach Me Marketing is your destination to master Google Ads, Meta Ads, and Website Development. Learn practical, industry-relevant skills through expert-led training, live sessions, and real-world projects. Build your skills, grow your career, and turn your knowledge into opportunities.",
  footerMotto: "Learn. Practice. Grow.",
  announceMarquee: [
    { text: "Limited time deal", icon: "zap" },
    { text: "Grab now", icon: "grab" },
  ],
  googleRating: {
    score: "4.5/5",
    reviews: "769 reviews",
  },
  email: "hello@teachmemarketing.live",
  website: "www.teachmemarketing.live",
  phone: "[ADD BUSINESS PHONE]",
  address: "Plot 18, Moulseri Avenue, DLF Phase III, Gurugram, Haryana 122002",
  supportHours: "Monday to Saturday, 10:00 AM to 6:00 PM IST",
  accessYears: 1,
  currency: "₹",
  offer: {
    mrp: 5999,
    price: 999,
  },
  offices: [
    {
      city: "Gurugram",
      address: "Plot 18, Moulseri Avenue, DLF Phase III, Gurugram, Haryana 122002",
    },
    {
      city: "Mumbai",
      address: "Level 7, One BKC, Bandra Kurla Complex, Mumbai, Maharashtra 400051",
    },
    {
      city: "Jaipur",
      address:
        "4th Floor, Signature Elite Building, Above Westside Showroom, C-Scheme, Jaipur, Rajasthan 302004",
    },
  ],
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
  },
  razorpayTestLogin: {
    email: "razorpay.test@teachmemarketing.live",
    password: "RazorpayTest@2026",
  },
  /** The single course currently on sale. */
  course: {
    id: "ultimate-digital-marketing",
    name: "The Ultimate Digital Marketing Course 2027",
    shortName: "Ultimate Marketing Course",
    description:
      "Master Google Ads, Meta Ads & Website Development through practical, expert-led training. Learn to run successful ad campaigns, generate leads, drive sales, and build professional websites with real-world skills.",
    price: 999,
    mrp: 5999,
    duration: "30 Days",
    mode: "Live Online",
    modules: [
      {
        title: "Google Ads",
        points: [
          "Create and manage Google Search campaigns.",
          "Understand keyword research and audience targeting.",
          "Learn ad copywriting and campaign optimisation.",
          "Track conversions and measure campaign performance.",
        ],
      },
      {
        title: "Meta Ads (Facebook & Instagram)",
        points: [
          "Set up Meta Business Manager and ad accounts.",
          "Create Facebook and Instagram advertising campaigns.",
          "Learn audience targeting and retargeting.",
          "Understand lead generation, sales campaigns, and ad optimisation.",
        ],
      },
      {
        title: "Website Development",
        points: [
          "Learn how to create professional websites.",
          "Explore WordPress and AI-powered website development.",
          "Understand website design, landing pages, and essential plugins.",
          "Learn the basics of domain, hosting, and website launch.",
        ],
      },
    ],
    curriculum: [
      "Google Ads foundations & campaign setup",
      "Keyword research and audience targeting",
      "Meta Business Manager & ad accounts",
      "Facebook & Instagram campaign creation",
      "Lead generation and sales campaigns",
      "Website building with WordPress & AI tools",
      "Landing pages, domains and hosting",
      "Real-world projects and freelancing basics",
    ],
  },
  /** @deprecated Prefer siteConfig.course — kept for dashboard lookups of legacy enrollments */
  courses: [
    {
      id: "ultimate-digital-marketing",
      name: "The Ultimate Digital Marketing Course 2027",
      shortName: "Ultimate Marketing Course",
      description:
        "Master Google Ads, Meta Ads & Website Development through practical, expert-led training.",
      price: 999,
      duration: "30 Days",
      mode: "Live Online",
      curriculum: [
        "Google Ads foundations & campaign setup",
        "Keyword research and audience targeting",
        "Meta Business Manager & ad accounts",
        "Facebook & Instagram campaign creation",
        "Lead generation and sales campaigns",
        "Website building with WordPress & AI tools",
        "Landing pages, domains and hosting",
        "Real-world projects and freelancing basics",
      ],
    },
  ],
  format: {
    mode: "Live Online Classes",
    duration: "30 Days",
    classDuration: "Approximately 90 Minutes",
    schedule: "Monday to Friday",
    language: "Hinglish",
    extras: ["Practical Demonstrations", "Assignments"],
    recordingAccess: "1 Year",
    certificate: "On Successful Completion",
  },
} as const;

export type Course = (typeof siteConfig.courses)[number];

export function formatPrice(amount: number) {
  return siteConfig.currency + amount.toLocaleString("en-IN");
}

export function getCourse(id: string) {
  if (id === siteConfig.course.id) return siteConfig.courses[0];
  return siteConfig.courses.find((course) => course.id === id);
}
