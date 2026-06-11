import { images } from "./images";

export const siteConfig = {
  name: "TARANG Flavours",
  nameShort: "TARANG",
  tagline: "Eat healthy, live healthy, feel healthy!",
  since: 2022,
  phone: "+91 76609 14080",
  email: "hello@tarangflavours.com",
  whatsapp: "917660914080",
  instagram: "tarangflavours",
  address: "Union Bank Front, Padmarao Nagar, Secunderabad",
  hours: "Every Day · 6:00 AM – 11:00 AM",
  location: "Padmarao Nagar, Secunderabad",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Union+Bank+Padmarao+Nagar+Secunderabad&t=&z=16&ie=UTF8&iwloc=&output=embed",
  googleRating: 4.9,
  googleReviewCount: 127,
};

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${siteConfig.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#products" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export const heroSlides = [
  {
    src: images.hero1,
    alt: "Vibrant fresh tropical fruits",
    overlay: "from-green-600/80 via-orange-500/50 to-transparent",
  },
  {
    src: images.hero2,
    alt: "Colorful fruit bowl",
    overlay: "from-orange-600/75 via-yellow-500/45 to-transparent",
  },
  {
    src: images.hero3,
    alt: "Fresh fruit salad platter",
    overlay: "from-red-600/70 via-orange-500/50 to-transparent",
  },
  {
    src: images.hero4,
    alt: "Premium mixed fruit bowl",
    overlay: "from-yellow-500/70 via-green-600/55 to-transparent",
  },
];

export const promoSlides = [
  {
    badge: "🍊 Fresh Daily",
    title: "Farm-Fresh Fruit Bowls",
    subtitle: "Delivered every morning to your doorstep",
    color: "from-green-500 to-green-700",
  },
  {
    badge: "🔥 Bestseller",
    title: "Power Bowl — ₹2,499/mo",
    subtitle: "Subscribe monthly & save on daily deliveries",
    color: "from-orange-500 to-red-600",
  },
  {
    badge: "⭐ Since 2022",
    title: "100% Natural · No Preservatives",
    subtitle: "Hygienically prepared in Padmarao Nagar",
    color: "from-yellow-400 to-orange-500",
  },
  {
    badge: "🥗 Healthy Living",
    title: "Salads & Full Meal Bowls",
    subtitle: "Open daily 6 AM – 11 AM",
    color: "from-red-500 to-rose-600",
  },
];

export const products = [
  {
    id: "mini",
    name: "Mini Bowl",
    description: "Light, perfectly portioned seasonal fruit bowl.",
    priceLabel: "₹1,799/mo",
    image: images.miniBowl,
    accent: "border-green-500",
    bg: "bg-green/10",
  },
  {
    id: "power",
    name: "Power Bowl",
    description: "Exotic fruits, berries & nuts for active lifestyles.",
    priceLabel: "₹2,499/mo",
    image: images.powerBowl,
    accent: "border-orange-500",
    bg: "bg-orange/10",
  },
  {
    id: "full-meal",
    name: "Full Meal Bowl",
    description: "Hearty salad with veggies, proteins & dressings.",
    priceLabel: "₹2,999/mo",
    image: images.fullMealBowl,
    accent: "border-red-500",
    bg: "bg-red/10",
  },
  {
    id: "fruit-salad",
    name: "Fruit Salad",
    description: "Mango, melon, grapes, dragon fruit & berries.",
    priceLabel: "From ₹349",
    image: images.fruitSalad,
    accent: "border-yellow-500",
    bg: "bg-yellow/10",
  },
];

export const aboutPoints = [
  {
    emoji: "🌿",
    title: "Farm to Bowl",
    text: "We source the freshest seasonal fruits from local farms every single morning.",
  },
  {
    emoji: "🧼",
    title: "Hygienic Prep",
    text: "Prepared with care in our Padmarao Nagar kitchen following strict food safety standards.",
  },
  {
    emoji: "🚚",
    title: "Morning Delivery",
    text: "Subscribe monthly and receive fresh bowls between 6–11 AM at your doorstep.",
  },
  {
    emoji: "💚",
    title: "No Preservatives",
    text: "100% natural ingredients — no artificial colors, flavors, or preservatives ever.",
  },
];

export const googleReviews = [
  {
    id: 1,
    name: "Priya Sharma",
    date: "2 weeks ago",
    rating: 5,
    text: "Absolutely love TARANG Flavours! The Power Bowl is my daily breakfast. Fruits are always fresh and the delivery is punctual. Highly recommend!",
    avatar:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100",
  },
  {
    id: 2,
    name: "Rahul Mehta",
    date: "1 month ago",
    rating: 5,
    text: "Best fruit bowl service in Secunderabad. Great value with the monthly subscription. The team is very responsive on WhatsApp.",
    avatar:
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100",
  },
  {
    id: 3,
    name: "Ananya Reddy",
    date: "3 weeks ago",
    rating: 5,
    text: "My kids love the Mini Bowls! Clean, hygienic, and delicious. We visit the Padmarao Nagar shop every weekend too.",
    avatar:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100",
  },
  {
    id: 4,
    name: "Vikram Patel",
    date: "2 months ago",
    rating: 4,
    text: "Excellent quality fruits and salads. The Full Meal Bowl is filling and nutritious. Would give 5 stars if delivery extended to more areas.",
    avatar:
      "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100",
  },
];
