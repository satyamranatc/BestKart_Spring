import React, { useState, useEffect } from "react";

const GeneratedCards = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products")
      .then((res) => res.json())
      .then((json) => {
        const targetData = json;
        setData(Array.isArray(targetData) ? targetData : [targetData]);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {data.map((item, index) => (
          <div 
            key={index} 
            className="bg-white   shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden relative group"
          >

            
            <div className="mb-4">
              <img src={item["images"]?.[0]} className="w-full h-56 object-cover rounded-lg" alt="" />
            </div>
            
            <div className="space-y-3">
              
              <div className="mb-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">{item["title"]?.toString()}</h3>
                <div className="border-b border-gray-100 mt-2"></div>
              </div>
              <div className="">
                <p className="text-sm font-normal text-gray-600">
                  <span className="font-semibold text-gray-800">price:</span> {item["price"]?.toString()}
                </p>
                <div className="border-b border-gray-100 mt-2"></div>
              </div>
              <div className="">
                <p className="text-sm font-normal text-gray-600">
                  <span className="font-semibold text-gray-800">description:</span> {item["description"]?.toString()}
                </p>
                <div className="border-b border-gray-100 mt-2"></div>
              </div>
            </div>
            
            <div className="Btns flex justify-end">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors">
                Add to Cart
              </button>
              <button className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors ml-2">
                Buy Now
              </button>
            </div>
            

          </div>
        ))}
      </div>
    </div>
  );
};

export default GeneratedCards;