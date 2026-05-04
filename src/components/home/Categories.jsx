import { categories } from "../../data/categories";
import { Link } from "react-router-dom";

export default function Categories() {
  return (
    <section className="section" style={{ background: "var(--color-cream)" }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Danh Mục Sản Phẩm</span>
          <h2 className="section-title">Khám Phá Theo Không Gian</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            Lựa chọn nội thất phù hợp cho từng không gian trong ngôi nhà của bạn
          </p>
        </div>

        <div className="grid grid-3" style={{ gap: "var(--space-lg)" }}>
          {categories.map((cat) => (
            <Link key={cat.id} to={`/san-pham/${cat.slug}`}>
              <article className="card category-card">
                <div className="card-image">
                  <img src={cat.image} alt={cat.name} />
                </div>
                <div className="card-overlay">
                  <div>
                    <h3 className="card-title">{cat.name}</h3>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
