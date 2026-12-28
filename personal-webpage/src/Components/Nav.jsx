//This is the main navigation for the website.
import { useState, useEffect, useRef } from 'react';
import profile from '../data/profile';
import useActiveSection from '../hooks/useActiveSection';
import { MoonIcon, SunIcon } from './Icons';

export const SECTIONS = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
];
const SECTION_IDS = SECTIONS.map((s) => s.id); // module scope (hoisted outside component)

function NavigationBar ({ theme, toggleTheme }) {
    const [isOpen, setIsOpen] = useState(false);
    const active = useActiveSection(SECTION_IDS);
    const menuRef = useRef(null);
    const hamburgerRef = useRef(null);

    const toggleMenu = () => {
        setIsOpen((v) => !v);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    // Close menu when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            // Check if click is outside both the menu and hamburger button
            if (
                isOpen &&
                menuRef.current &&
                hamburgerRef.current &&
                !menuRef.current.contains(event.target) &&
                !hamburgerRef.current.contains(event.target)
            ) {
                closeMenu();
            }
        }

        // Close menu on Escape key
        function handleEscapeKey(event) {
            if (event.key === 'Escape' && isOpen) {
                closeMenu();
            }
        }

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleEscapeKey);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscapeKey);
        };
    }, [isOpen]);

    return (
        <nav className="navig" aria-label="Main">
            <a href="#top" className="brand" aria-label={`${profile.name}, back to top`}>
                <span className="brand-mark">NG</span>
                <span className="brand-name">{profile.name}</span>
            </a>
            {isOpen && (
                <div
                    className="nav-backdrop"
                    onClick={closeMenu}
                    aria-hidden="true"
                />
            )}
            <ul ref={menuRef} id="nav-menu" className={isOpen ? 'nav-open' : ''}>
                {SECTIONS.map(({ id, label }) => (
                    <li key={id}>
                        <a
                            href={`#${id}`}
                            onClick={closeMenu}
                            className={active === id ? 'active' : undefined}
                            aria-current={active === id ? 'page' : undefined}
                        >
                            {label}
                        </a>
                    </li>
                ))}
                <li className="nav-resume-mobile">
                    <a href={profile.links.resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                        Résumé
                    </a>
                </li>
            </ul>
            <div className="nav-actions">
                <a href={profile.links.resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm nav-resume">
                    Résumé
                </a>
                <button
                    type="button"
                    className="icon-btn"
                    onClick={toggleTheme}
                    aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
                >
                    {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                </button>
                <button
                    ref={hamburgerRef}
                    className={`hamburger ${isOpen ? 'open' : ''}`}
                    onClick={toggleMenu}
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                    aria-controls="nav-menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
}

export default NavigationBar;


