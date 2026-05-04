export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Nguyễn Thị Lan",
      role: "Kiến trúc sư nội thất",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      content: "Tôi đã hợp tác với Đồ Gỗ Nội Thất trong nhiều dự án và luôn ấn tượng với chất lượng sản phẩm. Gỗ đẹp, gia công tinh xảo, giao hàng đúng hẹn. Đội ngũ rất chuyên nghiệp.",
      rating: 5,
    },
    {
      id: 2,
      name: "Trần Văn Minh",
      role: "Giám đốc công ty xây dựng",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      content: "Biệt thự của tôi được thiết kế nội thất bởi Đồ Gỗ Nội Thất. Kết quả vượt xa mong đợi! Từ phòng khách đến phòng thờ đều hoàn hảo. Vợ tôi rất thích ghế sofa gỗ óc chó.",
      rating: 5,
    },
    {
      id: 3,
      name: "Phạm Thu Hà",
      role: "Chủ khách sạn boutique",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      content: "Chúng tôi đặt 20 bộ nội thất phòng ngủ cho khách sạn. Đồ Gỗ Nội Thất không chỉ đảm bảo chất lượng mà còn hỗ trợ lắp đặt tận nơi. Giá cả hợp lý, dịch vụ tuyệt vời!",
      rating: 5,
    },
  ];

  return (
    <section className="section testimonials" style={{ background: "var(--color-white)" }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Khách Hàng Nói Gì</span>
          <h2 className="section-title">Đánh Giá Từ Khách Hàng</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            Sự tin tưởng của quý khách là thành công lớn nhất của chúng tôi
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item) => (
            <div key={item.id} className="testimonial-card">
              <div className="testimonial-stars">
                {[...Array(item.rating)].map((_, i) => (
                  <span key={i} className="testimonial-star">★</span>
                ))}
              </div>
              <p className="testimonial-content">"{item.content}"</p>
              <div className="testimonial-author">
                <img src={item.avatar} alt={item.name} className="testimonial-avatar" />
                <div>
                  <div className="testimonial-name">{item.name}</div>
                  <div className="testimonial-role">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
