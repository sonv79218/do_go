import { useState } from "react";
import { Link } from "react-router-dom";

const tabs = {
  guide: {
    title: "Hướng Dẫn Mua Hàng Trực Tuyến",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
      </svg>
    ),
    content: [
      {
        step: "01",
        title: "Chọn Sản Phẩm",
        description: "Khám phá bộ sưu tập nội thất đa dạng từ phòng khách, phòng ngủ đến phòng bếp. Sử dụng bộ lọc theo danh mục, phong cách và mức giá để thu hẹp kết quả tìm kiếm. Xem chi tiết sản phẩm với hình ảnh chất lượng cao, thông số kỹ thuật và đánh giá từ khách hàng."
      },
      {
        step: "02",
        title: "Tư Vấn & Báo Giá",
        description: "Liên hệ đội ngũ tư vấn qua hotline, Zalo hoặc để lại thông tin trên website. Chúng tôi sẽ gọi lại trong vòng 30 phút để tìm hiểu nhu cầu và báo giá chi tiết. Hỗ trợ đo đạc tại nhà miễn phí cho đơn hàng từ 20 triệu đồng trở lên."
      },
      {
        step: "03",
        title: "Xác Nhận Đơn Hàng",
        description: "Sau khi duyệt báo giá, khách hàng xác nhận đặt hàng bằng cách đặt cọc 30-50% giá trị đơn hàng. Đối với sản phẩm có sẵn, thời gian giao hàng từ 7-14 ngày. Sản phẩm đặt riêng theo yêu cầu từ 14-30 ngày. Nhân viên sẽ cập nhật tiến độ qua Zalo/Email."
      },
      {
        step: "04",
        title: "Thanh Toán & Bàn Giao",
        description: "Khách hàng thanh toán số tiền còn lại trước khi giao hàng hoặc thanh toán khi nhận hàng tại showroom. Đội ngũ vận chuyển và lắp đặt chuyên nghiệp sẽ bàn giao tận nơi. Nghiệm thu kỹ lưỡng trước khi ký xác nhận hoàn thành."
      }
    ],
    paymentMethods: [
      { name: "Tiền mặt", icon: "💵" },
      { name: "Chuyển khoản", icon: "🏦" },
      { name: "Quẹt thẻ", icon: "💳" },
      { name: "Trả góp 0%", icon: "📊" }
    ]
  },
  partner: {
    title: "Trở Thành Đối Tác Kinh Doanh",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
        <circle cx="9" cy="7" r="4"></circle>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    ),
    content: [
      {
        title: "Hợp Tác Đại Lý",
        description: "Chúng tôi tìm kiếm các đại lý phân phối độc quyền tại các tỉnh thành trên toàn quốc. Đại lý được hưởng hoa hồng hấp dẫn từ 15-25% giá trị đơn hàng. Hỗ trợ đào tạo sản phẩm, marketing và showroom mẫu với chi phí ưu đãi."
      },
      {
        title: "Hợp Tác Kiến Trúc Sư",
        description: "Mời gọi kiến trúc sư, nhà thiết kế nội thất hợp tác giới thiệu sản phẩm cho khách hàng của mình. Hoa hồng giới thiệu 5-10% cho mỗi dự án thành công. Đội ngũ hỗ trợ kỹ thuật 24/7 để tư vấn sản phẩm cho khách hàng của bạn."
      },
      {
        title: "Dự Án Cộng Đồng & Khách Sạn",
        description: "Nhận báo giá đặc biệt cho các dự án quy mô lớn: khách sạn, resort, văn phòng, chung cư. Đội ngũ thiết kế riêng hỗ trợ lên phối cảnh 3D miễn phí. Thời gian sản xuất linh hoạt theo tiến độ dự án của bạn."
      },
      {
        title: "Liên Hệ Hợp Tác",
        description: "Gửi email hợp tác đến business@dogonoithat.vn hoặc hotline 0901 XXX XXX. Đội ngũ kinh doanh sẽ liên hệ trong vòng 24 giờ để trao đổi chi tiết. Công ty cam kết bảo mật thông tin và phản hồi trong thời gian sớm nhất."
      }
    ]
  }
};

