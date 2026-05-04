import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(price) + " ₫";
}

export default function ProductsByCategory() {
  const { category } = useParams();

  // Filter products by category slug
  const categoryProducts = products.filter((p) => p.category === category);

  const categoryNames = {
    "phong-khach": "Phòng Khách",
    "phong-ngu": "Phòng Ngủ",
    "phong-bep": "Phòng Bếp",
    "phong-tho": "Phòng Thờ",
    "van-phong": "Văn Phòng",
    "phong-an": "Phòng Ăn",
  };

  const categoryName = categoryNames[category] || category;

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">{categoryName}</h1>
            <p className="page-header-subtitle">
              Khám phá bộ sưu tập nội thất cho {categoryName.toLowerCase()}
            </p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <Link to="/san-pham">Sản phẩm</Link>
              <span className="breadcrumb-separator">/</span>
              <span>{categoryName}</span>
            </nav>
          </div>
        </div>
      </div>

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Bộ Sưu Tập</span>
            <h2 className="section-title">Sản Phẩm {categoryName}</h2>
            <div className="section-divider"></div>
            <p className="section-description">
              {categoryProducts.length > 0
                ? `${categoryProducts.length} sản phẩm được tìm thấy`
                : "Không có sản phẩm nào"}
            </p>
          </div>

          {categoryProducts.length > 0 ? (
            <div className="grid grid-4" style={{ gap: "var(--space-lg)" }}>
              {categoryProducts.map((product) => (
                <article key={product.id} className="card product-card">
                  <Link to={`/san-pham/detail/${product.slug}`}>
                    <div className="card-image">
                      <img src={product.cover} alt={product.name} />
                      {product.isSale && (
                        <span className="card-badge">Giảm giá</span>
                      )}
                    </div>
                    <div className="card-content">
                      <h3 className="card-title">{product.name}</h3>
                      <p className="card-description">{product.description}</p>
                      <div className="card-price">
                        {formatPrice(product.salePrice || product.price)}
                        {product.salePrice && (
                          <span className="card-price-old">
                            {formatPrice(product.price)}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center" style={{ padding: "var(--space-4xl) 0" }}>
              <div style={{ 
                width: "80px", 
                height: "80px", 
                margin: "0 auto var(--space-lg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--color-cream-dark)",
                borderRadius: "50%"
              }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </div>
              <h3 style={{ 
                fontFamily: "var(--font-heading)", 
                marginBottom: "var(--space-sm)",
                color: "var(--color-text-secondary)"
              }}>
                Không có sản phẩm nào
              </h3>
              <p className="card-description" style={{ marginBottom: "var(--space-lg)" }}>
                Danh mục này hiện chưa có sản phẩm. Vui lòng quay lại sau.
              </p>
              <Link to="/san-pham" className="btn btn-primary">
                Xem Tất Cả Sản Phẩm
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                  <line x1="7" y1="7" x2="7.01" y2="7"></line>
                </svg>
              </div>
              <h3 className="feature-title">Chất Lượng Cao</h3>
              <p className="feature-description">
                100% gỗ tự nhiên, xử lý chống mối mọt
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3 className="feature-title">Bảo Hành Dài Hạn</h3>
              <p className="feature-description">
                Bảo hành lên đến 10 năm
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
              </div>
              <h3 className="feature-title">Giao Hàng Nhanh</h3>
              <p className="feature-description">
                Giao hàng trong 7-14 ngày
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
