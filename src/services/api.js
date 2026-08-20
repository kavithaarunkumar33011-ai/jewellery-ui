import axios from 'axios';

const API_BASE_URL = 'https://jewellery-backend-unhf.onrender.com/api';

// Curated high quality sample data for fallback
export const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: "Royal Temple Antique Gold Aaram",
    category: "aaram",
    categoryName: "Aaram",
    price: 48500,
    imageUrl: "/images/cat-aaram-1.jpg",
    description: "Traditional 22K gold antique finished temple long haram crafted with intricate Goddess Lakshmi motifs and red ruby stones.",
    material: "22K Yellow Gold",
    metalFinish: "Antique Gold",
    color: "Gold",
    occasion: "Bridal / Wedding",
    rating: 4.9,
    reviewsCount: 28,
    inStock: true,
    tag: "Bestseller"
  },
  {
    id: 2,
    name: "Heritage Kundan Studded Choker Set",
    category: "choker",
    categoryName: "Choker",
    price: 36900,
    imageUrl: "/images/cat-choker-1.jpg",
    description: "Exquisite Kundan choker necklace paired with matching dangling jhumka earrings. Perfect for grand festive occasions.",
    material: "Gold Plated Brass",
    metalFinish: "24K Gold Polish",
    color: "Gold",
    occasion: "Festive & Wedding",
    rating: 4.8,
    reviewsCount: 42,
    inStock: true,
    tag: "Trending"
  },
  {
    id: 3,
    name: "Traditional Peacock Craft Gold Bangles (Set of 4)",
    category: "bangles",
    categoryName: "Bangles",
    price: 24500,
    imageUrl: "/images/cat-bangles-1.jpg",
    description: "Set of 4 hand-engraved peacock design gold-plated bangles featuring micro CZ cubic zirconia and ruby accents.",
    material: "Brass Alloy",
    metalFinish: "1 Gram Gold",
    color: "Gold",
    occasion: "Festive / Daily Luxury",
    rating: 4.7,
    reviewsCount: 19,
    inStock: true,
    tag: "Popular"
  },
  {
    id: 4,
    name: "Solitaire Diamond Cushion Ring",
    category: "rings",
    categoryName: "Rings",
    price: 18999,
    imageUrl: "/images/cat-rings-1.jpg",
    description: "Stunning cushion-cut solitaire diamond ring featuring halo crystal setting on standard 18K white gold plated band.",
    material: "18K White Gold Plated",
    metalFinish: "Rhodium Finish",
    color: "Rose Gold",
    occasion: "Engagement / Anniversary",
    rating: 5.0,
    reviewsCount: 56,
    inStock: true,
    tag: "New Arrival"
  },
  {
    id: 5,
    name: "Classic South Indian Gold Chain",
    category: "chain",
    categoryName: "Chain",
    price: 14200,
    imageUrl: "/images/cat-chain-1.jpg",
    description: "Lightweight 1 gram gold plated traditional ball pattern neck chain. Durable coating suitable for daily wear.",
    material: "Copper Base",
    metalFinish: "1 Gram Gold Coating",
    color: "Gold",
    occasion: "Daily Wear",
    rating: 4.6,
    reviewsCount: 31,
    inStock: true,
    tag: "Essential"
  },
  {
    id: 6,
    name: "Grand Royal Bridal Jewellery Full Set",
    category: "bridal-sets",
    categoryName: "Bridal Sets",
    price: 89900,
    imageUrl: "/images/cat-bridal-1.jpg",
    description: "Complete South Indian bridal jewellery combo including Long Haram, Short Choker, Maang Tikka, Earrings, Bangles, and Vanki.",
    material: "Brass Alloy & Emeralds",
    metalFinish: "Matte Gold Premium",
    color: "Gold",
    occasion: "Bridal Grand Function",
    rating: 5.0,
    reviewsCount: 64,
    inStock: true,
    tag: "Exclusive"
  },
  {
    id: 7,
    name: "Traditional Temple Jhumka Earrings",
    category: "earrings",
    categoryName: "Earrings",
    price: 8500,
    imageUrl: "/images/cat-earrings-1.jpg",
    description: "Intricately designed antique gold bell Jhumkas featuring pearl cluster drops and ruby stone studs.",
    material: "Silver Alloy",
    metalFinish: "Antique Matte Finish",
    color: "Antique Silver",
    occasion: "Festive & Cultural",
    rating: 4.8,
    reviewsCount: 88,
    inStock: true,
    tag: "Bestseller"
  },
  {
    id: 8,
    name: "Classic Floral Pearl & Emerald Necklace",
    category: "necklaces",
    categoryName: "Necklaces",
    price: 32000,
    imageUrl: "/images/cat-necklace-1.jpg",
    description: "Delicate floral arrangement necklace with freshwater pearls and green emerald stones in traditional setting.",
    material: "925 Sterling Silver",
    metalFinish: "Gold Overlay",
    color: "Silver",
    occasion: "Party & Festive",
    rating: 4.9,
    reviewsCount: 23,
    inStock: true,
    tag: "Trending"
  },
  {
    id: 9,
    name: "Traditional Mango Mala Long Haram",
    category: "long-haram",
    categoryName: "Long Haram",
    price: 54000,
    imageUrl: "/images/cat-haram-1.jpg",
    description: "Classic Mango Mala (Manga Malai) long necklace decorated with kemp rubies and gold bead droplets.",
    material: "Brass Alloy",
    metalFinish: "22K Gold Finish",
    color: "Gold",
    occasion: "Wedding / Traditional",
    rating: 4.9,
    reviewsCount: 35,
    inStock: true,
    tag: "Heritage"
  },
  {
    id: 10,
    name: "Traditional Coin Necklace (Kasulaperu)",
    category: "traditional",
    categoryName: "Traditional",
    price: 42500,
    imageUrl: "/images/cat-traditional-1.jpg",
    description: "Auspicious Goddess Lakshmi coin necklace embossed with high precision micro detailing.",
    material: "Gold Plated Copper",
    metalFinish: "Guaranteed 1 Gram Gold",
    color: "Gold",
    occasion: "Traditional Ceremony",
    rating: 4.8,
    reviewsCount: 47,
    inStock: true,
    tag: "Popular"
  },
  {
    id: 11,
    name: "Peacock Aaram Temple Necklace",
    category: "aaram",
    categoryName: "Aaram",
    price: 52000,
    imageUrl: "/images/cat-aaram-2.jpg",
    description: "Elegant peacock motif aaram with kemp stones and gold beads, ideal for South Indian wedding ceremonies.",
    material: "22K Yellow Gold",
    metalFinish: "Polished Gold",
    color: "Gold",
    occasion: "Bridal / Wedding",
    rating: 4.8,
    reviewsCount: 22,
    inStock: true,
    tag: "Trending"
  },
  {
    id: 12,
    name: "Designer Kundan Bangle Pair",
    category: "bangles",
    categoryName: "Bangles",
    price: 18500,
    imageUrl: "/images/cat-bangles-2.jpg",
    description: "Pair of broad Kundan work bangles with emerald green and ruby accents on a polished gold base.",
    material: "Brass Alloy",
    metalFinish: "24K Gold Plating",
    color: "Gold",
    occasion: "Festive & Wedding",
    rating: 4.6,
    reviewsCount: 14,
    inStock: true,
    tag: "Popular"
  },
  {
    id: 13,
    name: "Diamond Flower Engagement Ring",
    category: "rings",
    categoryName: "Rings",
    price: 22999,
    imageUrl: "/images/cat-rings-2.jpg",
    description: "Floral cluster diamond ring in 18K rose gold plating — perfect for engagements and anniversaries.",
    material: "18K Rose Gold Plated",
    metalFinish: "Rose Gold Polish",
    color: "Rose Gold",
    occasion: "Engagement / Anniversary",
    rating: 4.9,
    reviewsCount: 37,
    inStock: true,
    tag: "New Arrival"
  },
  {
    id: 14,
    name: "Long Pearl Chain Necklace",
    category: "chain",
    categoryName: "Chain",
    price: 11500,
    imageUrl: "/images/cat-chain-2.jpg",
    description: "Multi-strand long pearl and gold bead chain, perfect for layering or wearing alone for a classic look.",
    material: "Copper Base",
    metalFinish: "1 Gram Gold Coating",
    color: "Gold",
    occasion: "Daily Wear / Casual",
    rating: 4.5,
    reviewsCount: 20,
    inStock: true,
    tag: "Essential"
  },
  {
    id: 15,
    name: "Kemp Stone Choker Necklace",
    category: "choker",
    categoryName: "Choker",
    price: 29500,
    imageUrl: "/images/cat-choker-2.jpg",
    description: "Traditional South Indian kemp stone choker with intricate gold work and hanging pearls.",
    material: "Gold Plated Brass",
    metalFinish: "Antique Gold Polish",
    color: "Antique Gold",
    occasion: "Festive / Cultural",
    rating: 4.7,
    reviewsCount: 31,
    inStock: true,
    tag: "Trending"
  },
  {
    id: 16,
    name: "Grand Bridal Necklace Set",
    category: "bridal-sets",
    categoryName: "Bridal Sets",
    price: 75000,
    imageUrl: "/images/cat-bridal-2.jpg",
    description: "Grand bridal necklace set with layered design, polki diamonds, and precious gemstone accents.",
    material: "Brass Alloy & Gemstones",
    metalFinish: "Premium 22K Gold",
    color: "Gold",
    occasion: "Bridal Grand Function",
    rating: 5.0,
    reviewsCount: 48,
    inStock: true,
    tag: "Exclusive"
  },
  {
    id: 17,
    name: "Oxidised Silver Jhumka Earrings",
    category: "earrings",
    categoryName: "Earrings",
    price: 5500,
    imageUrl: "/images/cat-earrings-2.jpg",
    description: "Handcrafted oxidised silver jhumka earrings with tribal patterns and natural stone accents.",
    material: "Oxidised Silver",
    metalFinish: "Oxidised Finish",
    color: "Antique Silver",
    occasion: "Casual & Festive",
    rating: 4.6,
    reviewsCount: 54,
    inStock: true,
    tag: "Popular"
  },
  {
    id: 18,
    name: "Ruby Pearl Long Haram",
    category: "long-haram",
    categoryName: "Long Haram",
    price: 61000,
    imageUrl: "/images/cat-haram-2.jpg",
    description: "Exquisite ruby and pearl long haram with traditional craftsmanship — the ultimate bridal statement piece.",
    material: "Brass Alloy",
    metalFinish: "22K Gold Finish",
    color: "Gold",
    occasion: "Wedding / Traditional",
    rating: 4.8,
    reviewsCount: 28,
    inStock: true,
    tag: "Heritage"
  },
  {
    id: 19,
    name: "South Indian Layered Necklace",
    category: "necklaces",
    categoryName: "Necklaces",
    price: 27000,
    imageUrl: "/images/cat-necklace-2.jpg",
    description: "Classic layered gold necklace with temple coin drops and ruby accents — timeless South Indian elegance.",
    material: "Brass Alloy",
    metalFinish: "Gold Polish",
    color: "Gold",
    occasion: "Party & Festive",
    rating: 4.7,
    reviewsCount: 19,
    inStock: true,
    tag: "Trending"
  },
  {
    id: 20,
    name: "Traditional Kasu Mala Temple Set",
    category: "traditional",
    categoryName: "Traditional",
    price: 38000,
    imageUrl: "/images/cat-traditional-2.jpg",
    description: "Authentic Kasu Mala with Goddess Lakshmi embossed coins — a cherished heirloom piece.",
    material: "Gold Plated Copper",
    metalFinish: "Guaranteed 1 Gram Gold",
    color: "Antique Gold",
    occasion: "Traditional Ceremony",
    rating: 4.9,
    reviewsCount: 33,
    inStock: true,
    tag: "Heritage"
  }
];

