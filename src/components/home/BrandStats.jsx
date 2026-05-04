export default function BrandStats() {
  const stats = [
    { value: "20+", label: "Năm kinh nghiệm", icon: "★" },
    { value: "15.000+", label: "Khách hàng", icon: "♥" },
    { value: "5.000m²", label: "Xưởng sản xuất", icon: "◆" },
    { value: "100%", label: "Gỗ tự nhiên", icon: "●" },
  ];

  return (
    <section className="brand-stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
