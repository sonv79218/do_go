import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { useState } from "react";

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(price) + " ₫";
}

export default function ProductDetail() {
  const { slug } = useParams();
  const [activeImage, setActiveImage] = useState(0);

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">Không Tìm Thấy Sản Phẩm</h1>
            <p className="page-header-subtitle">
              Sản phẩm bạn đang tìm kiếm không tồn tại
            </p>
          </div>
        </div>
      </div>
    );
  }

  const allImages = [product.cover, ...product.images];

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">{product.name}</h1>
            <p className="page-header-subtitle">Chi tiết sản phẩm</p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <Link to="/san-pham">Sản phẩm</Link>
              <span className="breadcrumb-separator">/</span>
              <span>{product.name}</span>
            </nav>
          </div>
        </div>
      </div>

      <section className="product-detail">
        <div className="container">
          <div className="product-detail-grid">
            <div className="product-gallery">
              <div className="product-main-image">
                <img src={allImages[activeImage]} alt={product.name} />
              </div>
              <div className="product-thumbnails">
                {allImages.map((img, index) => (
                  <button
                    key={index}
                    className={`product-thumbnail ${activeImage === index ? "active" : ""}`}
                    onClick={() => setActiveImage(index)}
                  >
                    <img src={img} alt={`${product.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="product-info">
              <span className="product-category-tag">
                {product.category} • {product.style}
              </span>
              <h1 className="product-title">{product.name}</h1>

              <div className="product-price-wrapper">
                <span className="product-price">
                  {formatPrice(product.salePrice || product.price)}
                </span>
                {product.salePrice && (
                  <span className="product-price-old">
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>

              <p className="product-description">{product.description}</p>

              <div className="product-meta">
                <div className="product-meta-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                    <line x1="7" y1="7" x2="7.01" y2="7"></line>
                  </svg>
                  <span>Chất liệu: {product.material}</span>
                </div>
                <div className="product-meta-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  </svg>
                  <span>Kích thước: {product.size}</span>
                </div>
                <div className="product-meta-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Bảo hành: 10 năm</span>
                </div>
              </div>

              <div style={{ marginBottom: "var(--space-xl)" }}>
                <h4 style={{ marginBottom: "var(--space-md)", fontFamily: "var(--font-heading)" }}>
                  Đặc điểm nổi bật:
                </h4>
                <ul style={{ listStyle: "none", display: "grid", gap: "var(--space-sm)" }}>
                  {product.features.map((feature, index) => (
                    <li 
                      key={index}
                      style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "var(--space-sm)",
                        color: "var(--color-text-secondary)"
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--color-gold-primary)" stroke="none">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="product-actions">
                <button className="btn btn-primary btn-lg">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                  Thêm Vào Giỏ Hàng
                </button>
                <button className="btn btn-secondary btn-lg">
                  Liên Hệ Tư Vấn
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
