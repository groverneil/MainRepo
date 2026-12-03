import Tags from './Tags';
import LazyVideo from './LazyVideo';
import { ExternalIcon, GitHubIcon } from './Icons';

// Small theme-aware bar chart (0-1 scale) for headline metrics.
function MetricBars({ chart, label }) {
    return (
        <figure className="metric-chart" role="img" aria-label={label}>
            <figcaption className="metric-title">{chart.title}</figcaption>
            <div className="metric-rows">
                {chart.bars.map((b) => (
                    <div key={b.label} className={`metric-row${b.kind ? ` is-${b.kind}` : ''}`}>
                        <div className="metric-label">
                            <span>{b.label}</span>
                            {b.note && <small>{b.note}</small>}
                        </div>
                        <div className="metric-track">
                            <div className="metric-fill" style={{ width: `${b.value * 100}%` }} />
                        </div>
                        <span className="metric-value">{b.value.toFixed(2)}</span>
                    </div>
                ))}
            </div>
        </figure>
    );
}

function ProjectMedia({ project }) {
    if (project.video) {
        return <LazyVideo className="project-media-el" src={project.video} poster={project.poster} label={project.mediaAlt} />;
    }
    if (project.image) {
        return (
            <img
                className={`project-media-el${project.mediaFit === 'contain' ? ' fit-contain' : ''}`}
                src={project.image}
                alt={project.mediaAlt || project.title}
                loading="lazy"
            />
        );
    }
    if (project.chart) {
        return <MetricBars chart={project.chart} label={project.mediaAlt} />;
    }
    // Generated title card for projects without a visual yet.
    return <div className="project-titlecard" aria-hidden="true" />;
}

function ProjectCard({ project }) {
    const { title, date, badge, summary, bullets, tags, links } = project;

    return (
        <article className="card project-card reveal">
            <div className="project-media">
                <ProjectMedia project={project} />
            </div>
            <div className="project-body">
                <div className="project-top">
                    <h3>{title}</h3>
                    <span className="muted small">{date}</span>
                </div>
                {badge && <span className="badge">{badge}</span>}
                <p className="project-summary">{summary}</p>
                <ul className="project-bullets">
                    {bullets.map((b) => (
                        <li key={b.slice(0, 32)}>{b}</li>
                    ))}
                </ul>
                <Tags items={tags} />
                <div className="project-links">
                    {links.github && (
                        <a className="btn btn-ghost btn-sm" href={links.github} target="_blank" rel="noopener noreferrer">
                            <GitHubIcon size={16} /> Code
                        </a>
                    )}
                    {links.demo && (
                        <a className="btn btn-ghost btn-sm" href={links.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalIcon /> Demo
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}

export default ProjectCard;
