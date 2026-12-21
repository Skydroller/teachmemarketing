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
  courses: [
    {
      id: "google-ads",
      name: "Google Ads Masterclass",
      shortName: "Google Ads",
      description:
        "Learn to create, manage and optimise Google advertising campaigns, from keyword research to conversion tracking.",
      price: 4999,
      duration: "30 Days",
      mode: "Live Online",
      curriculum: [
        "Introduction to Google Ads",
        "Google Ads account setup",
        "Keyword research",
        "Search campaigns",
        "Performance Max campaigns",
        "Display advertising",
        "YouTube advertising",
        "Remarketing",
        "Conversion tracking",
        "Campaign optimisation",
      ],
    },
    {
      id: "meta-ads",
      name: "Meta Ads Masterclass",
      shortName: "Meta Ads",
      description:
        "Learn Facebook and Instagram advertising, audience targeting, campaign creation and performance optimisation.",
      price: 4999,
      duration: "30 Days",
      mode: "Live Online",
      curriculum: [
        "Introduction to Meta Ads",
        "Meta Business Suite",
        "Ads Manager setup",
        "Campaign objectives",
        "Audience targeting",
        "Facebook advertising",
        "Instagram advertising",
        "Creative strategy",
        "Retargeting",
        "Campaign optimisation",
      ],
    },
    {
      id: "ai-websites",
      name: "Website Development Using AI",
      shortName: "AI Website Development",
      description:
        "Learn to create modern, responsive websites using AI-powered tools without needing extensive coding knowledge.",
      price: 4999,
      duration: "30 Days",
      mode: "Live Online",
      curriculum: [
        "Website planning",
        "Introduction to AI website development",
        "AI-powered website-building tools",
        "Website layout and design",
        "Responsive website development",
        "Landing page creation",
        "Domain connection",
        "Website publishing",
        "Basic SEO setup",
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
    recordingAccess: "30 Days",
    certificate: "On Successful Completion",
  },
} as const;

export type Course = (typeof siteConfig.courses)[number];

export function formatPrice(amount: number) {
  return siteConfig.currency + amount.toLocaleString("en-IN");
}

export function getCourse(id: string) {
  return siteConfig.courses.find((course) => course.id === id);
}
