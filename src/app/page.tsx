
import Link from 'next/link'
import { ArrowRight, Star, Shield, Truck } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-purple-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-tight">
                  Discover Amazing 
                  <span className="block text-yellow-300">Products</span>
                </h1>
                <p className="text-xl text-blue-100 max-w-2xl">
                  Explore our curated collection of premium products. From electronics to fashion, 
                  find everything you need with unbeatable quality and prices.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/products"
                  className="inline-flex items-center justify-center bg-white text-blue-900 hover:bg-blue-50 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 group"
                >
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-blue-900 font-semibold py-4 px-8 rounded-lg transition-colors duration-200">
                  Learn More
                </button>
              </div>

              
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                    <Star className="h-6 w-6" />
                  </div>
                  <p className="text-sm text-blue-100">Premium Quality</p>
                </div>
                <div className="text-center">
                  <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                    <Truck className="h-6 w-6" />
                  </div>
                  <p className="text-sm text-blue-100">Fast Shipping</p>
                </div>
                <div className="text-center">
                  <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                    <Shield className="h-6 w-6" />
                  </div>
                  <p className="text-sm text-blue-100">Secure Shopping</p>
                </div>
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="bg-white/20 rounded-lg p-4 h-32"></div>
                    <div className="bg-white/20 rounded-lg p-4 h-20"></div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="bg-white/20 rounded-lg p-4 h-20"></div>
                    <div className="bg-white/20 rounded-lg p-4 h-32"></div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-300 rounded-full opacity-80"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-pink-400 rounded-full opacity-80"></div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Start Shopping?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Browse our extensive collection of products and find exactly what you're looking for.
          </p>
          <Link 
            href="/products"
            className="inline-flex items-center bg-blue-900 hover:bg-blue-950 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-200 group"
          >
            View All Products
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  )
}