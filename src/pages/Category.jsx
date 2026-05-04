import { Link } from "react-router-dom";
import { categories } from "../data/categories";

export default function Category() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">Danh Mục Sản Phẩm</h1>
            <p className="page-header-subtitle">
              Lựa chọn nội thất theo không gian
            </p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <span>Danh mục</span>
            </nav>
          </div>
        </div>
      </div>

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Không Gian</span>
            <h2 className="section-title">Khám Phá Theo Không Gian</h2>
            <div className="section-divider"></div>
            <p className="section-description">
              Tìm kiếm sản phẩm nội thất phù hợp cho từng không gian trong ngôi nhà
            </p>
          </div>

          <div className="category-grid">
            {categories.map((cat) => (
              <Link key={cat.id} to={`/san-pham/${cat.slug}`}>
                <article className="card category-card">
                  <div className="card-image">
                    <img src={cat.image} alt={cat.name} />
                  </div>
                  <div className="card-overlay">
                    <div>
                      <h3 className="card-title">{cat.name}</h3>
                      <p className="card-count">Khám phá ngay</p>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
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
              <h3 className="feature-title">Sản Phẩm Đa Dạng</h3>
              <p className="feature-description">
                Hơn 500+ sản phẩm nội thất cao cấp
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3 className="feature-title">Cam Kết Chất Lượng</h3>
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
              <h3 className="feature-title">Giao Hàng Toàn Quốc</h3>
              <p className="feature-description">
                Miễn phí vận chuyển nội thành
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
