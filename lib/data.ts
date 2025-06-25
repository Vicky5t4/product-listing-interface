import type { Product } from "./types"

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 199.99,
    originalPrice: 249.99,
    image: "/images/headphones.png",
    category: "Electronics",
    description:
      "High-quality wireless headphones with noise cancellation and premium sound quality for an immersive audio experience.",
    features: [
      "Active Noise Cancellation",
      "30-hour battery life",
      "Premium leather headband",
      "Bluetooth 5.0 connectivity",
    ],
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    price: 299.99,
    image: "/images/smartwatch.png",
    category: "Wearables",
    description:
      "Advanced fitness tracking watch with heart rate monitoring, GPS, and smart notifications to keep you connected.",
    features: ["Heart rate monitoring", "Built-in GPS", "Water resistant", "7-day battery life"],
  },
  {
    id: 3,
    name: "Ergonomic Office Chair",
    price: 449.99,
    originalPrice: 599.99,
    image: "/images/office-chair.png",
    category: "Furniture",
    description:
      "Comfortable ergonomic office chair designed for long work sessions with lumbar support and adjustable features.",
    features: ["Lumbar support", "Adjustable height", "Breathable mesh back", "360-degree swivel"],
  },
  {
    id: 4,
    name: "Portable Bluetooth Speaker",
    price: 79.99,
    image: "/images/bluetooth-speaker.png",
    category: "Electronics",
    description:
      "Compact and powerful Bluetooth speaker with rich bass and crystal-clear sound, perfect for any occasion.",
    features: ["360-degree sound", "Waterproof design", "12-hour battery", "Voice assistant support"],
  },
  {
    id: 5,
    name: "Professional Camera Lens",
    price: 899.99,
    image: "/images/camera-lens.png",
    category: "Photography",
    description:
      "High-performance camera lens for professional photography with exceptional clarity and versatile focal range.",
    features: ["85mm focal length", "f/1.4 aperture", "Weather sealed", "Image stabilization"],
  },
  {
    id: 6,
    name: "Minimalist Desk Lamp",
    price: 129.99,
    originalPrice: 159.99,
    image: "/images/desk-lamp.png",
    category: "Home & Office",
    description:
      "Sleek and modern desk lamp with adjustable brightness and color temperature for optimal workspace lighting.",
    features: ["LED technology", "Touch controls", "USB charging port", "Adjustable arm"],
  },
  {
    id: 7,
    name: "Wireless Charging Pad",
    price: 49.99,
    image: "/images/wireless-charger.png",
    category: "Electronics",
    description:
      "Fast wireless charging pad compatible with all Qi-enabled devices, featuring a sleek design and LED indicators.",
    features: ["Fast charging", "Qi-compatible", "LED indicators", "Non-slip surface"],
  },
  {
    id: 8,
    name: "Premium Coffee Maker",
    price: 349.99,
    image: "/images/coffee-maker.png",
    category: "Kitchen",
    description:
      "Professional-grade coffee maker with programmable settings and thermal carafe for the perfect cup every time.",
    features: ["Programmable timer", "Thermal carafe", "Auto shut-off", "Water filtration"],
  },
]
