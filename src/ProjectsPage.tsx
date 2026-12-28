import React from 'react';
import './ProjectsPage.css';

interface Project {
  title: string;
  description: string;
  image: string;
  link: string;
}

const graphicProjects: Project[] = [
  {
    title: 'Ubuntu Cyber Poster',
    description: ' A poster design for tech classes advertisement of Ubuntu cyber.',
    image: './design.png',
    link: '#',
  },
  {
    title: 'Event Poster Series',
    description: 'Print and social media posters for a tech conference.',
    image: 'https://via.placeholder.com/400x220?text=Event+Posters',
    link: '#',
  },
  {
    title: 'Packaging Design',
    description: 'Minimalist product box and label mockups.',
    image: 'https://via.placeholder.com/400x220?text=Packaging+Design',
    link: '#',
  },
];

const dataProjects: Project[] = [
  {
    title: 'Sales Dashboard',
    description: 'Monthly revenue trends and KPI breakdowns.',
    image: 'https://via.placeholder.com/400x220?text=Sales+Dashboard',
    link: '#',
  },
  {
    title: 'Customer Churn',
    description: 'Exploratory analysis of retention metrics.',
    image: 'https://via.placeholder.com/400x220?text=Customer+Churn',
    link: '#',
  },
  {
    title: 'Library Usage',
    description: 'Peak hours and borrowing pattern report.',
    image: 'https://via.placeholder.com/400x220?text=Library+Usage',
    link: '#',
  },
];

const ProjectRow: React.FC<{ heading: string; items: Project[] }> = ({ heading, items }) => (
  <section className="project-row">
    <h2>{heading}</h2>
    <div className="project-grid">
      {items.map((item) => (
        <article key={item.title} className="project-card">
          <img src={item.image} alt={item.title} />
          <div className="card-body">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <a href={item.link}>View Project →</a>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export const ProjectsPage: React.FC = () => (
  <main className="projects-page">
    <h1>My Projects</h1>
    <ProjectRow heading="Graphic Design" items={graphicProjects} />
    <ProjectRow heading="Data Analysis" items={dataProjects} />
  </main>
);

export default ProjectsPage;