import { products } from "@/lib/data"
import ProductGrid from "@/components/ProductGrid"

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Products</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our amazing collection of products, carefully curated for quality and style.
          </p>
        </div>
        <ProductGrid products={products} />
      </div>
    </div>
  )
}
