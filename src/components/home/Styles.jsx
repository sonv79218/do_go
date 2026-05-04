import { styles } from "../../data/styles";
import { Link } from "react-router-dom";

export default function Styles() {
  return (
    <section className="section" style={{ background: "var(--color-cream)" }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Phong Cách Thiết Kế</span>
          <h2 className="section-title">Phong Cách Nội Thất</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            Tìm kiếm phong cách phù hợp với cá tính và sở thích của bạn
          </p>
        </div>

        <div className="grid grid-4" style={{ gap: "var(--space-lg)" }}>
          {styles.map((style) => (
            <Link key={style.id} to={`/phong-cach/${style.slug}`}>
              <article className="card style-card">
                <div className="card-image" style={{ aspectRatio: "1" }}>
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
  );
}
