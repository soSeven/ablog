export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <p className="hero-greeting">你好，我是</p>
        <h1 className="hero-name">张三</h1>
        <h2 className="hero-title">全栈开发工程师</h2>
        <p className="hero-desc">
          热爱技术，专注于构建优雅、高性能的 Web 应用。
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">查看项目</a>
          <a href="#contact" className="btn btn-outline">联系我</a>
        </div>
      </div>
      <div className="hero-bg">
        <div className="hero-circle c1" />
        <div className="hero-circle c2" />
        <div className="hero-circle c3" />
      </div>
    </section>
  );
}
