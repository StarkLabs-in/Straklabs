import React, { useEffect, useRef, useState } from 'react';
import { FiGithub, FiLinkedin, FiMenu, FiX } from 'react-icons/fi';
import { contact, navigation } from '../profile';

const Header: React.FC = () => {
    const [active, setActive] = useState('about');
    const [open, setOpen] = useState(false);
    const trigger = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const sections = navigation.map(({ id }) => document.getElementById(id));
        const updateSection = () => {
            const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
            const current = sections.filter(section => section && section.getBoundingClientRect().top <= 118).pop();
            setActive(bottom ? 'contact' : current?.id || 'about');
        };
        // Resolve links to anchors that were loaded before React mounted.
        const initial = sections.find(section => section && '#' + section.id === window.location.hash);
        if (initial) initial.scrollIntoView({ block: 'start' });
        updateSection();
        window.addEventListener('scroll', updateSection, { passive: true });
        window.addEventListener('resize', updateSection);
        return () => {
            window.removeEventListener('scroll', updateSection);
            window.removeEventListener('resize', updateSection);
        };
    }, []);

    return (
        <header className="masthead" onKeyDown={e => {
            if (e.key === 'Escape' && open) {
                setOpen(false);
                trigger.current?.focus();
            }
        }} onBlur={e => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
        }}>
            <div className="wrap bar">
                <a href="#about" className="brand" onClick={() => setOpen(false)} aria-label="Sakthivel Palanisamy, home">
                    <img src="/reactor.svg" width="39" height="39" alt="" />
                    <span>Sakthivel P.</span>
                </a>
                <button className="menu" aria-label={open ? 'Close menu' : 'Open menu'} ref={trigger}
                    aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
                    {open ? <FiX /> : <FiMenu />}
                </button>
                <nav id="navigation" aria-label="Main" className={open ? 'open' : ''}>
                    {navigation.map(({ id, label }) => (
                        <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
                            onClick={() => setOpen(false)}>{label}</a>
                    ))}
                </nav>
                <div className="socials">
                    <a href={contact.github} target="_blank" rel="noreferrer" aria-label="Portfolio source on GitHub"><FiGithub /></a>
                    <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><FiLinkedin /></a>
                </div>
            </div>
        </header>
    );
};

export default Header;
