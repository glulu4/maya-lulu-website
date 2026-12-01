// Everything you'd personalise lives here: name, copy, links and photos.
// Photos are Unsplash IDs (the part after "photo-" in an images.unsplash.com URL).
// To use your own images, drop them in /public and swap `unsplash(...)` for "/your-file.jpg".

export const unsplash = (id: string, width = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${width}&q=80&auto=format&fit=crop`;

export const site = {
  name: "Maya Lulu",
  monogram: "ML",
  tagline: "marketing portfolio",
  email: "hello@yourname.com",
  instagram: "@yourname",
  tiktok: "@yourname",
  resumeUrl: "/maya-lulu-resume.pdf",
  url: "https://maya-lulu-website.vercel.app",
};

/** Footer credit for the studio that built the site. */
export const credit = {
  href: "https://www.luluwebstudio.com",
  logo: "/images/Lulu-web-studio-clear.png",
  alt: "Website designed and developed by Lulu Web Studio",
};

export const nav = [
  { href: "#about", label: "about" },
  { href: "#work", label: "work" },
  { href: "#projects", label: "projects" },
  { href: "#contact", label: "contact" },
];

export const about = {
  front: "/maya-about-portrait.jpg",
  back: unsplash("1485968579580-b6d095142e6e", 600),
  paragraphs: [
    "Hi, I'm Maya!",
    "I'm a sophomore at Drexel University studying business administration with an interest in marketing. I've always been drawn to fashion and I'm curious why people connect with certain brands and keep coming back to them.",
    "From creating content at Ardent Credit Union to helping build a social media presence for the Drexel Real Estate Club and Chabad serving Drexel, I've been developing my skill set in digital marketing",
  ],
};

// Apps shown in the lid of the toolkit tin (ids match components/AppIcon.tsx)
export const toolkit = {
  apps: ["tiktok", "instagram", "canva", "capcut", "adobe", "hootsuite", "office", "claude"] as const,
};

export const workContent = {
  copy: "As a Content Marketing Intern at Ardent Credit Union, I film and edit videos, design graphics, and share content on social media. I enjoy finding ways to bring social media trends into our content while keeping it true to Ardent’s voice.",
  reels: [
    unsplash("1469334031218-e382a71b716b", 500),
    unsplash("1515372039744-b8f02a3ae446", 500),
    unsplash("1496747611176-843222e1e57c", 500),
  ],
};

export const scrapbook = {
  copy: "I create social media content for the Drexel Real Estate Club and Chabad Serving Drexel Girls Group. From designing flyers for upcoming events to editing and posting recaps, I give each piece a look that fits the organization and helps students see what’s happening on campus.",
  flyers: [
    { src: "/campus-0.jpg", title: "DUREC × Drexel Speaks" },
    { src: "/campus-12.jpg", title: "Alumni Speaker · Salvatore Dragone" },
    { src: "/campus-13.jpg", title: "Speaker Series · Barry Shikhvarg" },
    { src: "/campus-14.jpg", title: "DUREC Co-op Panel" },
    { src: "/campus-15.jpg", title: "From Rent to Mortgage" },
    { src: "/campus-16.jpg", title: "Girls Group · Hair Clip and Mezuzah Bedazzling" },
    { src: "/chabad-shabbat.jpg", title: "Girls Shabbat" },
  ],
};

export const projects = {
  magazine: {
    label: "custom 44 pg magazine",
    cover: unsplash("1534528741775-53994a69daeb", 600),
    coverTitle: "Muse",
    spread: [
      "1539109136881-3be0616acf4b",
      "1483985988355-763728e1935b",
      "1566174053879-31528523f8ae",
      "1550614000-4895a10e1bfd",
      "1485462537746-965f33f7f6a7",
      "1581044777550-4cfa60707c03",
    ].map((id) => unsplash(id, 300)),
    note: "Click here to view the full magazine.",
    href: "#",
  },
  invites: {
    label: "custom party invite + signage",
    photo: unsplash("1515372039744-b8f02a3ae446", 400),
  },
  print: {
    label: "custom couples print",
    photos: [
      "1517841905240-472988babdf9",
      "1494790108377-be9c29b29330",
      "1503342217505-b0a15ec3261c",
      "1544005313-94ddf0286df2",
    ].map((id) => unsplash(id, 240)),
  },
};

export const caseStudy = {
  group: unsplash("1550614000-4895a10e1bfd", 1000),
  filmstrip: [
    unsplash("1490481651871-ab68de25d43d", 300),
    unsplash("1558769132-cb1aea458c5e", 300),
    unsplash("1512436991641-6745cdb1723f", 300),
    unsplash("1551232864-3f0890e580d9", 300),
  ],
  frames: [
    { image: unsplash("1485462537746-965f33f7f6a7", 500), caption: "behind the scenes" },
    { image: unsplash("1581044777550-4cfa60707c03", 500), caption: "backstage edits" },
  ],
  stamp: ["city", "fashion", "week"],
  copy: "My first creative project was covering a local fashion week, where I captured looks, interviewed designers and turned it all into short-form content and an editorial recap. It taught me how to move fast, tell a story in seconds and make every frame count.",
};

export const moodboard = {
  tv: unsplash("1531746020798-e6953c6e8e04", 600),
  images: [
    unsplash("1529139574466-a303027c1d8b", 500),
    unsplash("1494790108377-be9c29b29330", 400),
    unsplash("1502823403499-6ccfcf4fb453", 500),
    unsplash("1525507119028-ed4c629a60a3", 400),
    unsplash("1503342217505-b0a15ec3261c", 500),
    unsplash("1488426862026-3ee34a7d66df", 400),
    unsplash("1500917293891-ef795e70e1f6", 500),
  ],
  words: ["cherry", "velvet", "lipstick", "after dark"],
};

export const runway = {
  title: "Spring / Summer Runway Report",
  looks: [
    "1515886657613-9f3515b0c78f",
    "1506629082955-511b1aa562c8",
    "1487222477894-8943e31ef7b2",
    "1516762689617-e1cffcef479d",
    "1507679799987-c73779587ccf",
    "1520975954732-35dd22299614",
    "1517365830460-955ce3ccd263",
    "1475180098004-ca77a66827be",
  ].map((id) => unsplash(id, 400)),
};

export const contact = {
  pile: [
    unsplash("1508214751196-bcfd4ca60f91", 300),
    unsplash("1488161628813-04466f872be2", 300),
    unsplash("1531746020798-e6953c6e8e04", 300),
  ],
  stamp: unsplash("1434389677669-e08b4cac3105", 200),
};
