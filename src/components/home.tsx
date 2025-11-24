import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Package, Truck, Shield, Sparkles } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import { products } from '@/data/products';

export default function Home() {
  const featuredProducts = products.filter(p => p.featured);
  const newArrivals = products.filter(p => p.badges?.includes('new')).slice(0, 4);
  const bestSellers = products.filter(p => p.badges?.includes('bestseller')).slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#F7F9FC] to-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#F5C842]/20 px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-[#F5C842]" />
                <span className="text-sm font-medium text-[#2C3E50]">New Collection Available</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-[#2C3E50] mb-6 leading-tight">
                MythManga
                <br />
                <span className="text-[#F5C842]">Your Anime & Manga Gift Hub</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Discover premium anime merchandise, exclusive collectibles, and limited edition items. 
                From figurines to manga, we've got everything for passionate fans.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#F5C842] hover:bg-[#F5C842]/90 text-[#2C3E50] font-semibold"
                >
                  <Link to="/catalog/figurines">
                    Shop Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-[#2C3E50] text-[#2C3E50] hover:bg-[#2C3E50] hover:text-white"
                >
                  <Link to="/catalog/mystery-boxes">
                    Mystery Boxes
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&q=80"
                  alt="Anime Merchandise"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#F5C842] rounded-full flex items-center justify-center">
                    <Package className="w-6 h-6 text-[#2C3E50]" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#2C3E50]">1000+</p>
                    <p className="text-sm text-gray-600">Products Available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#F5C842]/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Truck className="w-6 h-6 text-[#F5C842]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#2C3E50]">Free Shipping</h3>
                <p className="text-sm text-gray-600">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#F5C842]/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-[#F5C842]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#2C3E50]">Secure Payment</h3>
                <p className="text-sm text-gray-600">100% secure transactions</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#F5C842]/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Package className="w-6 h-6 text-[#F5C842]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#2C3E50]">Authentic Products</h3>
                <p className="text-sm text-gray-600">Official merchandise only</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-[#2C3E50] mb-2">Featured Products</h2>
              <p className="text-gray-600">Handpicked favorites for anime enthusiasts</p>
            </div>
            <Button asChild variant="ghost" className="text-[#F5C842] hover:text-[#F5C842]/80">
              <Link to="/catalog/figurines">
                View All
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-[#2C3E50] mb-2">New Arrivals</h2>
              <p className="text-gray-600">Fresh additions to our collection</p>
            </div>
            <Button asChild variant="ghost" className="text-[#F5C842] hover:text-[#F5C842]/80">
              <Link to="/catalog/manga">
                View All
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-[#2C3E50] mb-2">Best Sellers</h2>
              <p className="text-gray-600">Most loved by our community</p>
            </div>
            <Button asChild variant="ghost" className="text-[#F5C842] hover:text-[#F5C842]/80">
              <Link to="/catalog/apparel">
                View All
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#2C3E50] to-[#34495e]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Join the MythManga Community
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Get exclusive deals, early access to new products, and special offers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[#F5C842] hover:bg-[#F5C842]/90 text-[#2C3E50] font-semibold"
            >
              <Link to="/signup">
                Sign Up Now
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-[#2C3E50]"
            >
              <Link to="/catalog/mystery-boxes">
                Explore Mystery Boxes
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
