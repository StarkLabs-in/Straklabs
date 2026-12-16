import React from 'react';
import {
    FiArrowUp, FiArrowUpRight, FiBookOpen, FiChevronDown, FiCode, FiCpu, FiDownload,
    FiGithub, FiLayers, FiLinkedin, FiMail, FiMapPin, FiMonitor, FiShield, FiTerminal, FiAward,
} from 'react-icons/fi';
import { awards, contact, jobs, projects, skills } from '../profile';

const metrics = [
    ['6', '+', 'Years at Sony'],
    ['10', '', 'Microservices secured'],
    ['4,000', '+', 'API tests automated'],
    ['~$1K', '', 'Saved on audit work'],
];
const skillIcons = [FiLayers, FiShield, FiTerminal, FiCode, FiMonitor, FiCpu];

const Hero: React.FC = () => (
    <section id="about" aria-labelledby="name">
        <div className="hero">
            <div className="skyline" aria-hidden="true"><img src="/stark-tower.webp" alt="" width="1536" height="1024" /></div>
            <div className="wrap intro">
                <p className="discipline">DevSecOps <span>/</span> Platform security</p>
                <h1 id="name">Sakthivel<br />Palanisamy<span>.</span></h1>
                <p className="position">Senior Software Engineer <span>at</span> Sony India Software Centre</p>
                <p className="lede">I secure Kubernetes services, automate releases and build AI tools that help engineers find and fix vulnerabilities.</p>
                <p className="location"><FiMapPin /> Bengaluru, India</p>
                <div className="actions">
                    <a className="button primary" href={contact.resume} download="Sakthivel_Palanisamy_DevSecOps.pdf"><FiDownload /> Download résumé</a>
                    <a className="button secondary" href="#contact">Get in touch <FiArrowUpRight /></a>
                </div>
                <span className="tower-caption"><i /> Stark Tower</span>
            </div>
        </div>
        <div className="numbers">
            <dl className="wrap stats">
                {metrics.map(([value, suffix, label]) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}<span>{suffix}</span></dd>
                    </div>
                ))}
            </dl>
        </div>
    </section>
);

const Work: React.FC = () => (
    <section className="wrap block" id="work" aria-labelledby="work-title">
        <h2 id="work-title">Selected work</h2>
        <div className="projects">
            {projects.map(({ title, summary, detail, stack }, index) => (
                <details key={title}>
                    <summary>
                        <span className="num" aria-hidden="true">0{index + 1}</span>
                        <span className="project-name">{title}</span>
                        <span className="synopsis">{summary}</span>
                        <FiChevronDown aria-hidden="true" />
                    </summary>
                    <div className="project-body">
                        <p>{detail}</p>
                        <p className="stack">{stack}</p>
                    </div>
                </details>
            ))}
        </div>
    </section>
);

const Experience: React.FC = () => (
    <section className="panel" id="experience" aria-labelledby="experience-title">
        <div className="wrap block">
            <h2 id="experience-title">Experience</h2>
            <ol className="timeline">
                {jobs.map(({ role, employer, dates, points, city }) => (
                    <li key={dates}>
                        <p className="dates">{dates}</p>
                        <div className="job">
                            <h3>{role}</h3>
                            <p className="employer">{employer} <span>·</span> {city}</p>
                            <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
                        </div>
                    </li>
                ))}
            </ol>
        </div>
    </section>
);

const Skills: React.FC = () => (
    <section className="wrap block" id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Technical skills</h2>
        <div className="skill-grid">
            {skills.map(([group, items], index) => {
                const Icon = skillIcons[index];
                return (
                    <div key={group}>
                        <h3><Icon aria-hidden="true" />{group}</h3>
                        <p>{items}</p>
                    </div>
                );
            })}
        </div>
    </section>
);

const Background: React.FC = () => (
    <section id="background" className="panel" aria-label="Education and awards">
        <div className="wrap block background">
            <div>
                <h2><FiBookOpen /> Education</h2>
                <div className="education">
                    <p className="dates">2026 – 2028 (expected)</p>
                    <h3>BITS Pilani</h3>
                    <p>Master’s in Artificial Intelligence and Machine Learning</p>
                </div>
                <div className="education">
                    <p className="dates">2016 – 2020</p>
                    <h3>V.S.B. Engineering College, Karur</h3>
                    <p>B.E. in Computer Science and Engineering</p>
                </div>
            </div>
            <div>
                <h2><FiAward /> Awards</h2>
                <dl className="awards">
                    {awards.map(([year, ...recognition]) => (
                        <div key={year}>
                            <dt className="dates">{year}</dt>
                            <dd>{recognition.map(award => <p key={award}>{award}</p>)}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    </section>
);

const Contact: React.FC = () => (
    <footer id="contact">
        <div className="wrap">
            <div className="connect">
                <div>
                    <h2>Get in touch</h2>
                    <p>For DevSecOps, platform security and full stack roles.</p>
                    <a className="email" href={'mailto:' + contact.email}><FiMail />{contact.email}</a>
                </div>
                <div className="contact-links">
                    <a href={contact.resume} target="_blank" rel="noreferrer">View résumé <FiArrowUpRight /></a>
                    <a href={contact.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn</a>
                    <a href={contact.github} target="_blank" rel="noreferrer"><FiGithub /> Portfolio source</a>
                </div>
            </div>
            <div className="end">
                <span>© {new Date().getFullYear()} Sakthivel Palanisamy</span>
                <span className="tribute"><img src="/reactor.svg" width="20" height="20" alt="" />Inspired by Tony Stark</span>
                <a href="#about">Back to top <FiArrowUp /></a>
            </div>
        </div>
    </footer>
);

const Home: React.FC = () => (
    <>
        <main>
            <Hero />
            <Work />
            <Experience />
            <Skills />
            <Background />
        </main>
        <Contact />
    </>
);

export default Home;
