import React, { useState, useMemo } from 'react';
import './ProjectsPage.css';

// TypeScript Definitions
export interface ProjectBlog {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full-Stack' | 'Productivity' | 'IoT & Systems';
  date: string;
  readTime: string;
  imageUrl: string;
  imageAlt: string;
  tags: string[];
  summary: string;
  metrics: { label: string; value: string }[];
  links: {
    demo: string;
    github: string;
  };
  fullBlogContent: {
    introduction: string;
    problem: string;
    architecture: string;
    results: string;
  };
}

const PROJECT_BLOGS: ProjectBlog[] = [
  {
    id: 'ecotrack',
    title: 'EcoTrack: Building a Personal Carbon Footprint Tracker',
    subtitle: 'An interactive platform translating daily habits into verifiable CO₂ reduction metrics.',
    category: 'Full-Stack',
    date: 'October 24, 2026',
    readTime: '6 min read',
    imageUrl: '5xjpgx71a035.jpg', // Replace with your local asset or hosted image URL
    imageAlt: 'Laptop on a desk showing the EcoTrack sustainability analytics dashboard',
    tags: ['React', 'TypeScript', 'Node.js', 'Chart.js', 'PostgreSQL'],
    summary:
      'EcoTrack connects utility APIs, mobility logs, and lifestyle habits to estimate real-time emissions. Designed with an incremental caching architecture and rich data visualizations.',
    metrics: [
      { label: 'CO₂ Reduced', value: '1,420 kg' },
      { label: 'Active Users', value: '12.4k' },
      { label: 'API Latency', value: '< 65ms' },
    ],
    links: {
      demo: 'https://ecotrack-demo.example.com',
      github: 'https://github.com/example/ecotrack',
    },
    fullBlogContent: {
      introduction:
        'EcoTrack was conceived to bridge the gap between abstract climate data and daily personal choices. Most carbon calculators only provide static yearly estimates, whereas EcoTrack aims for continuous, real-time feedback.',
      problem:
        'Traditional carbon accounting tools are based on tedious, manual monthly surveys. Users abandon them due to lack of immediacy and actionability. The challenge lay in ingesting disparate, non-standardized utility and commuter data feeds without causing UI lag.',
      architecture:
        'We built a responsive React + TypeScript frontend utilizing memoized canvas-based visualizations. On the server side, an event-driven Node.js service parses webhook events from energy providers and updates relational metrics on PostgreSQL with sub-second turnaround.',
      results:
        'Over 12,000 active beta users tracked their emissions, resulting in an average 18% voluntary reduction in personal carbon output over a 90-day period. Lighthouse performance scores consistently hit 98/100.',
    },
  },
  {
    id: 'devflow',
    title: 'DevFlow: A Real-Time Agile Kanban Workspace',
    subtitle: 'Enabling remote development teams to collaborate instantly with drag-and-drop workflow automation.',
    category: 'Productivity',
    date: 'November 12, 2026',
    readTime: '8 min read',
    imageUrl: 'available_items_3b36e8_original.jpg', // Replace with your local asset or hosted image URL
    imageAlt: 'Laptop on office desk displaying the DevFlow Kanban board application',
    tags: ['React', 'WebSockets', 'Tailwind CSS', 'Redis', 'Express'],
    summary:
      'DevFlow features multi-column board updates, live activity feeds, and deep GitHub hook integrations to keep engineering teams aligned without manual status reports.',
    metrics: [
      { label: 'Sync Delay', value: '< 15ms' },
      { label: 'Board Cards', value: '250k+' },
      { label: 'Uptime', value: '99.98%' },
    ],
    links: {
      demo: 'https://devflow-app.example.com',
      github: 'https://github.com/example/devflow',
    },
    fullBlogContent: {
      introduction:
        'Modern engineering teams need workflow tools that move at the speed of code. DevFlow addresses friction in task management by syncing state in real time across distributed team members.',
      problem:
        'Existing project management tools frequently suffer from race conditions when multiple users edit cards simultaneously, or require manual page refreshes to see team changes.',
      architecture:
        'Implemented using React state machines with WebSockets for bidirectional real-time state broadcasts. The backend leverages Redis pub/sub to propagate events instantly across server instances, while optimistic UI updates ensure zero-perceived-latency interactions.',
      results:
        'DevFlow was adopted by 14 internal product teams, cutting down status meeting times by 32% and handling over 250,000 live updates daily with zero data loss.',
    },
  },
  {
    id: 'smarthome',
    title: 'SmartHome: An IoT Home Automation Hub',
    subtitle: 'A unified control center for heterogeneous smart appliances and local sensor arrays.',
    category: 'IoT & Systems',
    date: 'December 05, 2026',
    readTime: '7 min read',
    imageUrl: '4xjpgxf45b25.jpg', // Replace with your local asset or hosted image URL
    imageAlt: 'Laptop and tablet on kitchen counter running the SmartHome automation dashboard',
    tags: ['React', 'TypeScript', 'MQTT', 'Tailwind', 'Docker'],
    summary:
      'SmartHome aggregates home appliances, environmental sensors, and lighting into a single secure local dashboard. Supports automated rule triggers and offline-first fallback.',
    metrics: [
      { label: 'Devices Connected', value: '42' },
      { label: 'Local Latency', value: '8ms' },
      { label: 'Power Saved', value: '14%' },
    ],
    links: {
      demo: 'https://smarthome-demo.example.com',
      github: 'https://github.com/example/smarthome-hub',
    },
    fullBlogContent: {
      introduction:
        'SmartHome brings decentralized, privacy-focused home automation to users who want control over their devices without relying entirely on third-party cloud servers.',
      problem:
        'Smart home devices use fragmented protocols (Zigbee, Z-Wave, Wi-Fi). Unifying these into a real-time, touch-friendly interface that runs reliably on local low-power hardware is a significant integration challenge.',
      architecture:
        'Built with a local Node/TypeScript gateway acting as an MQTT broker. The React client communicates via local WebSockets, rendering state updates from temperature sensors, smart bulbs, and energy monitors within 8 milliseconds.',
      results:
        'The offline-first architecture ensured continuous automation even during ISP outages. Average household energy consumption fell by 14% via intelligent thermostat rule triggers.',
    },
  },
];

