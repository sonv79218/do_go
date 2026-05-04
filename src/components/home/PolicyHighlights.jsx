import { Link } from "react-router-dom";

export default function PolicyHighlights() {
  const policies = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      ),
      title: "Bảo Hành Dài Hạn",
      desc: "Bảo hành 5-10 năm cho sản phẩm gỗ tự nhiên",
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="1" y="3" width="15" height="13"></rect>
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
          <circle cx="5.5" cy="18.5" r="2.5"></circle>
          <circle cx="18.5" cy="18.5" r="2.5"></circle>
        </svg>
      ),
      title: "Giao Hàng Toàn Quốc",
      desc: "Miễn phí giao hàng nội thành, phí ưu đãi các tỉnh",
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
      ),
      title: "Hỗ Trợ 24/7",
      desc: "Đội ngũ tư vấn luôn sẵn sàng hỗ trợ mọi lúc",
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
        </svg>
      ),
      title: "Lắp Đặt Tận Nơi",
      desc: "Đội ngũ thi công chuyên nghiệp, lắp đặt hoàn thiện",
    },
  ];

  return (
    <section className="section policy-highlights" style={{ background: "var(--color-wood-dark)" }}>
      <div className="container">
        <div className="section-header" style={{ color: "var(--color-white)" }}>
          <span className="section-label" style={{ color: "var(--color-gold-primary)" }}>Cam Kết</span>
          <h2 className="section-title" style={{ color: "var(--color-white)" }}>Chính Sách Hỗ Trợ</h2>
          <div className="section-divider"></div>
          <p className="section-description" style={{ color: "rgba(255,255,255,0.8)" }}>
            Mua sắm dễ dàng với những ưu đãi và hỗ trợ tốt nhất
          </p>
        </div>

        <div className="policies-grid">
          {policies.map((policy, index) => (
            <div key={index} className="policy-item">
              <div className="policy-icon">{policy.icon}</div>
              <h3 className="policy-title">{policy.title}</h3>
              <p className="policy-desc">{policy.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-2xl">
          <Link to="/chinh-sach" className="btn btn-secondary btn-lg">
            Xem Chi Tiết Chính Sách
          </Link>
        </div>
      </div>
    </section>
  );
}