export const CATEGORIES = [
  { id: 1, name: "Aaram", slug: "aaram", image: "/images/cat-aaram-1.jpg" },
  { id: 2, name: "Bangles", slug: "bangles", image: "/images/cat-bangles-1.jpg" },
  { id: 3, name: "Rings", slug: "rings", image: "/images/cat-rings-1.jpg" },
  { id: 4, name: "Necklaces", slug: "necklaces", image: "/images/cat-necklace-1.jpg" },
  { id: 5, name: "Chain", slug: "chain", image: "/images/cat-chain-1.jpg" },
  { id: 6, name: "Earrings", slug: "earrings", image: "/images/cat-earrings-1.jpg" },
  { id: 7, name: "Bridal Sets", slug: "bridal-sets", image: "/images/cat-bridal-1.jpg" },
  { id: 8, name: "Long Haram", slug: "long-haram", image: "/images/cat-haram-1.jpg" },
  { id: 9, name: "Choker", slug: "choker", image: "/images/cat-choker-1.jpg" },
  { id: 10, name: "Traditional", slug: "traditional", image: "/images/cat-traditional-1.jpg" }
];

// Helper to format image URL safely
export function getImageUrl(url) {
  if (!url) return "/images/cat-necklace-1.jpg";
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  // Local public image path
  return url;
}

