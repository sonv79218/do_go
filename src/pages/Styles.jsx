import { Link } from "react-router-dom";
import { styles } from "../data/styles";

export default function Styles() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">Phong Cách Nội Thất</h1>
            <p className="page-header-subtitle">
              Khám phá các phong cách thiết kế đa dạng
            </p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <span>Phong cách</span>
            </nav>
          </div>
        </div>
      </div>

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Bộ Sưu Tập</span>
            <h2 className="section-title">Phong Cách Thiết Kế</h2>
            <div className="section-divider"></div>
            <p className="section-description">
              Tìm kiếm phong cách phù hợp với cá tính và không gian sống của bạn
            </p>
          </div>

          <div className="style-grid">
            {styles.map((style) => (
              <Link key={style.id} to={`/phong-cach/${style.slug}`}>
                <article className="card">
                  <div className="card-image" style={{ aspectRatio: "4/3" }}>
                    <img src={style.image} alt={style.name} />
                  </div>
                  <div className="card-content">
                    <h3 className="card-title">{style.name}</h3>
                    <p className="card-description">{style.description}</p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Cần Tư Vấn Phong Cách?</h2>
          <p className="cta-description">
            Đội ngũ kiến trúc sư của chúng tôi sẽ giúp bạn chọn phong cách phù hợp nhất.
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
