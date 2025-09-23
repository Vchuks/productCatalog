"use client";

import ProductCards from "@/components/productCards";
import ProductSkeleton from "@/components/productSkeleton";
import { useProductStore } from "@/stores";
import { useEffect, useMemo } from "react";

export default function ProductsPage() {
  const { allProducts, loading, fetchAllProducts } = useProductStore();
  
  useEffect(()=>{
    fetchAllProducts()
  },[])

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-xl md:text-3xl font-bold text-gray-900 mb-2">
            Our Products
          </h1>
          <p className="lg:text-lg text-gray-600">
            Discover our amazing collection of premium products
          </p>
        </div>

        <div className="text-black">
          {loading ? <ProductSkeleton/> : allProducts.length === 0 ? (
            <p>No product</p>
          ) : (
            <ProductCards products={allProducts} />
          )}
        </div>
      </div>
    </div>
  );
}