export default function Policy() {
  const [activeTab, setActiveTab] = useState("guide");

  const currentTab = tabs[activeTab];

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1 className="page-header-title">Hướng Dẫn & Hợp Tác</h1>
            <p className="page-header-subtitle">
              Thông tin mua hàng và hợp tác kinh doanh cùng Đồ Gỗ Nội Thất
            </p>
            <nav className="breadcrumb">
              <Link to="/">Trang chủ</Link>
              <span className="breadcrumb-separator">/</span>
              <span>Hướng dẫn & Hợp tác</span>
            </nav>
          </div>
        </div>
      </div>

      <section className="section" style={{ background: "var(--color-cream)" }}>
        <div className="container">
          {/* Tab Navigation */}
          <div className="policy-tabs">
            {Object.entries(tabs).map(([key, tab]) => (
              <button
                key={key}
                className={`policy-tab ${activeTab === key ? "active" : ""}`}
                onClick={() => setActiveTab(key)}
              >
                <span className="policy-tab-icon">{tab.icon}</span>
                <span className="policy-tab-title">{tab.title}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="policy-content">
            <h2 className="policy-content-title">{currentTab.title}</h2>
            <div className="policy-divider"></div>
            
            {/* Guide Tab - Steps */}
            {activeTab === "guide" && (
              <>
                <div className="guide-steps">
                  {currentTab.content.map((item, index) => (
                    <div key={index} className="guide-step">
                      <div className="guide-step-number">{item.step}</div>
                      <div className="guide-step-content">
                        <h3 className="guide-step-title">{item.title}</h3>
                        <p className="guide-step-desc">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Payment Methods */}
                <div className="payment-methods">
                  <h3 className="payment-title">Phương Thức Thanh Toán</h3>
                  <div className="payment-grid">
                    {currentTab.paymentMethods.map((method, index) => (
                      <div key={index} className="payment-item">
                        <span className="payment-icon">{method.icon}</span>
                        <span className="payment-name">{method.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Partner Tab - Benefits */}
            {activeTab === "partner" && (
              <div className="partner-sections">
                {currentTab.content.map((item, index) => (
                  <div key={index} className="partner-section">
                    <div className="partner-section-icon">
                      <span>0{index + 1}</span>
                    </div>
                    <div className="partner-section-content">
                      <h3 className="partner-section-title">{item.title}</h3>
                      <p className="partner-section-desc">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* CTA */}
          <div className="policy-contact">
            <div className="policy-contact-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <div className="policy-contact-text">
              <h3>Liên Hệ Ngay Với Chúng Tôi</h3>
              <p>Đội ngũ tư vấn sẵn sàng hỗ trợ bạn 24/7</p>
            </div>
            <Link to="/lien-he" className="btn btn-primary">
              Liên Hệ Ngay
            </Link>
          </div>
        </div>
      </section>

      {/* CSS */}
      <style>{`
        .policy-tabs {
          display: flex;
          gap: var(--space-md);
          margin-bottom: var(--space-2xl);
          border-bottom: 2px solid var(--color-cream-dark);
          padding-bottom: var(--space-md);
        }

        .policy-tab {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-sm);
          padding: var(--space-lg) var(--space-md);
          background: transparent;
          border: 2px solid transparent;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-base);
          font-family: var(--font-heading);
          font-size: 0.9375rem;
          color: var(--color-text-secondary);
        }

        .policy-tab:hover {
          background: var(--color-white);
          border-color: var(--color-gold-light);
        }

        .policy-tab.active {
          background: var(--color-wood-dark);
          border-color: var(--color-wood-dark);
          color: var(--color-white);
        }

        .policy-tab-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-gold-primary);
        }

        .policy-tab.active .policy-tab-icon {
          color: var(--color-gold-primary);
        }

        .policy-content {
          background: var(--color-white);
          border-radius: var(--radius-lg);
          padding: var(--space-2xl);
          box-shadow: var(--shadow-card);
        }

        .policy-content-title {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          color: var(--color-wood-dark);
          margin-bottom: var(--space-md);
        }

        .policy-divider {
          height: 3px;
          width: 60px;
          background: var(--color-gold-primary);
          margin-bottom: var(--space-2xl);
        }

        /* Guide Steps */
        .guide-steps {
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
          margin-bottom: var(--space-2xl);
        }

        .guide-step {
          display: flex;
          gap: var(--space-lg);
          padding: var(--space-lg);
          background: var(--color-cream);
          border-radius: var(--radius-md);
          transition: all var(--transition-base);
        }

        .guide-step:hover {
          box-shadow: var(--shadow-card);
          transform: translateX(8px);
        }

        .guide-step-number {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-gold-primary);
          color: var(--color-black-primary);
          border-radius: var(--radius-md);
          font-weight: var(--fw-bold);
          fontSize: 1.25rem;
          font-family: var(--font-heading);
          flex-shrink: 0;
        }

        .guide-step-content {
          flex: 1;
        }

        .guide-step-title {
          font-family: var(--font-heading);
          font-size: 1.125rem;
          color: var(--color-wood-dark);
          margin-bottom: var(--space-xs);
        }

        .guide-step-desc {
          color: var(--color-text-secondary);
          line-height: 1.7;
          margin: 0;
        }

        /* Payment Methods */
        .payment-methods {
          padding-top: var(--space-xl);
          border-top: 1px solid var(--color-cream-dark);
        }

        .payment-title {
          font-family: var(--font-heading);
          font-size: 1.125rem;
          color: var(--color-wood-dark);
          margin-bottom: var(--space-lg);
          text-align: center;
        }

        .payment-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-md);
        }

        .payment-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-lg);
          background: var(--color-cream);
          border-radius: var(--radius-md);
          transition: all var(--transition-base);
        }

        .payment-item:hover {
          background: var(--color-wood-light);
        }

        .payment-icon {
          font-size: 1.5rem;
        }

        .payment-name {
          font-size: 0.875rem;
          color: var(--color-text-secondary);
          font-weight: 500;
        }

        /* Partner Sections */
        .partner-sections {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-xl);
        }

        .partner-section {
          display: flex;
          gap: var(--space-md);
          padding: var(--space-lg);
          background: var(--color-cream);
          border-radius: var(--radius-md);
          transition: all var(--transition-base);
        }

        .partner-section:hover {
          box-shadow: var(--shadow-card);
        }

        .partner-section-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-wood-dark);
          color: var(--color-gold-primary);
          border-radius: var(--radius-full);
          font-weight: var(--fw-bold);
          font-family: var(--font-heading);
          flex-shrink: 0;
        }

        .partner-section-content {
          flex: 1;
        }

        .partner-section-title {
          font-family: var(--font-heading);
          font-size: 1rem;
          color: var(--color-wood-dark);
          margin-bottom: var(--space-xs);
        }

        .partner-section-desc {
          color: var(--color-text-secondary);
          font-size: 0.9375rem;
          line-height: 1.6;
          margin: 0;
        }

        /* Contact CTA */
        .policy-contact {
          display: flex;
          align-items: center;
          gap: var(--space-lg);
          background: var(--color-wood-dark);
          border-radius: var(--radius-lg);
          padding: var(--space-xl);
          margin-top: var(--space-2xl);
        }

        .policy-contact-icon {
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-full);
          color: var(--color-gold-primary);
          flex-shrink: 0;
        }

        .policy-contact-text {
          flex: 1;
        }

        .policy-contact-text h3 {
          font-family: var(--font-heading);
          font-size: 1.125rem;
          color: var(--color-white);
          margin-bottom: var(--space-xs);
        }

        .policy-contact-text p {
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.9375rem;
          margin: 0;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .policy-tabs {
            flex-direction: column;
          }

          .policy-tab {
            width: 100%;
            justify-content: flex-start;
            padding: var(--space-md);
          }

          .policy-content {
            padding: var(--space-lg);
          }

          .policy-content-title {
            font-size: 1.5rem;
          }

          .guide-step {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }

          .guide-step-number {
            width: 48px;
            height: 48px;
            font-size: 1rem;
          }

          .payment-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .partner-sections {
            grid-template-columns: 1fr;
          }

          .policy-contact {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
}
