import banner1 from "../../assets/images/banners/image.png";
import banner2 from "../../assets/images/banners/banner2.jpg";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <img src={banner1} alt="Luxury Furniture" />
      </div>
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content hero-center">
          <span className="hero-subtitle">Nội Thất Cao Cấp</span>
          <h1 className="hero-title">
            Tinh Hoa <span>Gỗ Việt</span>
          </h1>
          <p className="hero-description">
            Khám phá bộ sưu tập nội thất gỗ cao cấp được chế tác tinh xảo, 
            mang đến vẻ đẹp sang trọng cho không gian sống của bạn.
          </p>
          <div className="hero-buttons">
            <Link to="/san-pham" className="btn btn-primary btn-lg">
              Khám Phá Bộ Sưu Tập
            </Link>
            <Link to="/lien-he" className="btn btn-secondary btn-lg">
              Liên Hệ Tư Vấn
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
