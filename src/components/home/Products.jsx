import { Link } from "react-router-dom";
import { products } from "../../data/products";

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(price) + " ₫";
}

export default function Products() {
  const featuredProducts = products.filter((p) => p.isFeatured);

  return (
    <section className="section" style={{ background: "var(--color-white)" }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Sản Phẩm Nổi Bật</span>
          <h2 className="section-title">Bộ Sưu Tập Đặc Biệt</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            Những sản phẩm được lựa chọn kỹ lưỡng về chất lượng và thiết kế
          </p>
        </div>

        <div className="grid grid-4" style={{ gap: "var(--space-lg)" }}>
          {featuredProducts.map((product) => (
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

        <div className="text-center mt-2xl">
          <Link to="/san-pham" className="btn btn-dark">
            Xem Tất Cả Sản Phẩm
          </Link>
        </div>
      </div>
    </section>
  );
}
