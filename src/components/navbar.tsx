'use client'

import Link from 'next/link'
// import { useCartStore } from '@/store/cartStore'
import { ShoppingCart, Home, Package } from 'lucide-react'

export default function Navbar() {
//   const getTotalItems = useCartStore(state => state.getTotalItems)
//   const totalItems = getTotalItems()

  return (
    <nav className="bg-white shadow-lg border-b sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Package className="h-8 w-8 text-blue-900" />
              <span className="text-xl font-bold text-gray-900">ProductCatalog</span>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link 
                href="/" 
                className="flex space-x-1 text-gray-700 hover:text-blue-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </Link>
              <Link 
                href="/products" 
                className="flex  space-x-1 text-gray-700 hover:text-blue-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <Package className="h-4 w-4" />
                <span>Products</span>
              </Link>
              <Link 
                href="/cart" 
                className="relative flex space-x-1 text-gray-700 hover:text-blue-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Cart</span>
                {/* {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )} */}
              </Link>
            </div>
          </div>

          {/* Mobile menu */}
          <div className="md:hidden">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-700 hover:text-blue-900">
                <Home className="h-5 w-5" />
              </Link>
              <Link href="/products" className="text-gray-700 hover:text-blue-900">
                <Package className="h-5 w-5" />
              </Link>
              <Link href="/cart" className="relative text-gray-700 hover:text-blue-900">
                <ShoppingCart className="h-5 w-5" />
                {/* {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-blue-600 text-white rounded-full text-xs w-4 h-4 flex items-center justify-center">
                    {totalItems}
                  </span>
                )} */}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}