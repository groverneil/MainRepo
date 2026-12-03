import profile from '../data/profile';
import education from '../data/education';
import Tags from '../Components/Tags';

function AboutSection() {
    return (
        <section className="section" aria-labelledby="about-heading">
            <div className="container about-grid">
                <div className="card reveal">
                    <h3 id="about-heading" className="card-heading">About me</h3>
                    {profile.bio.map((p) => (
                        <p key={p.slice(0, 24)} className="about-text">{p}</p>
                    ))}
                </div>

                <div className="card reveal">
                    <h3 className="card-heading">Education</h3>
                    <ul className="edu-list">
                        {education.map((e) => (
                            <li key={e.school} className="edu-item">
                                <div className="edu-top">
                                    <strong>{e.school}</strong>
                                    <span className="muted small">{e.dates}</span>
                                </div>
                                <div className="muted">{e.degree}</div>
                                {e.coursework && <Tags items={e.coursework} label="Coursework" />}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default AboutSection;
