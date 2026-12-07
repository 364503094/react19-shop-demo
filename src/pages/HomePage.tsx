export default function HomePage() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero__banner">轮播图占位</div>
        <div className="home-hero__side">
          <div className="home-hero__promo">促销卡 1</div>
          <div className="home-hero__promo">促销卡 2</div>
        </div>
      </section>

      <section>
        <h2 className="home-section__title">分类</h2>
        <div className="home-category-grid">
          {Array.from({ length: 10 }).map((_, i) => (
            <div className="home-category-item" key={i}>分类 {i + 1}</div>
          ))}
        </div>
      </section>
    </div>
  )
}