import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">Không Tìm Thấy Dự Án</h1>
            <p className="page-header-subtitle">
              Dự án bạn đang tìm kiếm không tồn tại
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">{project.name}</h1>
            <p className="page-header-subtitle">{project.location}</p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <Link to="/du-an">Dự án</Link>
              <span className="breadcrumb-separator">/</span>
              <span>{project.name}</span>
            </nav>
          </div>
        </div>
      </div>

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container">
          <div className="grid grid-2" style={{ gap: "var(--space-3xl)", alignItems: "start" }}>
            <div>
              <div className="card" style={{ overflow: "hidden" }}>
                <div style={{ aspectRatio: "16/10" }}>
                  <img 
                    src={project.images[0]} 
                    alt={project.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </div>
            </div>

            <div>
              <span className="section-label">Thông Tin Dự Án</span>
              <h2 className="section-title" style={{ textAlign: "left" }}>
                {project.name}
              </h2>
              <div className="section-divider" style={{ margin: "var(--space-lg) 0" }}></div>

              <div style={{ marginBottom: "var(--space-xl)" }}>
                <div className="product-meta-item" style={{ marginBottom: "var(--space-md)" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span>Địa điểm: {project.location}</span>
                </div>
                <div className="product-meta-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Hoàn thành: 2025</span>
                </div>
              </div>

              <p className="card-description" style={{ marginBottom: "var(--space-xl)" }}>
                {project.description}
              </p>

              <h4 style={{ fontFamily: "var(--font-heading)", marginBottom: "var(--space-md)" }}>
                Đặc điểm nổi bật:
              </h4>
              <ul style={{ listStyle: "none", display: "grid", gap: "var(--space-sm)", marginBottom: "var(--space-xl)" }}>
                {["Thiết kế theo yêu cầu", "Chất liệu cao cấp", "Bảo hành dài hạn", "Hoàn thiện tinh xảo"].map((item, index) => (
                  <li 
                    key={index}
                    style={{ 
                      display: "flex", 
                      alignItems: "center", 
                      gap: "var(--space-sm)",
                      color: "var(--color-text-secondary)"
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--color-gold-primary)" stroke="none">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex gap-md">
                <Link to="/lien-he" className="btn btn-primary">
                  Tư Vấn Dự Án Tương Tự
                </Link>
                <Link to="/san-pham" className="btn btn-outline">
                  Xem Sản Phẩm
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Bạn Có Dự Án Cần Thi Công?</h2>
          <p className="cta-description">
            Đội ngũ chuyên gia của chúng tôi sẵn sàng hỗ trợ bạn.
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
