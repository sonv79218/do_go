export default function Blog() {
  return (
    <section className="section" style={{ background: "var(--color-cream)" }}>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Tin Tức & Cẩm Nang</span>
          <h2 className="section-title">Cập Nhật Mới Nhất</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            Những bài viết hữu ích về nội thất và phong cách sống
          </p>
        </div>

        <div className="grid grid-3" style={{ gap: "var(--space-lg)" }}>
          {[1, 2, 3].map((item) => (
            <article key={item} className="card">
              <div className="card-image" style={{ aspectRatio: "16/10" }}>
                <img 
                  src={`https://picsum.photos/seed/${item + 100}/600/400`} 
                  alt={`Tin tức ${item}`} 
                />
              </div>
              <div className="card-content">
                <span className="card-category">Tin tức</span>
                <h3 className="card-title">
                  Xu Hướng Nội Thất Gỗ Năm 2026
                </h3>
                <p className="card-description">
                  Khám phá những xu hướng thiết kế nội thất gỗ đang được ưa chuộng...
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
