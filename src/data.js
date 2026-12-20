import plumCakeImage from "../imgs/plum-cake-clean.jpg";
import walnutCakeImage from "../imgs/walnut-cake-clean.jpg";
import walnutSingleImage from "../imgs/walnut-cake-single-clean.jpg";

export const INSTAGRAM_URL = "https://www.instagram.com/carolinesbakehouse/";
export const INSTAGRAM_HANDLE = "@carolinesbakehouse";

export const HERO_MEDIA = {
  mainImage: plumCakeImage,
  mainAlt: "Rich Plum Cake studded with pecans and walnuts inside a festive red tin on burgundy velvet",
  peekImage: walnutSingleImage,
  peekAlt: "Walnut Cake topped with crunchy walnuts in a silver tin",
  storyImage: walnutSingleImage,
  storyAlt: "Close-up of Caroline's Bakehouse Walnut Cake enriched with kova and topped with walnuts",
};

export const MARQUEE_ITEMS = [
  "Small-batch festive bakes",
  "Rich Plum Cake",
  "Kova Walnut Cake",
  "300g & 500g tins",
  "Egg & eggless plum cake",
  "Made in Hyderabad",
  "Personal Instagram ordering",
];

export const PRODUCTS = [
  {
    id: "plum",
    number: "01",
    name: "Rich Plum Cake",
    short: "Plum Cake",
    tagline: "The Festive Classic",
    description:
      "Rich, moist plum cake packed with luscious dried fruits, topped with crunchy nuts, and warmed with festive spices for a deep, indulgent flavour.",
    notes: ["Dried fruits", "Warm spices", "Crunchy nuts", "Moist crumb"],
    meta: [
      { label: "Rum option", value: "With or without rum" },
      { label: "Dietary", value: "Egg & eggless" },
      { label: "Tin sizes", value: "300g & 500g" },
    ],
    image: plumCakeImage,
    alt: "Rich Plum Cake packed with nuts inside a red keepsake tin",
    aspect: "square-warm",
    accentNote: "Also available alcohol-free & eggless",
    hasRumOption: true,
    hasEggOption: true,
  },
  {
    id: "walnut",
    number: "02",
    name: "Walnut Cake",
    short: "Walnut Cake",
    tagline: "Kova & Walnut",
    description:
      "A soft, moist cake enriched with kova and generously packed with crunchy walnuts — offering creamy richness, delicate sweetness, and nutty warmth in every bite.",
    notes: ["Enriched with kova", "Crunchy walnuts", "Creamy richness", "Delicate sweetness"],
    meta: [
      { label: "Style", value: "Kova + walnuts" },
      { label: "Dietary", value: "Egg only" },
      { label: "Tin sizes", value: "300g & 500g" },
    ],
    image: walnutCakeImage,
    alt: "Two tins of Walnut Cake topped generously with walnuts on crimson velvet",
    aspect: "tall-warm",
    accentNote: "Comforting, soft & subtly sweet",
    hasRumOption: false,
    hasEggOption: false,
  },
];

export const CARE_NOTES = [
  {
    title: "Serve gently",
    text: "Bring your tin to room temperature before slicing so the crumb stays tender and every spice note opens up.",
  },
  {
    title: "Pair it cozy",
    text: "Lovely alongside hot filter coffee, spiced masala chai, or a quiet glass of warm milk late in the evening.",
  },
  {
    title: "Wrapped to share",
    text: "Baked in 300g and 500g tins that travel neatly — equally happy on your dining table or wrapped as a thoughtful gift.",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Pick your tin & preferences",
    text: "Choose Rich Plum Cake, Walnut Cake, or both — pick 300g or 500g, and tailor rum or eggless options for the plum cake.",
  },
  {
    number: "02",
    title: "Copy your DM note & say hello",
    text: "Use the cozy note builder above to prepare a quick, clear message, then open @carolinesbakehouse on Instagram and hit paste.",
  },
  {
    number: "03",
    title: "Confirm & enjoy",
    text: "We reply personally with current batch availability, pricing, and the easiest pickup or delivery details in Hyderabad.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Can I order an eggless cake?",
    answer:
      "Yes! The Rich Plum Cake is available both with egg and eggless. The Walnut Cake is baked with egg only to preserve its soft kova texture.",
  },
  {
    question: "Is the Rich Plum Cake available without rum?",
    answer:
      "Absolutely. You can choose Rich Plum Cake either with rum or without rum — both are richly spiced and packed with dried fruits and crunchy nuts.",
  },
  {
    question: "What tin sizes can I choose from?",
    answer:
      "Both the Rich Plum Cake and the Walnut Cake come in 300g and 500g tins — great whether you’re keeping one for home or gifting to someone dear.",
  },
  {
    question: "How do I check pricing, availability, and delivery?",
    answer:
      "Because bakes are made in small batches in Hyderabad, every order is confirmed directly through Instagram DM at @carolinesbakehouse. Just send a quick note with the cake and tin size you’re eyeing!",
  },
  {
    question: "Are there nuts in these cakes?",
    answer:
      "Yes — both the Rich Plum Cake and the Walnut Cake contain generous nuts. Feel free to mention any allergies or preferences when you message us on Instagram.",
  },
];
