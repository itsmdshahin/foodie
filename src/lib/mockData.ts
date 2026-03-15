export type Category = {
  id: string;
  name: string;
  emoji: string;
  slug: string;
  itemCount: number;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  categorySlug: string;
  image: string;
  available: boolean;
  popular: boolean;
  tags: string[];
  prepTime: string;
  calories: number;
  rating: number;
  reviewCount: number;
};

export type CartItem = {
  menuItem: MenuItem;
  quantity: number;
};

export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  status: 'Pending' | 'Preparing' | 'Ready' | 'Completed';
  placedAt: string;
  estimatedTime: string;
};

export const CATEGORIES: Category[] = [
{ id: 'all', name: 'All Items', emoji: '🍽️', slug: 'all', itemCount: 24 },
{ id: 'burgers', name: 'Burgers', emoji: '🍔', slug: 'burgers', itemCount: 6 },
{ id: 'pizza', name: 'Pizza', emoji: '🍕', slug: 'pizza', itemCount: 5 },
{ id: 'salads', name: 'Salads', emoji: '🥗', slug: 'salads', itemCount: 4 },
{ id: 'pasta', name: 'Pasta', emoji: '🍝', slug: 'pasta', itemCount: 4 },
{ id: 'drinks', name: 'Drinks', emoji: '🥤', slug: 'drinks', itemCount: 5 },
{ id: 'desserts', name: 'Desserts', emoji: '🍰', slug: 'desserts', itemCount: 4 }];


