import { featured, more } from '../data/projects';
import ProjectCard from '../Components/ProjectCard';
import { ExternalIcon } from '../Components/Icons';

function Projects() {
    return (
        <section className="section" aria-label="Projects">
            <div className="container">
                <div className="project-grid">
                    {featured.map((p) => (
                        <ProjectCard key={p.title} project={p} />
                    ))}
                </div>

                <details className="card more-projects reveal">
                    <summary>
                        <span>More projects</span>
                        <span className="muted small">{more.length} older &amp; smaller builds</span>
                    </summary>
                    <ul>
                        {more.map((p) => (
                            <li key={p.title}>
                                <a href={p.link} target="_blank" rel="noopener noreferrer">
                                    {p.title} <ExternalIcon />
                                </a>
                                <span className="muted small">{p.date}</span>
                                <p>{p.summary}</p>
                            </li>
                        ))}
                    </ul>
                </details>
            </div>
        </section>
    );
}

export default Projects;
