import { Link } from "react-router-dom";

const steps = [
  {
    number: "01",
    title: "Tư Vấn & Khảo Sát",
    description: "Đội ngũ tư vấn chuyên nghiệp sẽ tìm hiểu nhu cầu, khảo sát không gian và đưa ra giải pháp tối ưu cho ngôi nhà của bạn.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        <path d="M8 10h8"></path>
        <path d="M8 14h4"></path>
      </svg>
    ),
  },
  {
    number: "02",
    title: "Thiết Kế & Báo Giá",
    description: "Kiến trúc sư thiết kế 3D chi tiết, khách hàng duyệt maket trước khi sản xuất. Báo giá minh bạch, không phát sinh chi phí.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
        <path d="M2 2l7.586 7.586"></path>
        <circle cx="11" cy="11" r="2"></circle>
      </svg>
    ),
  },
  {
    number: "03",
    title: "Sản Xuất & Thi Công",
    description: "Đội ngũ nghệ nhân lành nghề gia công tỉ mỉ từng chi tiết. Quy trình sản xuất đạt chuẩn quốc tế, đảm bảo chất lượng.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
      </svg>
    ),
  },
  {
    number: "04",
    title: "Bàn Giao & Bảo Hành",
    description: "Vận chuyển và lắp đặt tận nơi. Nghiệm thu kỹ lưỡng trước khi bàn giao. Bảo hành lên đến 10 năm, hỗ trợ sau bán hàng 24/7.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        <polyline points="9 12 12 15 16 10"></polyline>
      </svg>
    ),
  },
];

export default function QuyTrinh() {
  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">Quy Trình Dịch Vụ</h1>
            <p className="page-header-subtitle">
              4 bước chuyên nghiệp từ tư vấn đến bàn giao
            </p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <span>Quy trình</span>
            </nav>
          </div>
        </div>
      </div>

      {/* Process Overview */}
      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Dịch Vụ Chuyên Nghiệp</span>
            <h2 className="section-title">Quy Trình Làm Việc</h2>
            <div className="section-divider"></div>
            <p className="section-description">
              Chúng tôi cam kết mang đến trải nghiệm dịch vụ hoàn hảo từ đầu đến cuối
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-4" style={{ gap: "var(--space-xl)" }}>
            {steps.map((step, index) => (
              <div key={index} className="card" style={{ textAlign: "center", padding: "var(--space-xl)" }}>
                <div style={{
                  width: "80px",
                  height: "80px",
                  margin: "0 auto var(--space-lg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "var(--color-wood-dark)",
                  borderRadius: "50%",
                  color: "var(--color-gold-primary)",
                  position: "relative"
                }}>
                  {step.icon}
                  <span style={{
                    position: "absolute",
                    top: "-8px",
                    right: "-8px",
                    width: "28px",
                    height: "28px",
                    background: "var(--color-gold-primary)",
                    color: "var(--color-black-primary)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    fontWeight: "700"
                  }}>
                    {step.number}
                  </span>
                </div>
                <h3 style={{ 
                  fontFamily: "var(--font-heading)", 
                  fontSize: "1.25rem",
                  marginBottom: "var(--space-md)",
                  color: "var(--color-wood-dark)"
                }}>
                  {step.title}
                </h3>
                <p className="card-description" style={{ margin: 0 }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Connecting Line (Desktop) */}
          <div style={{
            display: "none",
            position: "relative",
            marginTop: "-60px",
            marginBottom: "-60px",
            zIndex: -1
          }} className="process-connector">
            <div style={{
              height: "2px",
              background: "var(--color-gold-primary)",
              width: "calc(100% - 200px)",
              marginLeft: "100px"
            }} />
          </div>
        </div>
      </section>

      {/* Detailed Process */}
      <section className="section" style={{ background: "var(--color-white)" }}>
        <div className="container">
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            {steps.map((step, index) => (
              <div 
                key={index} 
                style={{
                  display: "grid",
                  gridTemplateColumns: index % 2 === 0 ? "1fr 2fr" : "2fr 1fr",
                  gap: "var(--space-2xl)",
                  alignItems: "center",
                  marginBottom: index < steps.length - 1 ? "var(--space-3xl)" : 0,
                  paddingBottom: index < steps.length - 1 ? "var(--space-3xl)" : 0,
                  borderBottom: index < steps.length - 1 ? "1px solid var(--color-cream-dark)" : "none"
                }}
                className="process-step"
              >
                <div style={{ order: index % 2 === 0 ? 1 : 2 }}>
                  <div style={{
                    width: "60px",
                    height: "60px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "var(--color-gold-primary)",
                    color: "var(--color-black-primary)",
                    borderRadius: "50%",
                    fontSize: "1.5rem",
                    fontWeight: "700",
                    fontFamily: "var(--font-heading)",
                    marginBottom: "var(--space-md)"
                  }}>
                    {step.number}
                  </div>
                  <h3 style={{ 
                    fontFamily: "var(--font-heading)", 
                    fontSize: "1.5rem",
                    marginBottom: "var(--space-md)",
                    color: "var(--color-wood-dark)"
                  }}>
                    {step.title}
                  </h3>
                  <p className="card-description">
                    {step.description}
                  </p>
                </div>
                <div style={{ 
                  order: index % 2 === 0 ? 2 : 1,
                  aspectRatio: "1",
                  background: "var(--color-cream)",
                  borderRadius: "var(--radius-lg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--color-gold-primary)"
                }}>
                  {step.icon}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Bắt Đầu Dự Án Của Bạn</h2>
          <p className="cta-description">
            Liên hệ ngay để được tư vấn miễn phí và nhận báo giá chi tiết.
          </p>
          <div className="cta-buttons">
            <Link to="/lien-he" className="btn btn-primary btn-lg">
              Liên Hệ Tư Vấn
            </Link>
            <Link to="/san-pham" className="btn btn-secondary btn-lg">
              Xem Sản Phẩm
            </Link>
          </div>
        </div>
      </section>

      {/* Add CSS for responsive */}
      <style>{`
        @media (max-width: 768px) {
          .process-connector {
            display: none !important;
          }
          .process-step {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .process-step > div {
            order: unset !important;
          }
          .process-step > div:first-child {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .process-step > div:last-child {
            order: -1 !important;
            aspect-ratio: 16/9 !important;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
