import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <section className="cta-section">
      <div className="container">
        <h2 className="cta-title">Bắt Đầu Thiết Kế Ngôi Nhà Mơ Ước</h2>
        <p className="cta-description">
          Hãy để chúng tôi đồng hành cùng bạn trong hành trình tạo nên 
          không gian sống hoàn hảo với những sản phẩm nội thất gỗ cao cấp.
        </p>
        <div className="cta-buttons">
          <Link to="/lien-he" className="btn btn-primary btn-lg">
            Đặt Lịch Tư Vấn
          </Link>
          <Link to="/san-pham" className="btn btn-secondary btn-lg">
            Xem Sản Phẩm
          </Link>
        </div>
      </div>
    </section>
  );
}
