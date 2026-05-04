import { Link } from "react-router-dom";

export default function AboutPreview() {
  return (
    <section className="section about-preview" style={{ background: "var(--color-white)" }}>
      <div className="container">
        <div className="about-preview-grid">
          <div className="about-preview-content">
            <span className="section-label">Về Chúng Tôi</span>
            <h2 className="section-title">Hơn 20 Năm Gìn Giữ Nghề Gỗ Việt</h2>
            <div className="section-divider" style={{ margin: "var(--space-lg) 0" }}></div>
            <p className="about-preview-text">
              <strong>Đồ Gỗ Nội Thất</strong> tự hào là doanh nghiệp nội thất gỗ cao cấp hàng đầu Việt Nam. 
              Với xưởng sản xuất rộng 5.000m² và đội ngũ nghệ nhân lành nghề, chúng tôi mang đến 
              những sản phẩm nội thất tinh xảo từ 100% gỗ tự nhiên.
            </p>
            <p className="about-preview-text">
              Mỗi sản phẩm đều trải qua quy trình chế tác tỉ mỉ, từ khâu chọn gỗ, xẻ ván, sấy khô, 
              đục chạm đến hoàn thiện - đảm bảo chất lượng và độ bền vượt thời gian.
            </p>
            <div className="about-preview-features">
              <div className="about-feature">
                <span className="about-feature-icon">✓</span>
                <span>Gỗ tự nhiên 100%</span>
              </div>
              <div className="about-feature">
                <span className="about-feature-icon">✓</span>
                <span>Bảo hành 5-10 năm</span>
              </div>
              <div className="about-feature">
                <span className="about-feature-icon">✓</span>
                <span>Thiết kế theo yêu cầu</span>
              </div>
              <div className="about-feature">
                <span className="about-feature-icon">✓</span>
                <span>Lắp đặt tận nơi</span>
              </div>
            </div>
            <Link to="/ve-chung-toi" className="btn btn-dark">
              Tìm Hiểu Thêm
            </Link>
          </div>
          <div className="about-preview-images">
            <div className="about-image-main">
              <img 
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop" 
                alt="Showroom nội thất cao cấp" 
              />
            </div>
            <div className="about-image-secondary">
              <img 
                src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=400&h=300&fit=crop" 
                alt="Xưởng sản xuất gỗ" 
              />
            </div>
            <div className="about-badge">
              <span className="about-badge-number">20+</span>
              <span className="about-badge-text">Năm kinh nghiệm</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
