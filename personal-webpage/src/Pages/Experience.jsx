import experience from '../data/experience';
import Tags from '../Components/Tags';
import LazyVideo from '../Components/LazyVideo';
import { PinIcon } from '../Components/Icons';

// Renders a bullet that is either plain text or a list of text/link parts.
function Bullet({ value }) {
    if (typeof value === 'string') return value;
    return value.map((part, i) =>
        typeof part === 'string' ? (
            part
        ) : (
            <a key={i} href={part.href} target="_blank" rel="noopener noreferrer">
                {part.text}
            </a>
        )
    );
}

const bulletKey = (b) => (typeof b === 'string' ? b : b.map((p) => p.text ?? p).join('')).slice(0, 32);

function OrgBadge({ item }) {
    if (item.logo) {
        return (
            <div className="org-badge">
                <img src={item.logo} alt={`${item.org} logo`} loading="lazy" />
            </div>
        );
    }
    return (
        <div
            className="org-badge org-badge-text"
            style={item.monogramColor ? { background: item.monogramColor } : undefined}
            aria-hidden="true"
        >
            {item.monogram}
        </div>
    );
}

function Experience() {
    return (
        <section className="section" aria-label="Work experience">
            <ol className="container timeline">
                {experience.map((item) => (
                    <li key={item.org} className="timeline-item reveal">
                        <span className="timeline-dot" aria-hidden="true" />
                        <article className="card timeline-card">
                            <div className="timeline-head">
                                <OrgBadge item={item} />
                                <div className="timeline-title">
                                    <h3>
                                        {item.role} <span className="exp-company">@ {item.org}</span>
                                    </h3>
                                    <p className="timeline-meta">
                                        <span className="exp-dates">{item.dates}</span>
                                        <span className="muted small"><PinIcon /> {item.location}</span>
                                    </p>
                                </div>
                            </div>
                            <div className={item.video ? 'timeline-body has-figure' : 'timeline-body'}>
                                <div>
                                    <ul className="exp-details">
                                        {item.bullets.map((b) => (
                                            <li key={bulletKey(b)}><Bullet value={b} /></li>
                                        ))}
                                    </ul>
                                    <Tags items={item.tags} />
                                </div>
                                {item.video && (
                                    <figure className="timeline-figure">
                                        <LazyVideo src={item.video} poster={item.poster} label={item.videoAlt} />
                                        {item.videoCaption && <figcaption>{item.videoCaption}</figcaption>}
                                    </figure>
                                )}
                            </div>
                        </article>
                    </li>
                ))}
            </ol>
        </section>
    );
}

export default Experience;
