export type Service = {
  title: string;
  price: string;
  duration: string;
  description: string;
  highlights: string[];
  bestFor: string;
};

export const services: Service[] = [
  {
    title: "Classic Haircut",
    price: "$58",
    duration: "45 min",
    description: "A tailored scissor or clipper cut shaped around your hair texture, growth pattern, and how you actually style it.",
    highlights: ["Shape consultation", "Scissor or clipper work", "Styled finish"],
    bestFor: "Clean monthly upkeep",
  },
  {
    title: "Skin Fade",
    price: "$68",
    duration: "50 min",
    description: "A close fade with controlled transitions, natural weight on top, and edges that stay sharp without looking overdrawn.",
    highlights: ["Zero or foil finish", "Natural blend", "Hot lather neck shave"],
    bestFor: "Sharp weekly look",
  },
  {
    title: "Beard Trim",
    price: "$36",
    duration: "25 min",
    description: "Balanced beard shaping with clipper work, shear refinement, and clean razor lines that match your face.",
    highlights: ["Shape mapping", "Razor detail", "Conditioning finish"],
    bestFor: "Beard reset",
  },
  {
    title: "Hot Towel Shave",
    price: "$52",
    duration: "40 min",
    description: "A slow straight-razor shave with hot towels, rich lather, and aftercare that leaves the skin calm.",
    highlights: ["Steam towels", "Straight razor", "Cooling aftercare"],
    bestFor: "Closest finish",
  },
  {
    title: "Haircut & Beard Combo",
    price: "$92",
    duration: "75 min",
    description: "The full chair: tailored haircut, beard sculpting, razor detailing, and styling in one composed appointment.",
    highlights: ["Tailored cut", "Beard sculpt", "Razor finish"],
    bestFor: "Signature reset",
  },
  {
    title: "Kids Haircut",
    price: "$42",
    duration: "30 min",
    description: "A patient, clean haircut for young clients ages 12 and under, finished neatly without rushing the process.",
    highlights: ["Ages 12 and under", "Calm pace", "Easy styling"],
    bestFor: "Ages 12 and under",
  },
];
