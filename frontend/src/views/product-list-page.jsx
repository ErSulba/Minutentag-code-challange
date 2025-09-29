import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/card";

// Use env base only in production; in dev the Vite proxy handles /api
const API = import.meta.env.VITE_API_BASE || "";

export default function ProductListingPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const res = await fetch(`${API}/api/products`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
      window.alert("Failed to load products. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen min-w-screen bg-gray-50">
      {/* Header */}
      <header className="px-4 py-4 flex items-center justify-between">
        <button
          className="p-2 bg-white rounded-2xl"
          onClick={() => window.alert("Menu not implemented")}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="4"
              y="5"
              width="16"
              height="1.5"
              rx="0.75"
              fill="#0F0D23"
            />
            <rect
              x="4"
              y="11"
              width="10"
              height="1.5"
              rx="0.75"
              fill="#0F0D23"
            />
            <rect
              x="4"
              y="17"
              width="16"
              height="1.5"
              rx="0.75"
              fill="#0F0D23"
            />
          </svg>
        </button>

        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gray-300 overflow-hidden">
            <img
              src="/img/user-profile-avatar.jpg"
              alt="User profile"
              width={48}
              height={48}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Welcome Section */}
      <div className="px-4 py-6">
        <p className="text-gray-600 text-lg">Hi Mr. Michael,</p>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Welcome Back!</h1>
        <h2 className="text-xl font-semibold text-gray-900">Our Products</h2>
      </div>

      {/* Products Grid */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-2 gap-3.5 auto-rows-fr">
          {products.map((product) => (
            <Card product={product} key={product.id} />
          ))}
        </div>
      </div>
    </div>
  );
}