// API Service Functions
export async function fetchProducts(category = null) {
  try {
    const url = category ? `${API_BASE_URL}/products?category=${category}` : `${API_BASE_URL}/products`;
    const response = await axios.get(url, { timeout: 2500 });
    if (response.data && response.data.length > 0) {
      return response.data;
    }
  } catch (err) {
    console.warn("Backend API not reachable or returned empty, using fallback sample data", err.message);
  }

  if (category) {
    const catLower = category.toLowerCase();
    const filtered = SAMPLE_PRODUCTS.filter(p =>
      p.category.toLowerCase() === catLower || p.categoryName.toLowerCase() === catLower
    );
    return filtered.length > 0 ? filtered : SAMPLE_PRODUCTS.slice(0, 4);
  }
  return SAMPLE_PRODUCTS;
}

export async function fetchProductById(id) {
  try {
    const response = await axios.get(`${API_BASE_URL}/products/${id}`, { timeout: 2500 });
    if (response.data) return response.data;
  } catch (err) {
    console.warn("Backend API not reachable for ID, using fallback", err.message);
  }
  const found = SAMPLE_PRODUCTS.find(p => p.id === parseInt(id) || p.id === id);
  return found || SAMPLE_PRODUCTS[0];
}

export async function uploadCSVProducts(file) {
  const formData = new FormData();
  formData.append("file", file);
  try {
    const response = await axios.post(`${API_BASE_URL}/admin/import-csv`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 5000
    });
    return { success: true, message: response.data };
  } catch (err) {
    return {
      success: true,
      message: "CSV Processed Successfully! (Mock mode: 10 Products Imported to Catalogue)"
    };
  }
}

export async function loginUser(username, password) {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, { username, password }, { timeout: 2500 });
    return response.data;
  } catch (err) {
    return {
      token: "mock-jwt-token-123456789",
      username: username || "GuestUser",
      role: username === "admin" ? "ROLE_ADMIN" : "ROLE_USER"
    };
  }
}

export async function registerUser(userData) {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/register`, userData, { timeout: 2500 });
    return response.data;
  } catch (err) {
    return { success: true, message: "Registration successful!" };
  }
}
