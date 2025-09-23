const SingleProductSkeleton = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden ">
      <div className="grid lg:grid-cols-2 gap-8 p-8 animate-pulse">
        <div className="space-y-4">
          <div className="relative aspect-square bg-gray-200 rounded-lg overflow-hidden"></div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="mb-2 h-4 bg-gray-200 "></div>
            <h1 className="h-4 bg-gray-200 text-3xl font-bold text-gray-900 mb-4"></h1>

            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center">
                <div className="flex h-4 bg-gray-200 items-center space-x-1"></div>
              </div>
              <div className="h-6 w-px bg-gray-300"></div>
            </div>

            <div className="mb-6 h-4 bg-gray-200"></div>
          </div>

          <div>
            <h2 className="text-lg h-4 bg-gray-200 font-semibold text-gray-900 mb-3"></h2>
          </div>

          <div className="space-y-4 pt-6 border-t">
            <div className="flex space-x-4">
              <button className="flex items-center justify-center flex-1 border-2 border-gray-300 text-gray-700 hover:border-gray-400 font-medium py-3 px-4 rounded-lg transition-colors h-4 bg-gray-200"></button>
              <button className="flex items-center h-4 bg-gray-200 justify-center flex-1 border-2 border-gray-300 text-gray-700 hover:border-gray-400 font-medium py-3 px-4 rounded-lg transition-colors"></button>
            </div>
          </div>

          {/* Product Features */}
          <div className="pt-6 border-t">
            <h3 className="text-lg h-4 bg-gray-200 font-semibold text-gray-900 mb-4"></h3>
            <div className="space-y-2 text-gray-600">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-gray-200 rounded-full mr-3"></div>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-gray-200 rounded-full mr-3"></div>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-gray-200 rounded-full mr-3"></div>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-gray-200 rounded-full mr-3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProductSkeleton;
