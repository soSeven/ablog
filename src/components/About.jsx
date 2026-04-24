export default function About() {
  return (
    <section className="section" id="about">
      <h2 className="section-title">关于我</h2>
      <div className="about-grid">
        <div className="about-text">
          <p>
            我是一名拥有 5 年经验的全栈开发工程师，擅长使用现代 Web 技术构建高性能应用。
            我对代码质量和用户体验有着极高的追求。
          </p>
          <p>
            工作之余，我热衷于开源项目和技术写作，乐于与社区分享所学。
            我相信好的软件不仅能解决问题，更能带来愉悦的使用体验。
          </p>
          <div className="about-stats">
            <div className="stat">
              <span className="stat-number">5+</span>
              <span className="stat-label">年经验</span>
            </div>
            <div className="stat">
              <span className="stat-number">30+</span>
              <span className="stat-label">完成项目</span>
            </div>
            <div className="stat">
              <span className="stat-number">10+</span>
              <span className="stat-label">开源贡献</span>
            </div>
          </div>
        </div>
        <div className="about-image">
          <div className="about-avatar">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="95" fill="#1a1a2e" stroke="#6c63ff" strokeWidth="3" />
              <circle cx="100" cy="80" r="30" fill="#6c63ff" />
              <ellipse cx="100" cy="155" rx="50" ry="30" fill="#6c63ff" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
