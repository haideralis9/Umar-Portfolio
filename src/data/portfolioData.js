import certBarista from "../assets/certificates/city-guilds-barista.webp";
import certStanford from "../assets/certificates/stanford-food-health.webp";
import certBocconi from "../assets/certificates/bocconi-food-beverage.webp";
// ALL EDITABLE CONTENT LIVES HERE. Components never hard-code personal details.
import coverLetter from "./coverLetter.js";
import logo from "../assets/logo/umar-shabbir-logo.webp";
import logoDark from "../assets/logo/umar-shabbir-logo-dark.webp";
import heroPortrait from "../assets/images/hero-portrait.webp";
import aboutPortrait from "../assets/images/about-portrait.webp";
import alabbar from "../assets/companies/alabbar.webp";
import wow from "../assets/companies/wow-cup-cafe.webp";
import gloria from "../assets/companies/gloria-jeans.webp";

export default {
  // true: shows the "pending items" panel and unconfirmed company logos.
  // Set to false before publishing to the public.
  previewMode: false,

  name: "Umar Shabbir",
  title: "Head Barista",
  announcement: "Welcome to My Portfolio.",

  logo: { src: logo, darkSrc: logoDark, width: 226, height: 81 },
  heroPortrait: { src: heroPortrait, width: 609, height: 941, alt: "Umar Shabbir, Head Barista, arms crossed in a brown apron" },

  // Set a URL to activate a link.
  social: {
    linkedin: "https://www.linkedin.com/in/umarshabbirofficials",
    instagram: "https://www.instagram.com/umarshabbirofficial/",
  },

  // Where the Home navigation link points.
  siteUrl: "https://umar-portfolio-tau-dun.vercel.app/",

  // confirmed: true once you have confirmed the employment details.
  // w / h = size in the 1900px-wide design.
  companies: [
    { name: "Alabbar Enterprises", logo: alabbar, w: 175, h: 30, confirmed: true },
    { name: "WOW Cup Café", logo: wow, w: 98, h: 48, confirmed: true },
    { name: "Gloria Jean’s Coffees", logo: gloria, w: 169, h: 36, confirmed: true },
  ],

  about: {
    heading: "About Me",
    photo: { src: aboutPortrait, width: 480, height: 606, alt: "Umar Shabbir preparing coffee at an espresso machine" },
    // **double asterisks** = bold. Provisional until confirmed.
    paragraphs: [
      "Hi, I’m **Umar Shabbir**, a professional barista with over 8 years of experience in the coffee industry. Currently working as a Head Barista, I specialize in preparing speciality coffee and maintaining high standards of beverage quality and customer service.",
      "I hold a professional Level 2 Barista Skills certification from City & Guilds of London Institute and am open to new Head Barista opportunities.",
    ],
    // Put PDFs in public/assets/documents/ then set e.g. "assets/documents/umar-shabbir-cv.pdf"
    documents: [
      { label: "Download CV", file: "https://drive.google.com/uc?export=download&id=18cQwbDgdJ9qCZTlTd_hegVEWqXdUoq1D" },
      // "letter" opens a popup instead of downloading a file (text in coverLetter.js)
      { label: "Cover Letter", letter: coverLetter },
    ],
  },

  // A section appears (and its nav link activates) only when visible is true AND it has content.
  services: {
    visible: false,
    heading: "Services",
    // { name, description }
    items: [],
  },
  // Dropdown sections shown after About Me.
  // details: the text behind "Read More", one string per bullet point. Empty = "coming soon" note.
  experience: {
    visible: true,
    heading: "Experience.",
    open: false,
    items: [
      { company: "Alabbar Enterprises & ANOTHER - Abu Dhabi, United Arab Emirates", dates: "Jan 2026 – Present", logo: alabbar,
        roles: [{ title: "Head Barista", type: "Full Time", summary: "Led and supervised barista team to ensure consistent service quality and efficiency...", details: [
          "Maintained coffee standards through quality control and presentation excellence.",
          "Trained and developed staff on coffee expertise, service skills, and brand standards.",
          "Managed inventory and stock levels to reduce waste and ensure smooth operations.",
          "Enhanced customer satisfaction by delivering personalized service and resolving issues proactively.",
        ] }] },
      { company: "Wow Cup Café - Dubai, United Arab Emirates", dates: "Dec 2021 – Nov 2025", logo: wow,
        roles: [{ title: "Senior Barista", type: "Full Time", summary: "Welcomed and assisted customers with a friendly and positive attitude...", details: [
          "Prepared high-quality coffees and beverages according to company standards.",
          "Handled cash and POS transactions accurately and responsibly.",
          "Contributed to a 20% increase in company revenue through excellent service.",
          "Enhanced customer engagement by 30%, improving overall client.",
          "Delivered prompt and courteous service to ensure a smooth customer experience.",
          "Maintained strict cleanliness and hygiene standards, ensuring a safe and organized workspace.",
        ] }] },
      { company: "Gloria Jeans Coffees - Pakistan", dates: "Nov 2018 – Nov 2021", logo: gloria,
        roles: [
          { title: "Shift Manager Cum Barista", type: "Full Time", dates: "Dec 2019 - Nov 2021", summary: "Greet customers warmly and ensure a positive, welcoming experience...", details: [
          "Greet customers warmly and ensure a positive, welcoming experience.",
          "Train, guide, and support barista staff to maintain high service standards.",
          "Educate customers and recommending beverages based on preferences.",
          "Maintain shop cleanliness and hygiene to meet safety and quality standards.",
          "Prepare high-quality coffee and beverages with consistency and efficiency.",
          "Boosted customer retention by 20% through exceptional service and engagement.",
          "Increased overall sales by 25% by delivering improved service quality and customer satisfaction.",
        ] },
          { title: "Barista", type: "Full Time", dates: "Nov 2018 - Nov 2019", summary: "Opened and closed the coffee shop, ensuring all daily operations ran smoothly...", details: [
          "Opened and closed the coffee shop, ensuring all daily operations ran smoothly.",
          "Prepared high-quality coffees and beverages according to company standards.",
          "Boosted sales revenue by 30% through improved service and product consistency.",
          "Followed all company drink recipes and procedures to maintain product quality.",
          "Increased customer engagement by 20% through friendly service and quick response.",
        ] },
        ] },
      { company: "Red Lounge - Pakistan", dates: "July 2018 – Sep 2018",
        roles: [{ title: "Barista Internship", type: "Full Time", summary: "Greeted and assisted customers to ensure a friendly and positive café experience...", details: [
          "Greeted and assisted customers to ensure a friendly and positive café experience.",
          "Prepared coffee, beverages, and menu items according to company recipes and quality standards.",
          "Managed opening and closing procedures to maintain shop operational flow.",
          "Supported inventory checks and ingredient restocking to ensure daily operations.",
          "Maintained cleanliness and hygiene across the counter, equipment, and seating areas.",
        ] }] },
    ],
  },
  // To show a certificate: import its image at the top of this file, then add
  // certificate: thatImage and date: "Month Year" to the matching entry below.
  education: {
    visible: true,
    heading: "Education.",
    open: false,
    items: [
      { title: "Level 2 Award in Barista Skills", school: "City & Guilds of London Institute", date: "3 September 2018", certificate: certBarista },
      { title: "Introduction to Food and Health", school: "Stanford University (Coursera)", date: "7 March 2024", certificate: certStanford },
      { title: "Food & Beverage Management", school: "Università Bocconi (Coursera)", date: "7 March 2024", certificate: certBocconi },
    ],
  },
  portfolio: {
    visible: false,
    heading: "Portfolio",
    // { src, alt, caption, category, width, height } - your own photographs only
    items: [],
  },
  certifications: {
    visible: false,
    heading: "Certifications",
    // { name, institution, level, date, image, link }
    items: [],
  },
  skills: {
    visible: false,
    heading: "Skills",
    // { name, description, evidence }
    items: [],
  },
  contact: {
    visible: false,
    heading: "Let’s work together.",
    email: "", phone: "", whatsapp: "", location: "", availability: "", preferredLocations: "",
    // URL of a real form service (e.g. a Formspree endpoint). The form stays hidden while empty.
    formEndpoint: "",
  },
  footer: { visible: true, credit: { name: "Haider Ali", url: "https://www.linkedin.com/in/itshaiderali" } },
};
