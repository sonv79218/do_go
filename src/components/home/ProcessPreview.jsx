import { Link } from "react-router-dom";

export default function ProcessPreview() {
  const steps = [
    { icon: "💬", title: "Tư Vấn", desc: "Lắng nghe nhu cầu" },
    { icon: "✏️", title: "Thiết Kế", desc: "3D minh họa" },
    { icon: "🔨", title: "Sản Xuất", desc: "Chế tác tỉ mỉ" },
    { icon: "🚚", title: "Bàn Giao", desc: "Lắp đặt hoàn thiện" },
    { icon: "🛡️", title: "Bảo Hành", desc: "Hậu mãi chu đáo" },
  ];

  return (
    <section className="section process-preview" style={{ background: "var(--color-cream)" }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Quy Trình Dịch Vụ</span>
          <h2 className="section-title">5 Bước Chuyên Nghiệp</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            Từ tư vấn đến bàn giao, chúng tôi đồng hành cùng bạn trong suốt hành trình
          </p>
        </div>

        <div className="process-steps">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="process-step-connector">
                <div className="process-step-number">{index + 1}</div>
                {index < steps.length - 1 && <div className="process-step-line"></div>}
              </div>
              <div className="process-step-icon">{step.icon}</div>
              <h3 className="process-step-title">{step.title}</h3>
              <p className="process-step-desc">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-2xl">
          <Link to="/quy-trinh" className="btn btn-outline">
            Xem Chi Tiết Quy Trình
          </Link>
        </div>
      </div>
    </section>
  );
}
