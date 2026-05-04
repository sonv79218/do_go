export default function VideoSection() {
  return (
    <section 
      className="section" 
      style={{ 
        background: "var(--color-wood-dark)",
        padding: "var(--space-4xl) 0"
      }}
    >
      <div className="container">
        <div className="text-center">
          <span 
            className="section-label" 
            style={{ color: "var(--color-gold-light)" }}
          >
            Video Giới Thiệu
          </span>
          <h2 
            className="section-title" 
            style={{ color: "var(--color-white)" }}
          >
            Cùng Trải Nghiệm
          </h2>
          <div className="section-divider"></div>
          
          <div 
            style={{
              maxWidth: "800px",
              margin: "0 auto",
              borderRadius: "var(--radius-lg)",
              overflow: "hidden",
              boxShadow: "var(--shadow-xl)"
            }}
          >
            <div 
              style={{
                aspectRatio: "16/9",
                background: "var(--color-black-secondary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <button 
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background: "var(--color-gold-primary)",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all var(--transition-base)"
                }}
                aria-label="Play video"
              >
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="var(--color-black-primary)"
                >
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
