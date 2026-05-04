import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">Dự Án Thi Công</h1>
            <p className="page-header-subtitle">
              Những công trình nội thất cao cấp đã hoàn thành
            </p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <span>Dự án</span>
            </nav>
          </div>
        </div>
      </div>

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Portfolio</span>
            <h2 className="section-title">Dự Án Đã Hoàn Thành</h2>
            <div className="section-divider"></div>
            <p className="section-description">
              Khám phá những công trình nội thất gỗ cao cấp mà chúng tôi đã thực hiện
            </p>
          </div>

          <div className="grid grid-2" style={{ gap: "var(--space-xl)" }}>
            {projects.map((project) => (
              <Link key={project.id} to={`/du-an/${project.slug}`}>
                <article className="card">
                  <div className="card-image" style={{ aspectRatio: "16/10" }}>
                    <img src={project.images[0]} alt={project.name} />
                  </div>
                  <div className="card-content">
                    <span className="card-category">{project.location}</span>
                    <h3 className="card-title">{project.name}</h3>
                    <p className="card-description">{project.description}</p>
                    <span className="btn btn-sm btn-outline" style={{ marginTop: "var(--space-md)" }}>
                      Xem chi tiết
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Bạn Có Dự Án Cần Thi Công?</h2>
          <p className="cta-description">
            Liên hệ ngay để được tư vấn và báo giá chi tiết.
          </p>
          <div className="cta-buttons">
            <Link to="/lien-he" className="btn btn-primary btn-lg">
              Liên Hệ Ngay
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
