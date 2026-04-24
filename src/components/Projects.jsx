const projects = [
  {
    title: '云端笔记应用',
    desc: '基于 Cloudflare Workers + D1 构建的全栈笔记应用，支持 Markdown 编辑和实时同步。',
    tags: ['React', 'Cloudflare Workers', 'D1', 'Hono'],
    link: '#',
  },
  {
    title: '短链接服务',
    desc: '高性能短链接生成器，使用 KV 存储实现毫秒级重定向，日均处理 10 万+ 请求。',
    tags: ['TypeScript', 'Cloudflare KV', 'Workers'],
    link: '#',
  },
  {
    title: '开源组件库',
    desc: '面向 React 生态的 UI 组件库，提供 20+ 精心设计的组件，支持主题定制。',
    tags: ['React', 'Storybook', 'Rollup'],
    link: '#',
  },
  {
    title: '实时聊天系统',
    desc: '基于 WebSocket 的即时通讯应用，支持群聊、文件分享和消息已读状态。',
    tags: ['Node.js', 'Socket.io', 'MongoDB'],
    link: '#',
  },
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <h2 className="section-title">项目</h2>
      <div className="projects-grid">
        {projects.map(project => (
          <a key={project.title} href={project.link} className="project-card">
            <div className="project-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
            </div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.desc}</p>
            <div className="project-tags">
              {project.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
