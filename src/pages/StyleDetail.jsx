import { useParams, Link } from "react-router-dom";
import { styles } from "../data/styles";
import { products } from "../data/products";

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(price) + " ₫";
}

export default function StyleDetail() {
  const { style } = useParams();

  const styleData = styles.find((s) => s.slug === style);

  if (!styleData) {
    return (
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">Không Tìm Thấy Phong Cách</h1>
            <p className="page-header-subtitle">
              Phong cách bạn đang tìm kiếm không tồn tại
            </p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <span>Phong cách</span>
            </nav>
          </div>
        </div>
      </div>
    );
  }

  const styleProducts = products.filter((p) => p.style === style);

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">Phong Cách {styleData.name}</h1>
            <p className="page-header-subtitle">
              Khám phá bộ sưu tập nội thất {styleData.name.toLowerCase()}
            </p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <Link to="/phong-cach">Phong cách</Link>
              <span className="breadcrumb-separator">/</span>
              <span>{styleData.name}</span>
            </nav>
          </div>
        </div>
      </div>

      <section className="section" style={{ background: "var(--color-white)" }}>
        <div className="container">
          <div className="grid grid-2" style={{ gap: "var(--space-3xl)", alignItems: "center" }}>
            <div>
              <span className="section-label">Phong Cách</span>
              <h2 className="section-title" style={{ textAlign: "left" }}>
                {styleData.name}
              </h2>
              <div className="section-divider" style={{ margin: "var(--space-lg) 0" }}></div>
              <p className="card-description" style={{ marginBottom: "var(--space-xl)" }}>
                {styleData.description}
              </p>
              <Link to="/san-pham" className="btn btn-primary">
                Xem Tất Cả Sản Phẩm
              </Link>
            </div>
            <div style={{ borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
              <img 
                src={styleData.image} 
                alt={styleData.name}
                style={{ width: "100%", height: "auto" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Bộ Sưu Tập</span>
            <h2 className="section-title">Sản Phẩm {styleData.name}</h2>
            <div className="section-divider"></div>
            <p className="section-description">
              {styleProducts.length > 0
                ? `${styleProducts.length} sản phẩm được tìm thấy`
                : "Không có sản phẩm nào"}
            </p>
          </div>

          {styleProducts.length > 0 ? (
            <div className="grid grid-4" style={{ gap: "var(--space-lg)" }}>
              {styleProducts.map((product) => (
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
                Phong cách này hiện chưa có sản phẩm. Vui lòng quay lại sau.
              </p>
              <Link to="/san-pham" className="btn btn-primary">
                Xem Tất Cả Sản Phẩm
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Bạn Thích Phong Cách Này?</h2>
          <p className="cta-description">
            Đội ngũ tư vấn của chúng tôi sẽ giúp bạn chọn sản phẩm phù hợp.
          </p>
          <div className="cta-buttons">
            <Link to="/lien-he" className="btn btn-primary btn-lg">
              Đặt Lịch Tư Vấn
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
