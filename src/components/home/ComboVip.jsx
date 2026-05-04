export default function ComboVip() {
  return (
    <section className="section featured-section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Combo VIP</span>
          <h2 className="section-title">Bộ Sưu Tập Đặc Biệt</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            Những bộ sản phẩm được thiết kế hoàn hảo, mang đến không gian sống đồng bộ
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                <line x1="7" y1="7" x2="7.01" y2="7"></line>
              </svg>
            </div>
            <h3 className="feature-title">Chất Lượng Cao</h3>
            <p className="feature-description">
              100% gỗ tự nhiên, được xử lý chống mối mọt và bền bỉ theo thời gian
            </p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h3 className="feature-title">Bảo Hành Dài Hạn</h3>
            <p className="feature-description">
              Bảo hành lên đến 10 năm cho các sản phẩm nội thất cao cấp
            </p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <h3 className="feature-title">Thi Công Nhanh</h3>
            <p className="feature-description">
              Đội ngũ thợ lành nghề, thi công chính xác và nhanh chóng
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
