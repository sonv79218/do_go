import { useParams, Link } from "react-router-dom";
import { products } from "../../data/products";

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(price) + " ₫";
}

export default function ProductsByStyle() {
  const { style } = useParams();

  const list = products.filter((p) => p.style === style);

  const styleNames = {
    "hien-dai": "Hiện Đại",
    "hoang-gia": "Hoàng Gia",
    "tan-co-dien": "Tân Cổ Điển",
    "truyen-thong": "Truyền Thống",
  };

  const styleName = styleNames[style] || style;

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">Phong Cách {styleName}</h1>
            <p className="page-header-subtitle">
              Khám phá bộ sưu tập nội thất {styleName.toLowerCase()}
            </p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <Link to="/phong-cach">Phong cách</Link>
              <span className="breadcrumb-separator">/</span>
              <span>{styleName}</span>
            </nav>
          </div>
        </div>
      </div>

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Bộ Sưu Tập</span>
            <h2 className="section-title">Sản Phẩm {styleName}</h2>
            <div className="section-divider"></div>
            <p className="section-description">
              {list.length} sản phẩm được tìm thấy
            </p>
          </div>

          {list.length > 0 ? (
            <div className="grid grid-4" style={{ gap: "var(--space-lg)" }}>
              {list.map((product) => (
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
              <p className="card-description">
                Hiện chưa có sản phẩm nào theo phong cách này.
              </p>
              <Link to="/san-pham" className="btn btn-primary" style={{ marginTop: "var(--space-lg)" }}>
                Xem Tất Cả Sản Phẩm
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
