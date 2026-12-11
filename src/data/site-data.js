export const SITE = {
  name: "Abol Café & Kitchen",
  whatsapp: "12025550100",
  phone: "+1 (202) 555-0100",
  email: "hello@abolcafe.example",
  address: "Your Street, City, State",
  timeZone: "America/New_York", // change to the café's city
};

export const NAV_LINKS = [
  { href: "#day", label: "Day & Night" },
  { href: "#menu", label: "Menu" },
  { href: "#story", label: "Our Story" },
  { href: "#offers", label: "Offers" },
  { href: "#events", label: "Events" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

// 24-hour clock
export const HOURS = {
  weekday: { open: 7, close: 22 },
  weekend: { open: 8, close: 23 },
};

export const MARQUEE_ITEMS = [
  "Small-batch roasted",
  "Baked at sunrise",
  "Fasting & non-fasting",
  "Coffee ceremony daily",
  "Live music Fridays",
];

export const PROMO_CODES = { LUNCH15: 0.15, WELCOME10: 0.1 };

export const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

const item = (category, name, price, text, tag) => ({
  category,
  name,
  price,
  text,
  tags: tag ? [tag] : [],
});

// prices in USD
export const MENU = [
  item("Coffee", "Espresso", 3.5, "Double shot, dark chocolate and caramel.", "Classic"),
  item("Coffee", "Caffè Latte", 5.5, "Silky steamed milk, honey and vanilla notes.", "Popular"),
  item("Coffee", "Pour Over V60", 5, "Single-origin Yirgacheffe, bergamot and jasmine.", "Single origin"),
  item("Coffee", "Cold Brew", 5.5, "Steeped 18 hours, blackberry and brown sugar.", "House brew"),
  item("Bakery", "Butter Croissant", 4, "Laminated dough, baked at sunrise.", "Daily"),
  item("Bakery", "Banana Walnut Loaf", 4.5, "Spiced walnuts, caramelised banana.", "House special"),
  item("Bakery", "Chocolate Cookie", 3, "Dark cacao with sea salt."),
  item("Mains", "Special Kitfo ልዩ ክትፎ", 22, "Seasoned beef, kocho, ayib and gomen.", "Chef pick"),
  item("Mains", "Doro Wot ዶሮ ወጥ", 20, "Slow-cooked chicken stew, egg and injera.", "Traditional"),
  item("Mains", "Tibs ጥብስ", 21, "Sizzling beef, butter and rosemary.", "Traditional"),
  item("Mains", "Dulet ዱለት", 18, "Tripe, liver and lean beef, spiced."),
  item("Fasting", "Fasting Combo የፆም ኮምቦ", 18, "Shiro, misir wot, gomen, salad and injera.", "Vegan"),
  item("Fasting", "Shiro ሽሮ", 14, "Simmered chickpea stew, clay-pot style.", "Vegan"),
  item("Fasting", "Suf Fitfit ሱፍ ፍትፍት", 13, "Sunflower-seed fitfit, lemon and spice.", "Vegan"),
  item("Beans", "House Blend 250g", 16, "Chocolate and toasted nut, medium roast.", "Roastery"),
  item("Beans", "Yirgacheffe 250g", 20, "Floral single origin, bergamot and lemon.", "Single origin"),
  item("Beans", "Sidama 250g", 18, "Berry-forward natural process.", "Single origin"),
];

export const MENU_CATEGORIES = [...new Set(MENU.map((i) => i.category))];