export const studio = {
  name: "Studio Aino",
  line: "Your business deserves more than a website.",
  email: "kontakt@studioaino.hr",
};

export const chapters = [
  { id: "impression", index: "01", label: "First impression" },
  { id: "disconnect", index: "02", label: "The gap" },
  { id: "transform", index: "03", label: "Transformation" },
  { id: "design", index: "04", label: "Design" },
  { id: "build", index: "05", label: "Build" },
  { id: "screens", index: "06", label: "Every screen" },
  { id: "perform", index: "07", label: "Performance" },
  { id: "close", index: "08", label: "Begin" },
] as const;

export const services = [
  {
    name: "Website design and development",
    detail: "A site that looks like the business and works like a tool.",
  },
  {
    name: "Web applications",
    detail: "Practical products for the work your team repeats every week.",
  },
  {
    name: "Visual identity and graphic design",
    detail: "A system of type, color, and materials people recognize.",
  },
  {
    name: "Maintenance and optimization",
    detail: "Speed, care, and the small fixes that keep a site trustworthy.",
  },
  {
    name: "Content and marketing",
    detail: "Words, photography direction, and campaign visuals in one place.",
  },
];

export const projects = [
  {
    slug: "aino-ceramics",
    title: "Aino Ceramics",
    category: "Identity and web",
    summary:
      "A visual language and a live site for a studio of sculptural ceramics — product, story, and commission in one place.",
    role: "Visual direction, site design, and build.",
    href: "https://ainoceramics.com",
    linkLabel: "Open the live site",
  },
  {
    slug: "evidencija-szb",
    title: "Evidencija-SZB",
    category: "Product",
    summary:
      "A working record-keeping application for plant-protection use in agriculture. It shows the studio can design a tool, not only a brochure.",
    role: "Interface design and application development.",
    href: null,
    linkLabel: null,
  },
] as const;
