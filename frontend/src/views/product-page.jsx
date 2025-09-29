import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import "./product-page.css";

const parseSlug = (slug) => {
  const [idStr, ...brandParts] = slug.split("-");
  return { id: Number(idStr), brandSlug: brandParts.join("-") };
};
function Product() {
  const [selectedSize, setSelectedSize] = useState("18 - 12oz");
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const { productSlug } = useParams();
  const [searchParams] = useSearchParams();
  const { id } = useMemo(() => parseSlug(productSlug), [productSlug]);

  const [product, setProduct] = useState(null);
  const [skuInfo, setSkuInfo] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const res = await fetch(`/api/products/`);
      if (!res.ok) return;
      const data = await res.json();
      const productData = data.find((p) => p.id === id);
      setProduct(productData);

      const currentSku = searchParams.get("sku") || productData.skus?.[0]?.code;

      const res2 = await fetch(`/api/stock-price/${currentSku}`);
      if (!res2.ok) return;
      const sp = await res2.json();
      if (!active) return;
      setSkuInfo(sp);
      setSelectedSize(currentSku);
    })();
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (!selectedSize) return;

    let cancelled = false;
    let intervalId;

    const fetchOnce = async () => {
      try {
        const r = await fetch(`/api/stock-price/${selectedSize}`);
        if (!r.ok) return;
        const json = await r.json();
        if (!cancelled) setSkuInfo(json);
      } catch (e) {
        console.error("Polling error:", e);
      }
    };

    fetchOnce();
    intervalId = setInterval(fetchOnce, 5000);

    const onVis = () => {
      if (document.hidden) {
        clearInterval(intervalId);
      } else {
        fetchOnce();
        intervalId = setInterval(fetchOnce, 5000);
      }
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelled = true;
      clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [selectedSize]);

  if (!productSlug) return <p>Invalid product URL</p>;

  const handleSizeSelect = async (sku) => {
    const res = await fetch(`/api/stock-price/${sku}`);
    if (res.ok) {
      setSkuInfo(await res.json());
      setSelectedSize(sku);
    }
  };

  const toggleDescription = () => {
    setIsDescriptionExpanded(!isDescriptionExpanded);
  };

  if (!product || !skuInfo) return <p>Loading...</p>;

  return (
    <div className="product-detail">
      <header className="product-detail__header">
        <Link to={`/`}>
          <button className="product-detail__back-btn" aria-label="Go back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </Link>
        <h1 className="product-detail__title">Detail</h1>
        <button className="product-detail__menu-btn" aria-label="More options">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="1" fill="currentColor" />
            <circle cx="19" cy="12" r="1" fill="currentColor" />
            <circle cx="5" cy="12" r="1" fill="currentColor" />
          </svg>
        </button>
      </header>

      <div className="product-detail__image-container">
        <img
          src={product.image ?? "/placeholder.jpg"}
          alt={product.brand}
          className="product-detail__image"
        />
      </div>

      <div className="product-detail__content">
        <div className="product-detail__info">
          <h2 className="product-detail__name">{product.brand}</h2>
          <span className="product-detail__price">{`$ ${
            skuInfo.price / 100
          }`}</span>
        </div>

        <p className="product-detail__meta">{`Origin: ${product.origin} | Stock: ${skuInfo.stock}`}</p>

        <section className="product-detail__description">
          <h3 className="product-detail__section-title">Description</h3>
          <p className="product-detail__description-text">
            {product.information}
            {isDescriptionExpanded &&
              " exceptional taste and quality that beer enthusiasts have come to expect from this premium brand."}
            {!isDescriptionExpanded && " ... "}
            <button
              className="product-detail__read-more"
              onClick={toggleDescription}
            >
              {isDescriptionExpanded ? "Read less" : "Read more"}
            </button>
          </p>
        </section>

        <section className="product-detail__size-section">
          <h3 className="product-detail__section-title">Size</h3>
          <div className="product-detail__size-options">
            {product?.skus.map((size) => (
              <button
                key={size.code}
                className={`product-detail__size-option ${
                  selectedSize === size.code
                    ? "product-detail__size-option--selected"
                    : ""
                }`}
                onClick={() => handleSizeSelect(size.code)}
              >
                {size.name}
              </button>
            ))}
          </div>
        </section>

        <div className="product-detail__actions">
          <button
            className="product-detail__wishlist-btn"
            aria-label="Add to wishlist"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="12"
                cy="6"
                r="4.25"
                stroke="#FF9F24"
                stroke-width="1.5"
              />
              <path
                d="M7.53125 6.75H16.4688C18.1077 6.75 19.4899 7.97041 19.6934 9.59668L20.6934 17.5967C20.9358 19.5365 19.4236 21.25 17.4688 21.25H6.53125C4.57638 21.25 3.06417 19.5365 3.30664 17.5967L4.30664 9.59668C4.51005 7.97041 5.89228 6.75 7.53125 6.75Z"
                fill="white"
                stroke="#FF9F24"
                stroke-width="1.5"
              />
              <circle cx="9.75" cy="10.75" r="0.75" fill="#FF9F24" />
              <circle cx="13.75" cy="10.75" r="0.75" fill="#FF9F24" />
            </svg>
          </button>
          <button className="product-detail__add-to-cart">Add to cart</button>
        </div>
      </div>
    </div>
  );
}

export default Product;
