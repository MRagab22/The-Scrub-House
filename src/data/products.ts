export interface Product {
  id: string;
  name: string;
  price: number;
  image_url: string;
  stock: number;
  category: string;
  color: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Classic V-Neck Scrub Top",
    price: 34.99,
    image_url: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&h=700&fit=crop",
    stock: 25,
    category: "tops",
    color: "Teal",
    description: "Our bestselling V-neck scrub top crafted from premium moisture-wicking fabric. Features two spacious front pockets and a tailored fit that moves with you through long shifts."
  },
  {
    id: "2",
    name: "Slim-Fit Jogger Scrub Pants",
    price: 38.99,
    image_url: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&h=700&fit=crop",
    stock: 18,
    category: "bottoms",
    color: "Navy",
    description: "Modern jogger-style scrub pants with tapered legs and ribbed cuffs. Six pockets keep your essentials organized. Elastic drawstring waist for all-day comfort."
  },
  {
    id: "3",
    name: "Performance Scrub Set",
    price: 64.99,
    image_url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=700&fit=crop",
    stock: 12,
    category: "sets",
    color: "Ceil Blue",
    description: "Complete matching scrub set with our signature four-way stretch fabric. Anti-wrinkle, anti-microbial, and incredibly soft against the skin."
  },
  {
    id: "4",
    name: "Women's Mandarin Collar Top",
    price: 39.99,
    image_url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=700&fit=crop",
    stock: 0,
    category: "tops",
    color: "Wine",
    description: "Elegant mandarin collar scrub top with princess seam detailing. Made from our softest stretch fabric with moisture management technology."
  },
  {
    id: "5",
    name: "Relaxed Fit Cargo Pants",
    price: 36.99,
    image_url: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&h=700&fit=crop",
    stock: 30,
    category: "bottoms",
    color: "Black",
    description: "Classic cargo scrub pants with a relaxed fit and eight functional pockets. Reinforced seams for maximum durability shift after shift."
  },
  {
    id: "6",
    name: "Lab Coat – Professional Fit",
    price: 54.99,
    image_url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=700&fit=crop",
    stock: 8,
    category: "coats",
    color: "White",
    description: "Tailored professional lab coat with a modern slim silhouette. Features interior tablet pocket and soil-release finish for easy care."
  },
  {
    id: "7",
    name: "Stretch Scrub Top – Round Neck",
    price: 32.99,
    image_url: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&h=700&fit=crop",
    stock: 22,
    category: "tops",
    color: "Hunter Green",
    description: "Comfortable round-neck scrub top with raglan sleeves for unrestricted movement. Four-way stretch fabric with anti-odor technology."
  },
  {
    id: "8",
    name: "Premium Scrub Set – Limited Edition",
    price: 79.99,
    image_url: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&h=700&fit=crop",
    stock: 5,
    category: "sets",
    color: "Charcoal",
    description: "Limited edition premium scrub set featuring our ultra-soft modal blend. Includes matching top, pants, and a drawstring bag. Available while supplies last."
  },
];

export const colors = [...new Set(products.map(p => p.color))];
export const categories = [...new Set(products.map(p => p.category))];
