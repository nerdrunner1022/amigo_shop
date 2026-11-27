export type MenuCategoryId =
  | "all"
  | "sandwiches"
  | "mains"
  | "coffee"
  | "desserts";

export type MenuItem = {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, "all">;
  description: string;
  tags: string[];
  badge?: string;
  image?: string;
};

export type FeaturedPlate = {
  id: string;
  title: string;
  subtitle: string;
  caption: string;
  tag: string;
  image: string;
  alt: string;
  span?: "tall" | "wide" | "standard";
};

export type GuestReview = {
  quote: string;
  author: string;
  rating: string;
  highlight: string;
  source: string;
};

export const CAFE_INFO = {
  name: "Amigo’s Cafe",
  shortName: "AMIGO’S",
  handle: "@amigos_trinco",
  tagline: "Good Coffee • Great Food • Good Times",
  subtitle: "Your everyday coffee stop in Trincomalee",
  addressLine1: "280 Main St, Trincomalee 31000",
  addressLine2: "Sri Lanka · Plus Code H6JH+85",
  phoneDisplay: "077 838 2367",
  phoneHref: "tel:+94778382367",
  hours: "Open Daily · 11:00 AM – 11:00 PM",
  hoursShort: "11 AM – 11 PM Daily",
  rating: "5.0",
  reviewCount: 65,
  typicalSpend: "Rs 1,000 – 4,000 avg. per guest",
  prepNote: "Cooked fresh to order (~20–25 min)",
  instagramUrl:
    "https://www.instagram.com/amigos_trinco?evlk=MW80cGt1cWcwNXQ5eA%3D%3D",
  mapsUrl: "https://maps.app.goo.gl/rHjfXxtSrNeRJoSu8",
  services: ["Dine-In", "Takeaway", "Local Delivery", "Free Parking"],
} as const;

export const HERO_IMAGE = "/images/hero-cafe.jpg";

export const FEATURED_PLATES: FeaturedPlate[] = [
  {
    id: "devilled-sandwich",
    title: "Devilled Chicken Sandwich",
    subtitle: "Toasted · Melted Cheese · House Chips",
    caption:
      "Spicy Trinco-style devilled chicken layered with melted cheese, crisp lettuce, and tomato — served hot with golden potato chips.",
    tag: "Most Loved",
    image: "/images/devilled-sandwich.jpg",
    alt: "Devilled Chicken Sandwich on a matte black ceramic plate over a woven rattan placemat",
    span: "tall",
  },
  {
    id: "spanish-latte",
    title: "Iced Spanish Latte & Choco Avalanche",
    subtitle: "Espresso Cascade · Condensed Milk · Cocoa",
    caption:
      "Silky layered Spanish latte over ice and our signature chocolate-crowned Choco Avalanche frappe.",
    tag: "Coffee Bar",
    image: "/images/spanish-latte.jpg",
    alt: "Tall fluted glass of layered iced Spanish Latte beside a Choco Avalanche frappe on dark concrete",
    span: "standard",
  },
  {
    id: "alfredo-shakshuka",
    title: "Creamy Alfredo & Skillet Shakshuka",
    subtitle: "Comfort Pasta · Spiced Eggs · Garlic Bread",
    caption:
      "Velvety Alfredo chicken pasta alongside bubbling skillet shakshuka with toasted garlic bread for sharing.",
    tag: "Kitchen Craft",
    image: "/images/alfredo-shakshuka.jpg",
    alt: "Creamy Alfredo chicken pasta and sizzling skillet shakshuka with toasted garlic bread on woven rattan",
    span: "standard",
  },
  {
    id: "passion-mojito",
    title: "Passion Mojito & Mango Smoothie",
    subtitle: "Fresh Fruit · Crushed Mint · Trinco Sun",
    caption:
      "Vibrant passionfruit mojitos and thick tropical mango smoothies built to cool down warm Main Street afternoons.",
    tag: "Coolers",
    image: "/images/passion-mojito.jpg",
    alt: "Passion Mojito with fresh mint and golden Mango Smoothie on a dark cafe bar counter",
    span: "standard",
  },
  {
    id: "brownie-bliss",
    title: "Brownie Bliss",
    subtitle: "Warm Fudge Brownie · Vanilla Bean · Nuts",
    caption:
      "Rich dark chocolate brownie served warm with vanilla ice cream, roasted nuts, and fresh mint.",
    tag: "Sweet Finish",
    image: "/images/brownie-bliss.jpg",
    alt: "Warm chocolate Brownie Bliss topped with vanilla ice cream and mint on matte black stoneware",
    span: "standard",
  },
];

