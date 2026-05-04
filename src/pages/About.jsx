import { Link } from "react-router-dom";

export default function About() {
  return (
    <div>
      {/* HEADER */}
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">Về Chúng Tôi</h1>
            <p className="page-header-subtitle">
              Hơn 20 năm kinh nghiệm trong ngành nội thất gỗ cao cấp
            </p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <span>Về chúng tôi</span>
            </nav>
          </div>
        </div>
      </div>

      {/* STORY */}
      <section className="section" style={{ background: "var(--color-white)" }}>
        <div className="container">
          <div className="grid grid-2" style={{ gap: "var(--space-3xl)", alignItems: "center" }}>

            <div>
              <span className="section-label">Câu Chuyện Của Chúng Tôi</span>
              <h2 className="section-title" style={{ textAlign: "left" }}>
                Nghệ Nhân Gỗ Việt
              </h2>

              <div className="section-divider" style={{ margin: "var(--space-lg) 0" }}></div>

              <p className="card-description">
                Thành lập từ năm <b>2004</b>, chúng tôi bắt đầu từ một xưởng gỗ nhỏ tại Đồng Kỵ.
              </p>

              <p className="card-description">
                Sau hơn <b>20 năm phát triển</b>, chúng tôi đã hoàn thiện hơn <b>15.000+ công trình nội thất</b> trên toàn quốc.
              </p>

              <p className="card-description">
                Từ phòng khách, phòng ngủ đến các công trình biệt thự, lâu đài – mỗi sản phẩm đều mang dấu ấn thủ công tinh xảo của nghệ nhân Việt.
              </p>

              <p className="card-description">
                Chúng tôi không chỉ làm nội thất — chúng tôi tạo nên giá trị sống.
              </p>
            </div>

            <div style={{ borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
              <img
                src="https://picsum.photos/seed/workshop/800/600"
                alt="Workshop"
                style={{ width: "100%" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container">
          <div className="grid grid-4 text-center">

            <div>
              <h2>20+</h2>
              <p>Năm kinh nghiệm</p>
            </div>

            <div>
              <h2>15.000+</h2>
              <p>Công trình hoàn thiện</p>
            </div>

            <div>
              <h2>120+</h2>
              <p>Nghệ nhân lành nghề</p>
            </div>

            <div>
              <h2>63</h2>
              <p>Tỉnh thành phục vụ</p>
            </div>

          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Giá Trị Cốt Lõi</span>
            <h2 className="section-title">Cam Kết Của Chúng Tôi</h2>
            <div className="section-divider"></div>
          </div>

          <div className="features-grid">

            <div className="feature-item">
              <h3>Chất Lượng Thủ Công</h3>
              <p>Mỗi sản phẩm đều được chế tác thủ công 100% bởi nghệ nhân nhiều năm kinh nghiệm.</p>
            </div>

            <div className="feature-item">
              <h3>Gỗ Tự Nhiên Cao Cấp</h3>
              <p>Sử dụng gỗ hương, gõ đỏ, óc chó nhập khẩu đạt chuẩn chất lượng xuất khẩu.</p>
            </div>

            <div className="feature-item">
              <h3>Thiết Kế Độc Bản</h3>
              <p>Mỗi sản phẩm đều có thiết kế riêng, phù hợp từng không gian khách hàng.</p>
            </div>

          </div>
        </div>
      </section>

      {/* WORKSHOP */}
      <section className="section" style={{ background: "var(--color-white)" }}>
        <div className="container">

          <div className="grid grid-2" style={{ gap: "3rem", alignItems: "center" }}>

            <img
              src="https://picsum.photos/seed/factory/800/600"
              alt="Xưởng sản xuất"
              style={{ width: "100%", borderRadius: "12px" }}
            />

            <div>
              <h2>Xưởng Sản Xuất Riêng</h2>
              <p>
                Chúng tôi sở hữu xưởng sản xuất hơn <b>5.000m²</b> tại Hà Nội,
                trang bị máy móc hiện đại kết hợp kỹ thuật thủ công truyền thống.
              </p>

              <ul>
                <li>✔ Cắt CNC chính xác</li>
                <li>✔ Sơn PU cao cấp 5 lớp</li>
                <li>✔ Kiểm định chất lượng từng sản phẩm</li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Bạn Cần Tư Vấn?</h2>
          <p className="cta-description">
            Chúng tôi sẵn sàng thiết kế nội thất theo yêu cầu riêng của bạn.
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