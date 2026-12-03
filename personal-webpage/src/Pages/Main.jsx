import NavigationBar from '../Components/Nav';
import Hero from '../Components/Hero';
import SectionBanner from '../Components/SectionBanner';
import SkillsSlideshow from '../Components/SkillsSlideshow';
import AboutSection from './AboutSection';
import Experience from './Experience';
import Projects from './Projects';
import Contact from './Contact';
import useTheme from '../hooks/useTheme';
import useReveal from '../hooks/useReveal';
import Banner1 from '../Pics/banner-1.webp';
import Banner2 from '../Pics/banner-2.webp';

function Main() {
    const [theme, toggleTheme] = useTheme();
    useReveal();

    return (
        <>
            <a className="skip-link" href="#main">Skip to content</a>
            <NavigationBar theme={theme} toggleTheme={toggleTheme} />
            <main id="main">
                <Hero />
                <SectionBanner id="about" image={Banner1} title="About Me" />
                <AboutSection />

                <SectionBanner id="experience" image={Banner2} title="Experience" />
                <Experience />

                <SectionBanner id="projects" image={Banner1} title="Projects" />
                <Projects />

                <section className="section" id="skills" aria-labelledby="skills-heading">
                    <h2 id="skills-heading" className="section-heading">Skills</h2>
                    <SkillsSlideshow />
                </section>
            </main>
            <Contact />
        </>
    );
}

export default Main;
