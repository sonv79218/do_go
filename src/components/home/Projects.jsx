import { Link } from "react-router-dom";
import { projects } from "../../data/projects";

export default function Projects() {
  return (
    <section className="section" style={{ background: "var(--color-white)" }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Dự Án Thực Tế</span>
          <h2 className="section-title">Công Trình Đã Hoàn Thành</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            Những công trình nội thất cao cấp mà chúng tôi đã thực hiện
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
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="text-center mt-2xl">
          <Link to="/du-an" className="btn btn-outline">
            Xem Tất Cả Dự Án
          </Link>
        </div>
      </div>
    </section>
  );
}