export const ProjectsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeBlog, setActiveBlog] = useState<ProjectBlog | null>(null);

  const categories = ['All', 'Full-Stack', 'Productivity', 'IoT & Systems'];

  // Filter & Search Logic
  const filteredProjects = useMemo(() => {
    return PROJECT_BLOGS.filter((project) => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="project-page-container">
      {/* Header */}
      <header className="page-header">
        <div className="header-badge">ENGINEERING PORTFOLIO</div>
        <h1 className="main-title">Project Deep Dives &amp; Case Studies</h1>
        <p className="subtitle">
          An exploration of software architectures, code solutions, and technical outcomes behind things I’ve built.
        </p>

        {/* Controls Bar */}
        <div className="controls-bar">
          <div className="categories-tabs" role="tablist">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`tab-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by tech or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="projects-grid">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="card-image-wrapper">
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  className="card-image"
                  loading="lazy"
                />
                <span className="card-category-badge">{project.category}</span>
              </div>

              <div className="card-content">
                <div className="card-meta">
                  <span className="card-date">{project.date}</span>
                  <span className="meta-dot">•</span>
                  <span className="card-readtime">{project.readTime}</span>
                </div>

                <h2 className="card-title">{project.title}</h2>
                <p className="card-subtitle">{project.subtitle}</p>
                <p className="card-summary">{project.summary}</p>

                {/* Metrics Row */}
                <div className="metrics-row">
                  {project.metrics.map((metric, idx) => (
                    <div key={idx} className="metric-box">
                      <span className="metric-value">{metric.value}</span>
                      <span className="metric-label">{metric.label}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="tags-container">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="card-footer">
                <button
                  className="read-blog-btn"
                  onClick={() => setActiveBlog(project)}
                  aria-label={`Read full blog on ${project.title}`}
                >
                  Read Case Study &rarr;
                </button>
                <div className="action-links">
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="link-icon">
                    GitHub
                  </a>
                  <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="link-icon">
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="no-results">
            <span className="no-results-icon">📂</span>
            <h3>No matching project blogs found</h3>
            <p>Try clearing filters or adjusting your search terms.</p>
          </div>
        )}
      </main>

      {/* Expanded Blog Modal */}
      {activeBlog && (
        <div className="modal-overlay" onClick={() => setActiveBlog(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={() => setActiveBlog(null)} aria-label="Close modal">
              &times;
            </button>

            <div className="modal-hero">
              <img src={activeBlog.imageUrl} alt={activeBlog.imageAlt} className="modal-hero-image" />
              <div className="modal-hero-overlay">
                <span className="modal-category">{activeBlog.category}</span>
                <h1>{activeBlog.title}</h1>
                <div className="modal-meta">
                  <span>{activeBlog.date}</span>
                  <span>•</span>
                  <span>{activeBlog.readTime}</span>
                </div>
              </div>
            </div>

            <div className="modal-body">
              <section className="blog-section">
                <h3>Introduction &amp; Concept</h3>
                <p>{activeBlog.fullBlogContent.introduction}</p>
              </section>

              <section className="blog-section">
                <h3>The Challenge</h3>
                <p>{activeBlog.fullBlogContent.problem}</p>
              </section>

              <section className="blog-section">
                <h3>System Architecture &amp; Implementation</h3>
                <p>{activeBlog.fullBlogContent.architecture}</p>
              </section>

              <section className="blog-section highlight">
                <h3>Measurable Outcomes</h3>
                <p>{activeBlog.fullBlogContent.results}</p>
                <div className="modal-metrics">
                  {activeBlog.metrics.map((m, idx) => (
                    <div key={idx} className="modal-metric-pill">
                      <strong>{m.value}</strong> <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              </section>

              <div className="modal-tags">
                <strong>Built with:</strong>
                {activeBlog.tags.map((tag) => (
                  <span key={tag} className="tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="modal-footer">
              <a href={activeBlog.links.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                View Repository on GitHub
              </a>
              <a href={activeBlog.links.demo} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Explore Live Application
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;