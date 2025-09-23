"use client";

import { useProductStore } from "@/stores";
import { ArrowLeft, Heart, Link, Star, Share } from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect } from "react";

const SingleProduct = () => {
    const {singleProduct, getSingleProduct} = useProductStore()
     const params = useParams();
  const id = Number(params?.id);

  useEffect(() => {
    if (id) getSingleProduct(id);
  }, [id]);

  if (!singleProduct) return <p>Loading product...</p>;


  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "NGN",
    }).format(price);
  };

  const src = singleProduct.image;
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       
        <nav className="mb-8">
          <Link
            href="/products"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Link>
        </nav>

        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8 p-8">
            
            <div className="space-y-4">
              <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <Image
                  loader={() => src}
                  src={src}
                  alt={singleProduct.title}
                  fill
                  className="object-contain"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {singleProduct.rating.rate >= 4.5 && (
                  <div className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold">
                    Bestseller
                  </div>
                )}
              </div>
            </div>

         
            <div className="space-y-6">
              <div>
                <div className="mb-2">
                  <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">
                    {singleProduct.category.replace(/'/g, "")}
                  </span>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {singleProduct.title}
                </h1>

                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < Math.floor(singleProduct.rating.rate)
                              ? "text-yellow-400 fill-current"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-lg text-gray-600">
                      {singleProduct.rating.rate}
                    </span>
                  </div>
                  <div className="h-6 w-px bg-gray-300"></div>
                  <span className="text-gray-600">
                    {singleProduct.rating.count} reviews
                  </span>
                </div>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">
                    {formatPrice(singleProduct.price)}
                  </span>
                </div>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-3">
                  Description
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {singleProduct.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4 pt-6 border-t">
                {/* <AddToCartButton product={product} /> */}

                <div className="flex space-x-4">
                  <button className="flex items-center justify-center flex-1 border-2 border-gray-300 text-gray-700 hover:border-gray-400 font-medium py-3 px-4 rounded-lg transition-colors">
                    <Heart className="h-5 w-5 mr-2" />
                    Add to Wishlist
                  </button>
                  <button className="flex items-center justify-center flex-1 border-2 border-gray-300 text-gray-700 hover:border-gray-400 font-medium py-3 px-4 rounded-lg transition-colors">
                    <Share className="h-5 w-5 mr-2" />
                    Share
                  </button>
                </div>
              </div>

              {/* Product Features */}
              <div className="pt-6 border-t">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Features
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    Premium quality materials
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    Fast and free shipping
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    30-day return policy
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                    Customer satisfaction guaranteed
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section (placeholder) */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Related Products
          </h2>
          <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
            <p className="text-gray-600">
              Related products feature coming soon...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
