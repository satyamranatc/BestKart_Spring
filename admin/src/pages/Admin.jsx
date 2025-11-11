import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Admin() {
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function getData() {
      setIsLoading(true);
      try {
        const Res = await axios.get("http://localhost:8080/api/products/list");
        if (Res.data.status === "success") {
          setProducts(Res.data.data);
        } else {
          alert("Failed to fetch products");
        }
      } catch (error) {
        alert("Error fetching products");
      }
      setIsLoading(false);
    }

    getData();
  }, []); // ✅ Added dependency array so it runs only once

  async function handleSubmit(e) {
    e.preventDefault(); // ✅ Fixed typo from e.preventDefuat()

    const data = {
      name: e.target.ProductName.value,
      price: e.target.ProductPrice.value,
      description: e.target.ProductDescription.value,
      image: e.target.ProductImage.value,
    };

    setIsLoading(true);
    try {
      const res = await axios.post("http://localhost:8080/api/product/create", data);
      if (res.data.status === "success") {
        alert("Product created successfully");
      } else {
        alert("Product creation failed");
      }
    } catch (error) {
      alert("Error creating product");
    }
    setIsLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <div id="Header" className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-indigo-600">Admin Dashboard</h1>
        <p className="text-gray-500">Manage your products easily</p>
      </div>

      {/* Form Section */}
      <div id="AdminForm" className="bg-white shadow-md rounded-2xl p-6 mb-10 max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Add New Product</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="ProductName" className="block text-gray-700 font-medium mb-1">Product Name</label>
            <input
              type="text"
              id="ProductName"
              name="ProductName"
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <div>
            <label htmlFor="ProductPrice" className="block text-gray-700 font-medium mb-1">Product Price</label>
            <input
              type="text"
              id="ProductPrice"
              name="ProductPrice"
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
          </div>

          <div>
            <label htmlFor="ProductDescription" className="block text-gray-700 font-medium mb-1">Product Description</label>
            <input
              type="text"
              id="ProductDescription"
              name="ProductDescription"
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div>
            <label htmlFor="ProductImage" className="block text-gray-700 font-medium mb-1">Product Image (URL)</label>
            <input
              type="url"
              id="ProductImage"
              name="ProductImage"
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <button
            disabled={isLoading}
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition duration-200 disabled:opacity-50"
          >
            {isLoading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>

      {/* List Section */}
      <div id="ListSection" className="bg-white shadow-md rounded-2xl p-6 overflow-x-auto">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Product List</h2>
        <table className="min-w-full border border-gray-200">
          <thead className="bg-indigo-100">
            <tr>
              <th className="py-2 px-4 border-b text-left">Product Name</th>
              <th className="py-2 px-4 border-b text-left">Price</th>
              <th className="py-2 px-4 border-b text-left">Description</th>
              <th className="py-2 px-4 border-b text-left">Image</th>
              <th className="py-2 px-4 border-b text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b">{product.name}</td>
                <td className="py-2 px-4 border-b">₹{product.price}</td>
                <td className="py-2 px-4 border-b">{product.description}</td>
                <td className="py-2 px-4 border-b">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 object-cover rounded-md border"
                  />
                </td>
                <td className="py-2 px-4 border-b space-x-2">
                  <button className="bg-indigo-500 text-white px-3 py-1 rounded-lg hover:bg-indigo-600 transition">Update</button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
