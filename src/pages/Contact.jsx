import { useState } from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">Liên Hệ</h1>
            <p className="page-header-subtitle">
              Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn
            </p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <span>Liên hệ</span>
            </nav>
          </div>
        </div>
      </div>

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container">
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
            gap: "var(--space-3xl)", 
            alignItems: "start" 
          }}>
            <div>
              <span className="section-label">Thông Tin Liên Hệ</span>
              <h2 className="section-title" style={{ textAlign: "left" }}>
                Kết Nối Với Chúng Tôi
              </h2>
              <div className="section-divider" style={{ margin: "var(--space-lg) 0" }}></div>

              <div style={{ marginTop: "var(--space-xl)" }}>
                <div className="product-meta-item" style={{ marginBottom: "var(--space-lg)" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <div>
                    <strong style={{ display: "block", marginBottom: "4px" }}>Địa chỉ showroom</strong>
                    Đồng Kỵ - Từ Sơn - Bắc Ninh
                  </div>
                </div>

                <div className="product-meta-item" style={{ marginBottom: "var(--space-lg)" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <div>
                    <strong style={{ display: "block", marginBottom: "4px" }}>Hotline</strong>
                    0901 234 567
                  </div>
                </div>

                <div className="product-meta-item" style={{ marginBottom: "var(--space-lg)" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  <div>
                    <strong style={{ display: "block", marginBottom: "4px" }}>Giờ làm việc</strong>
                    Thứ 2 - Thứ 7: 8:00 - 18:00
                  </div>
                </div>

                <div className="product-meta-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <div>
                    <strong style={{ display: "block", marginBottom: "4px" }}>Email</strong>
                    contact@dogonoithat.vn
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "var(--space-xl)", padding: "var(--space-lg)", background: "var(--color-white)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-card)" }}>
                <h4 style={{ fontFamily: "var(--font-heading)", marginBottom: "var(--space-md)" }}>
                  Showroom Trưng Bày
                </h4>
                <p className="card-description" style={{ marginBottom: 0 }}>
                  Hãy đến thăm showroom của chúng tôi để trải nghiệm trực tiếp 
                  các sản phẩm nội thất cao cấp.
                </p>
              </div>
            </div>

            <div>
              <div className="card" style={{ padding: "var(--space-2xl)" }}>
                <h3 style={{ fontFamily: "var(--font-heading)", marginBottom: "var(--space-xl)" }}>
                  Gửi Tin Nhắn Cho Chúng Tôi
                </h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Họ và tên</label>
                    <input
                      type="text"
                      name="name"
                      className="form-input"
                      placeholder="Nhập họ và tên của bạn"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-input"
                      placeholder="Nhập địa chỉ email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Số điện thoại</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-input"
                      placeholder="Nhập số điện thoại"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Nội dung</label>
                    <textarea
                      name="message"
                      className="form-textarea"
                      placeholder="Viết nội dung tin nhắn của bạn..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%" }}>
                    Gửi Tin Nhắn
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--color-white)", padding: "var(--space-3xl) 0" }}>
        <div className="container">
          <div style={{ borderRadius: "var(--radius-lg)", overflow: "hidden", height: "400px", background: "var(--color-cream-dark)" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4476!2d106.6987!3d10.7722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ2JzE3LjIiTiAxMDbCsDQxJzU1LjgiRQ!5e0!3m2!1svi!2s!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Vị trí showroom"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