// Using Unsplash food images with reliable URLs
export const MENU_ITEMS: MenuItem[] = [
{
  id: 'm1',
  name: 'Classic Smash Burger',
  description: 'Two smashed beef patties with American cheese, caramelized onions, pickles, and our house sauce on a brioche bun. Crispy edges, juicy center.',
  price: 14.90,
  originalPrice: 17.50,
  category: 'Burgers',
  categorySlug: 'burgers',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_115ac9fe5-1772550917596.png",
  available: true,
  popular: true,
  tags: ['Bestseller', 'Contains Gluten'],
  prepTime: '12–15 min',
  calories: 720,
  rating: 4.8,
  reviewCount: 342
},
{
  id: 'm2',
  name: 'BBQ Bacon Stack',
  description: 'Triple-stacked beef patty with crispy bacon, aged cheddar, BBQ sauce, fried onion rings, and jalapeños. Not for the faint-hearted.',
  price: 17.50,
  category: 'Burgers',
  categorySlug: 'burgers',
  image: "https://images.unsplash.com/photo-1734774204115-941fb31c25c8",
  available: true,
  popular: true,
  tags: ['Spicy', 'Contains Gluten'],
  prepTime: '15–18 min',
  calories: 960,
  rating: 4.7,
  reviewCount: 218
},
{
  id: 'm3',
  name: 'Mushroom Swiss Burger',
  description: 'Grass-fed beef patty topped with sautéed cremini mushrooms, Swiss cheese, garlic aioli, and fresh arugula on a toasted sesame bun.',
  price: 15.90,
  category: 'Burgers',
  categorySlug: 'burgers',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1033ecb0c-1767642540095.png",
  available: false,
  popular: false,
  tags: ['Contains Gluten'],
  prepTime: '12–15 min',
  calories: 680,
  rating: 4.5,
  reviewCount: 97
},
{
  id: 'm4',
  name: 'Margherita Classica',
  description: 'San Marzano tomato base, fresh buffalo mozzarella, hand-torn basil, and a drizzle of extra-virgin olive oil. Stone-fired in 90 seconds.',
  price: 13.50,
  category: 'Pizza',
  categorySlug: 'pizza',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b0c9f610-1773116263609.png",
  available: true,
  popular: true,
  tags: ['Vegetarian', 'Contains Gluten'],
  prepTime: '10–12 min',
  calories: 580,
  rating: 4.9,
  reviewCount: 511
},
{
  id: 'm5',
  name: 'Truffle Funghi Pizza',
  description: 'White cream base with mixed wild mushrooms, truffle oil, fontina cheese, caramelized shallots, and fresh thyme. An earthy indulgence.',
  price: 16.90,
  category: 'Pizza',
  categorySlug: 'pizza',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_12d6d8430-1773184193073.png",
  available: true,
  popular: true,
  tags: ['Vegetarian', 'Contains Gluten'],
  prepTime: '12–14 min',
  calories: 640,
  rating: 4.8,
  reviewCount: 284
},
{
  id: 'm6',
  name: 'Spicy Diavola',
  description: "Tomato base with spicy Calabrian salami, roasted red peppers, black olives, mozzarella, and fresh chili. A fiery classic from southern Italy.",
  price: 15.50,
  category: 'Pizza',
  categorySlug: 'pizza',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_12216119e-1773184191603.png",
  available: true,
  popular: false,
  tags: ['Spicy', 'Contains Gluten'],
  prepTime: '12–14 min',
  calories: 620,
  rating: 4.6,
  reviewCount: 163
},
{
  id: 'm7',
  name: 'Caesar Royale Salad',
  description: 'Crisp romaine hearts, shaved parmesan, house-made anchovy Caesar dressing, sourdough croutons, and a soft-boiled egg. Elegant and satisfying.',
  price: 11.90,
  category: 'Salads',
  categorySlug: 'salads',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_17b8b620e-1773184189532.png",
  available: true,
  popular: false,
  tags: ['Contains Gluten', 'Contains Egg'],
  prepTime: '6–8 min',
  calories: 380,
  rating: 4.4,
  reviewCount: 128
},
{
  id: 'm8',
  name: 'Harvest Grain Bowl',
  description: 'Farro, roasted sweet potato, pickled red cabbage, avocado, edamame, toasted pepitas, and a miso-ginger dressing. Nourishing and vibrant.',
  price: 13.90,
  category: 'Salads',
  categorySlug: 'salads',
  image: "https://images.unsplash.com/photo-1661113029860-8da3c4d34445",
  available: true,
  popular: true,
  tags: ['Vegan', 'Gluten-Free'],
  prepTime: '7–9 min',
  calories: 420,
  rating: 4.7,
  reviewCount: 196
},
{
  id: 'm9',
  name: 'Cacio e Pepe',
  description: 'Tonnarelli pasta tossed in a silky emulsion of Pecorino Romano, Parmigiano-Reggiano, and freshly cracked black pepper. A Roman masterpiece.',
  price: 14.50,
  category: 'Pasta',
  categorySlug: 'pasta',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e719871b-1773184192535.png",
  available: true,
  popular: true,
  tags: ['Vegetarian', 'Contains Gluten'],
  prepTime: '14–16 min',
  calories: 560,
  rating: 4.9,
  reviewCount: 402
},
{
  id: 'm10',
  name: 'Spicy Arrabbiata',
  description: 'Rigatoni in a bold tomato sauce with garlic, dried Calabrian chili, and fresh parsley. Finished with aged ricotta salata. Simple. Perfect.',
  price: 12.90,
  category: 'Pasta',
  categorySlug: 'pasta',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e719871b-1773184192535.png",
  available: true,
  popular: false,
  tags: ['Vegan', 'Spicy', 'Contains Gluten'],
  prepTime: '14–16 min',
  calories: 490,
  rating: 4.5,
  reviewCount: 147
},
{
  id: 'm11',
  name: 'Watermelon Mint Cooler',
  description: 'Fresh-pressed watermelon juice with muddled mint, a squeeze of lime, and sparkling water. Zero added sugar. Refreshingly light.',
  price: 5.50,
  category: 'Drinks',
  categorySlug: 'drinks',
  image: "https://images.unsplash.com/photo-1534778278219-0d8f01ad8aef",
  available: true,
  popular: true,
  tags: ['Vegan', 'Gluten-Free', 'No Added Sugar'],
  prepTime: '3–4 min',
  calories: 80,
  rating: 4.8,
  reviewCount: 89
},
{
  id: 'm12',
  name: 'Salted Caramel Latte',
  description: 'Double-shot espresso with steamed oat milk, house-made salted caramel syrup, and a dusting of fleur de sel. Available hot or iced.',
  price: 6.50,
  category: 'Drinks',
  categorySlug: 'drinks',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1798af43f-1773327272213.png",
  available: true,
  popular: false,
  tags: ['Contains Dairy Option'],
  prepTime: '4–5 min',
  calories: 190,
  rating: 4.6,
  reviewCount: 73
},
{
  id: 'm13',
  name: 'Burnt Basque Cheesecake',
  description: 'Deeply caramelized exterior, molten cream cheese center, served with a drizzle of honey and fresh seasonal berries. Serves one.',
  price: 8.90,
  category: 'Desserts',
  categorySlug: 'desserts',
  image: "https://images.unsplash.com/photo-1730311822771-b0e55338cfdd",
  available: true,
  popular: true,
  tags: ['Vegetarian', 'Contains Egg', 'Contains Dairy'],
  prepTime: '3–4 min',
  calories: 480,
  rating: 4.9,
  reviewCount: 267
},
{
  id: 'm14',
  name: 'Warm Chocolate Fondant',
  description: 'Rich dark chocolate shell with a flowing 70% Valrhona ganache center, served with vanilla bean ice cream and cocoa tuile.',
  price: 9.90,
  originalPrice: 11.50,
  category: 'Desserts',
  categorySlug: 'desserts',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_14463c47e-1773327269142.png",
  available: true,
  popular: true,
  tags: ['Vegetarian', 'Contains Gluten', 'Contains Dairy'],
  prepTime: '8–10 min',
  calories: 620,
  rating: 4.8,
  reviewCount: 198
},
{
  id: 'm15',
  name: 'Chicken Tikka Burger',
  description: 'Tandoori-marinated chicken thigh, mango chutney, cucumber raita, pickled red onion, and fresh coriander in a charcoal bun. Bold flavors.',
  price: 13.90,
  category: 'Burgers',
  categorySlug: 'burgers',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_144ed8e17-1772703873993.png",
  available: true,
  popular: false,
  tags: ['Contains Gluten', 'Contains Dairy'],
  prepTime: '13–16 min',
  calories: 610,
  rating: 4.6,
  reviewCount: 112
},
{
  id: 'm16',
  name: 'Pesto Genovese Pasta',
  description: 'Trofie pasta with classic Genovese basil pesto, green beans, waxy potatoes, and a generous shaving of aged Parmesan.',
  price: 13.50,
  category: 'Pasta',
  categorySlug: 'pasta',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1de8dbd68-1772259881053.png",
  available: false,
  popular: false,
  tags: ['Vegetarian', 'Contains Gluten', 'Contains Nuts'],
  prepTime: '14–16 min',
  calories: 510,
  rating: 4.5,
  reviewCount: 88
}];


export const POPULAR_ITEMS = MENU_ITEMS.filter((item) => item.popular && item.available).slice(0, 4);

export const getRelatedItems = (item: MenuItem, count = 4): MenuItem[] => {
  return MENU_ITEMS.
  filter((m) => m.categorySlug === item.categorySlug && m.id !== item.id).
  slice(0, count);
};

export const getItemById = (id: string): MenuItem | undefined => {
  return MENU_ITEMS.find((m) => m.id === id);
};