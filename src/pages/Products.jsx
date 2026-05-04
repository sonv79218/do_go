import { products } from "../data/products";
import { Link } from "react-router-dom";

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(price) + " ₫";
}

export default function Products() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">Sản Phẩm Nội Thất</h1>
            <p className="page-header-subtitle">
              Khám phá bộ sưu tập nội thất gỗ cao cấp
            </p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <span>Sản phẩm</span>
            </nav>
          </div>
        </div>
      </div>

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container">
          <div className="grid grid-4" style={{ gap: "var(--space-lg)" }}>
            {products.map((product) => (
              <article key={product.id} className="card product-card">
                <Link to={`/san-pham/detail/${product.slug}`}>
                  <div className="card-image">
                    <img src={product.cover} alt={product.name} />
                    {product.isSale && (
                      <span className="card-badge">Giảm giá</span>
                    )}
                  </div>
                  <div className="card-content">
                    <span className="card-category">{product.material}</span>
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
        </div>
      </section>
    </div>
  );
}
