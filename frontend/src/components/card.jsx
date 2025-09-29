import React from "react";
import { Link } from "react-router-dom";

const API = import.meta.env.VITE_API_BASE || "";
function Card({ product }) {
  // fetch products stock and price which are the same endpoint
  const [price, setPrice] = React.useState(null);

  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch(
          `${API}/api/stock-price/${product.skus[0].code}`
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setPrice(data.price);
      } catch (err) {
        console.error("Failed to fetch stock and price:", err);
        // window.alert("Failed to load product details. Please try again later.");
      }
    })();
  }, [product]);

  function formatPrice(priceInCents) {
    if (typeof priceInCents !== "number") return "N/A";
    return `$${(priceInCents / 100).toFixed(2)}`;
  }

  function createProductSlug(id, brand) {
    const safeBrand = String(brand || "")
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-");
    return `${id}-${safeBrand}`;
  }

  async function handleQuickAdd(product, e) {
    e.preventDefault();
    e.stopPropagation();
    window.alert(
      `Add to cart: ${product.brand}\nProduct ID: ${product.id}\nFirst SKU: ${
        product.skus?.[0]?.code || "N/A"
      }`
    );
  }
  return (
    <div
      key={product.id}
      className="bg-white rounded-b-xl rounded-tl-xl rounded-tr-4xl shadow-sm hover:shadow-md transition-shadow"
    >
      <Link
        className=""
        to={`/product/${createProductSlug(product.id, product.brand)}`}
      >
        <h3 className="font-medium text-[var(--color-dark)] mt-4 mb-1.5 text-base text-center leading-tight">
          {product.brand}
        </h3>
        <div className="relative aspect-[3/4] w-full">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.brand}
            className="absolute inset-0 object-contain w-full h-full"
          />
        </div>
      </Link>

      <div className="flex items-center justify-between">
        <span className="text-lg pl-4 font-bold text-gray-900">
          {price ? formatPrice(price) : "N/A"}
        </span>

        <button
          className="bg-orange-500 hover:bg-orange-600 text-white aspect-square size-11 rounded-tl-lg rounded-br-lg  flex items-center justify-center transition-colors"
          onClick={(e) => handleQuickAdd(product, e)}
        >
          <svg
            className="w-1/2 h-1/2"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default Card;
