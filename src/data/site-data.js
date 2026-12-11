export const SITE = {
  name: "Abol Café & Kitchen",
  whatsapp: "251900000000",
  phone: "+251 900 000 000",
  email: "hello@abolcafe.example",
  address: "Bole Road, Addis Ababa",
  timeZone: "Africa/Addis_Ababa",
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

export const MENU_CATEGORIES = ["Coffee", "Breakfast", "Lunch", "Dinner", "Drinks", "Dessert", "Beans"];

// price is in ETB
export const MENU = [
  { category: "Coffee", name: "Macchiato", price: 80, text: "Double shot, silky foam", tags: ["Popular"] },
  { category: "Coffee", name: "ቡና Jebena Coffee", price: 120, text: "Traditional ceremony, popcorn on the side", tags: ["Chef's pick"] },
  { category: "Coffee", name: "Cappuccino", price: 110, text: "Velvety and balanced", tags: [] },
  { category: "Coffee", name: "Iced Spris", price: 140, text: "Coffee and tea, layered over ice", tags: ["New"] },
  { category: "Breakfast", name: "ፍርፍር Firfir", price: 220, text: "Spiced injera, egg or fasting style", tags: ["Fasting"] },
  { category: "Breakfast", name: "Chechebsa", price: 200, text: "Torn flatbread, honey and niter kibbeh", tags: ["Popular"] },
  { category: "Breakfast", name: "Avocado Toast", price: 260, text: "Sourdough, chili, soft egg", tags: ["Veg"] },
  { category: "Breakfast", name: "Pancake Stack", price: 240, text: "Banana and local honey", tags: ["Veg"] },
  { category: "Lunch", name: "በያይነቱ Beyaynetu", price: 320, text: "Mixed fasting platter on injera", tags: ["Fasting", "Popular"] },
  { category: "Lunch", name: "Chicken Panini", price: 290, text: "Pesto, cheese, fries", tags: [] },
  { category: "Lunch", name: "Quinoa Bowl", price: 310, text: "Roasted veg and tahini", tags: ["Veg"] },
  { category: "Dinner", name: "ጥብስ Shekla Tibs", price: 520, text: "Sizzling beef, rosemary, clay pot", tags: ["Chef's pick", "Spicy"] },
  { category: "Dinner", name: "ዶሮ ወጥ Doro Wot", price: 480, text: "Slow-cooked chicken, egg, berbere", tags: ["Spicy"] },
  { category: "Dinner", name: "Grilled Fish", price: 460, text: "Lake fish, lemon herb butter", tags: [] },
  { category: "Drinks", name: "Mango Juice", price: 150, text: "Fresh pressed", tags: [] },
  { category: "Drinks", name: "Spris Juice", price: 170, text: "Avocado, papaya, mango layers", tags: ["Popular"] },
  { category: "Dessert", name: "Tiramisu", price: 230, text: "Made with our house espresso", tags: ["Chef's pick"] },
  { category: "Dessert", name: "Honey Cake", price: 180, text: "Layered, soft, local honey", tags: [] },
  { category: "Beans", name: "Yirgacheffe 250g", price: 650, text: "Floral, citrus, light roast", tags: ["Take home"] },
  { category: "Beans", name: "Sidama 250g", price: 620, text: "Berry sweet, medium roast", tags: ["Take home"] },
];