export const MENU_CATEGORIES: {
  id: MenuCategoryId;
  label: string;
  summary: string;
}[] = [
  {
    id: "all",
    label: "All Favorites",
    summary: "Signature plates, coffee bar pours, and sweets",
  },
  {
    id: "sandwiches",
    label: "Sandwiches & Burgers",
    summary: "Toasted paninis, wraps, croissants & crispy burgers",
  },
  {
    id: "mains",
    label: "Mains & Bowls",
    summary: "Creamy pastas, sizzling skillets, salads & loaded fries",
  },
  {
    id: "coffee",
    label: "Coffee & Coolers",
    summary: "Iced lattes, frappes, tropical smoothies & lemonades",
  },
  {
    id: "desserts",
    label: "Sweet Finishes",
    summary: "Warm brownies, affogatos & freshly baked croissants",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "devilled-chicken-sandwich",
    name: "Devilled Chicken Sandwich",
    category: "sandwiches",
    description:
      "Fiery Sri Lankan devilled chicken, melted cheese, lettuce, and tomato on toasted bread with crispy chips.",
    tags: ["House Favorite", "Spicy"],
    badge: "Top Ordered",
    image: "/images/devilled-sandwich.jpg",
  },
  {
    id: "pesto-chicken-panini",
    name: "Pesto Chicken Panini",
    category: "sandwiches",
    description:
      "Herb-roasted chicken pressed with basil pesto and melted mozzarella, paired with seasoned potato chips.",
    tags: ["Grilled", "Savory"],
  },
  {
    id: "crispy-chicken-wrap",
    name: "Crispy Chicken Tortilla Wrap",
    category: "sandwiches",
    description:
      "Golden-fried chicken strips rolled in a warm tortilla with crunchy slaw, house sauce, and fries.",
    tags: ["House Favorite", "Crunchy"],
  },
  {
    id: "crispy-chicken-burger",
    name: "Crispy Chicken Burger",
    category: "sandwiches",
    description:
      "Crunchy buttermilk-style chicken fillet stacked with cheddar, greens, and house dressing with golden chips.",
    tags: ["Classic", "Hearty"],
  },
  {
    id: "mushroom-burger",
    name: "Savory Mushroom Burger",
    category: "sandwiches",
    description:
      "Juicy grilled patty or veg-friendly mushroom melt finished with caramelized onions and warm melted cheese.",
    tags: ["Vegetarian Option"],
  },
  {
    id: "croissant-sandwich",
    name: "Flaky Croissant Sandwich",
    category: "sandwiches",
    description:
      "Warm butter croissant filled with sliced savoury meat, creamy cheese, and crisp garden greens.",
    tags: ["All Day"],
  },
  {
    id: "creamy-alfredo-pasta",
    name: "Creamy Alfredo Chicken Pasta",
    category: "mains",
    description:
      "Tender fettuccine tossed in velvety garlic parmesan cream sauce with seared chicken and cracked pepper.",
    tags: ["House Favorite", "Comfort"],
    badge: "Chef’s Pick",
    image: "/images/alfredo-shakshuka.jpg",
  },
  {
    id: "spaghetti-aglio-e-olio",
    name: "Spaghetti Aglio e Olio",
    category: "mains",
    description:
      "Classic olive oil, golden toasted garlic, chili flakes, and herbs tossed al dente with parmesan.",
    tags: ["Light", "Vegetarian"],
  },
  {
    id: "sizzling-shakshuka",
    name: "Sizzling Skillet Shakshuka",
    category: "mains",
    description:
      "Spiced tomato-pepper simmer topped with soft-set eggs and served bubbling with toasted garlic bread.",
    tags: ["All Day", "Shareable"],
  },
  {
    id: "chicken-loaded-fries",
    name: "Chicken Loaded Fries",
    category: "mains",
    description:
      "Crisp golden fries piled high with spiced chicken bites, warm cheese drizzle, and house sauces.",
    tags: ["Shareable", "Crowd Pleaser"],
  },
  {
    id: "grilled-chicken-salad",
    name: "Chargrilled Chicken Salad",
    category: "mains",
    description:
      "Smoky grilled chicken sliced over crisp greens, garden vegetables, and a zesty house vinaigrette.",
    tags: ["Fresh", "High Protein"],
  },
  {
    id: "iced-spanish-latte",
    name: "Iced Spanish Latte",
    category: "coffee",
    description:
      "Rich double-shot espresso poured over chilled milk and sweet condensed cream in a fluted glass.",
    tags: ["Iced", "Signature"],
    badge: "Bar Favorite",
    image: "/images/spanish-latte.jpg",
  },
  {
    id: "choco-avalanche",
    name: "Choco Avalanche",
    category: "coffee",
    description:
      "Thick cold-blended chocolate espresso topped with whipped cream, cocoa dust, and a crisp wafer bar.",
    tags: ["Iced", "Indulgent"],
  },
  {
    id: "classic-cappuccino",
    name: "Velvet Cappuccino",
    category: "coffee",
    description:
      "Freshly pulled espresso balanced with textured micro-foam, served warm with café cookies.",
    tags: ["Hot", "Everyday"],
  },
  {
    id: "caramel-frappuccino",
    name: "Cookie & Caramel Frappuccino",
    category: "coffee",
    description:
      "Ice-blended espresso finished with salted caramel ribbons and crunchy cookie crumble.",
    tags: ["Iced", "Blended"],
  },
  {
    id: "passion-mojito",
    name: "Passionfruit Mojito & Lemonades",
    category: "coffee",
    description:
      "Fresh passionfruit pulp, lime, and crushed mint over sparkling ice — alongside Mango & Passion Lemonades.",
    tags: ["Tropical", "Zero-Proof"],
    image: "/images/passion-mojito.jpg",
  },
  {
    id: "mango-smoothie",
    name: "Golden Mango Smoothie",
    category: "coffee",
    description:
      "Chilled sun-ripened mango blended thick and smooth for Trincomalee’s coastal afternoons.",
    tags: ["Fresh Fruit", "Chilled"],
  },
  {
    id: "brownie-bliss",
    name: "Brownie Bliss",
    category: "desserts",
    description:
      "Warm fudgy chocolate brownie crowned with vanilla bean ice cream, toasted nuts, and fresh mint.",
    tags: ["Must Try", "Warm & Cold"],
    badge: "Guest Favorite",
    image: "/images/brownie-bliss.jpg",
  },
  {
    id: "classic-affogato",
    name: "Espresso Affogato",
    category: "desserts",
    description:
      "Cold creamy vanilla gelato drowned table-side in a hot, freshly pulled espresso shot.",
    tags: ["Coffee Dessert"],
  },
  {
    id: "butter-croissant",
    name: "Warm Butter Croissant",
    category: "desserts",
    description:
      "Golden laminated pastry baked crisp outside and tender inside — ideal beside a morning cappuccino.",
    tags: ["Bakery", "All Day"],
  },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    quote:
      "Best food I’ve had in Sri Lanka so far! And the service is amazing — the brownie dessert is an absolute must try.",
    author: "Marya Salah",
    rating: "5.0 ★",
    highlight: "Brownie Bliss & Service",
    source: "Google Maps Review",
  },
  {
    quote:
      "Beyond our expectations — every dish was full of flavour. A cozy place with amazing food and super welcoming vibes.",
    author: "Pavishali Vadivel",
    rating: "5.0 ★",
    highlight: "Flavour & Cozy Atmosphere",
    source: "Google Maps Review",
  },
  {
    quote:
      "The Devilled Chicken Sandwich, Mango Smoothie, and Passion Mojito hit the spot every time. Friendly and attentive staff.",
    author: "Dilukshan Sothyrajah",
    rating: "5.0 ★",
    highlight: "Devilled Sandwich & Coolers",
    source: "Google Maps Review",
  },
  {
    quote:
      "One of the calmest and most serene places in Trinco — quiet and easy to talk, with great Crispy Chicken Wraps and Mushroom Burgers.",
    author: "Mehala Thanda",
    rating: "5.0 ★",
    highlight: "Serene Vibe & Wraps",
    source: "Google Maps Review",
  },
];

export const IG_HIGHLIGHTS = [
  { title: "Mains", count: "Pastas & Skillets" },
  { title: "All day", count: "Wraps & Paninis" },
  { title: "DELIVERY !!!", count: "Trinco Town" },
  { title: "Mi Amigo’s", count: "Community" },
];
