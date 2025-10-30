export interface Service {
  id: string
  name: string
  category: string
  description: string
  duration: string
  price: number
  image: string
}

export interface Product {
  id: string
  name: string
  brand: string
  category: string
  description: string
  price: number
  stock: number
  image: string
}

export interface Branch {
  id: string
  name: string
  address: string
  phone: string
  hours: string
  coordinates: { lat: number; lng: number }
}

export const services: Service[] = [
  {
    id: "1",
    name: "Women's Haircut",
    category: "Haircut & Styling",
    description: "Professional haircut with wash, cut, and blow-dry styling",
    duration: "60 min",
    price: 55,
    image: "/haircut-styling-salon.png",
  },
  {
    id: "2",
    name: "Men's Haircut",
    category: "Haircut & Styling",
    description: "Classic or modern men's cut with styling",
    duration: "45 min",
    price: 45,
    image: "/haircut-styling-salon.png",
  },
  {
    id: "3",
    name: "Children's Haircut",
    category: "Haircut & Styling",
    description: "Gentle haircut for kids under 12",
    duration: "30 min",
    price: 35,
    image: "/haircut-styling-salon.png",
  },
  {
    id: "4",
    name: "Blowout & Styling",
    category: "Haircut & Styling",
    description: "Professional blow-dry and styling for any occasion",
    duration: "45 min",
    price: 50,
    image: "/haircut-styling-salon.png",
  },
  {
    id: "5",
    name: "Full Color",
    category: "Hair Coloring",
    description: "Complete hair color transformation with premium products",
    duration: "120 min",
    price: 120,
    image: "/hair-coloring-salon.png",
  },
  {
    id: "6",
    name: "Highlights",
    category: "Hair Coloring",
    description: "Partial or full highlights to add dimension",
    duration: "150 min",
    price: 140,
    image: "/hair-coloring-salon.png",
  },
  {
    id: "7",
    name: "Balayage",
    category: "Hair Coloring",
    description: "Hand-painted highlights for a natural, sun-kissed look",
    duration: "180 min",
    price: 180,
    image: "/hair-coloring-salon.png",
  },
  {
    id: "8",
    name: "Root Touch-Up",
    category: "Hair Coloring",
    description: "Color refresh for roots only",
    duration: "90 min",
    price: 85,
    image: "/hair-coloring-salon.png",
  },
  {
    id: "9",
    name: "Deep Conditioning Treatment",
    category: "Hair Treatments",
    description: "Intensive moisture treatment for damaged or dry hair",
    duration: "45 min",
    price: 65,
    image: "/hair-treatment-salon-spa.jpg",
  },
  {
    id: "10",
    name: "Keratin Treatment",
    category: "Hair Treatments",
    description: "Smoothing treatment to reduce frizz and add shine",
    duration: "180 min",
    price: 250,
    image: "/hair-treatment-salon-spa.jpg",
  },
  {
    id: "11",
    name: "Scalp Treatment",
    category: "Hair Treatments",
    description: "Therapeutic scalp massage and treatment",
    duration: "30 min",
    price: 45,
    image: "/hair-treatment-salon-spa.jpg",
  },
  {
    id: "12",
    name: "Olaplex Treatment",
    category: "Hair Treatments",
    description: "Bond-building treatment to repair and strengthen hair",
    duration: "60 min",
    price: 85,
    image: "/hair-treatment-salon-spa.jpg",
  },
]

export const products: Product[] = [
  {
    id: "1",
    name: "Hydrating Shampoo",
    brand: "Salon Pro",
    category: "Shampoo",
    description: "Moisturizing shampoo for dry and damaged hair",
    price: 28,
    stock: 45,
    image: "/luxury-shampoo-bottle.jpg",
  },
  {
    id: "2",
    name: "Volume Boost Conditioner",
    brand: "Salon Pro",
    category: "Conditioner",
    description: "Lightweight conditioner that adds body and shine",
    price: 32,
    stock: 38,
    image: "/luxury-conditioner-bottle.jpg",
  },
  {
    id: "3",
    name: "Heat Protection Spray",
    brand: "Style Master",
    category: "Styling",
    description: "Protects hair from heat damage up to 450°F",
    price: 24,
    stock: 52,
    image: "/hair-spray-bottle.jpg",
  },
  {
    id: "4",
    name: "Argan Oil Hair Serum",
    brand: "Pure Essence",
    category: "Treatment",
    description: "Nourishing serum for smooth, shiny hair",
    price: 45,
    stock: 28,
    image: "/hair-serum-bottle.jpg",
  },
  {
    id: "5",
    name: "Texturizing Paste",
    brand: "Style Master",
    category: "Styling",
    description: "Flexible hold paste for textured, natural looks",
    price: 22,
    stock: 35,
    image: "/hair-paste-jar.jpg",
  },
  {
    id: "6",
    name: "Color Protection Shampoo",
    brand: "Color Care",
    category: "Shampoo",
    description: "Sulfate-free shampoo that preserves hair color",
    price: 30,
    stock: 41,
    image: "/color-shampoo-bottle.jpg",
  },
  {
    id: "7",
    name: "Repair Hair Mask",
    brand: "Salon Pro",
    category: "Treatment",
    description: "Weekly deep conditioning mask for damaged hair",
    price: 38,
    stock: 22,
    image: "/hair-mask-jar.jpg",
  },
  {
    id: "8",
    name: "Volumizing Mousse",
    brand: "Style Master",
    category: "Styling",
    description: "Lightweight mousse for long-lasting volume",
    price: 26,
    stock: 44,
    image: "/hair-mousse-bottle.jpg",
  },
]

export const branches: Branch[] = [
  {
    id: "1",
    name: "Downtown Branch",
    address: "123 Main Street, Downtown, City 10001",
    phone: "(555) 123-4567",
    hours: "Mon-Sat: 9AM-8PM, Sun: 10AM-6PM",
    coordinates: { lat: 40.7128, lng: -74.006 },
  },
  {
    id: "2",
    name: "Westside Branch",
    address: "456 West Avenue, Westside, City 10002",
    phone: "(555) 234-5678",
    hours: "Mon-Sat: 9AM-8PM, Sun: 10AM-6PM",
    coordinates: { lat: 40.7589, lng: -73.9851 },
  },
  {
    id: "3",
    name: "Eastside Branch",
    address: "789 East Boulevard, Eastside, City 10003",
    phone: "(555) 345-6789",
    hours: "Mon-Sat: 9AM-8PM, Sun: 10AM-6PM",
    coordinates: { lat: 40.7614, lng: -73.9776 },
  },
]

export const categories = {
  services: ["All", "Haircut & Styling", "Hair Coloring", "Hair Treatments"],
  products: ["All", "Shampoo", "Conditioner", "Styling", "Treatment"],
}
