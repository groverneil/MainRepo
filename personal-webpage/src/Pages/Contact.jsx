import profile from '../data/profile';
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../Components/Icons';

const socials = [
    { label: 'Email', href: profile.links.email, Icon: MailIcon },
    { label: 'GitHub', href: profile.links.github, Icon: GitHubIcon },
    { label: 'LinkedIn', href: profile.links.linkedin, Icon: LinkedInIcon },
    { label: 'Résumé', href: profile.links.resume, Icon: FileIcon },
];

// Contact section and footer, on a solid footer band.
function Contact() {
    const year = new Date().getFullYear();

    return (
        <footer className="contact" id="contact">
            <div className="container contact-inner">
                <h2 className="contact-title">Let&apos;s talk</h2>
                <p className="contact-text">
                    I&apos;m happy to chat about roles, research, or anything you saw here.
                    The fastest way to reach me is email.
                </p>
                <a className="btn btn-light" href={profile.links.email}>
                    <MailIcon size={18} /> {profile.links.emailLabel}
                </a>

                <ul className="socials">
                    {socials.map(({ label, href, Icon }) => {
                        const external = !href.startsWith('mailto:');
                        return (
                            <li key={label}>
                                <a
                                    href={href}
                                    aria-label={label}
                                    title={label}
                                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                >
                                    <Icon size={22} />
                                </a>
                            </li>
                        );
                    })}
                </ul>

                <p className="footer-note">
                    © {year} {profile.name} · Built from scratch with React · Last updated {profile.lastUpdated}
                </p>
            </div>
        </footer>
    );
}

export default Contact;
