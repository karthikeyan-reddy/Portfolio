import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon as Icon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faSun, faMoon, faArrowDown, faArrowUpRightFromSquare, faBriefcase, faLayerGroup, faCode, faGraduationCap, faTrophy, faBookOpen } from '@fortawesome/free-solid-svg-icons';
import './PortFolio.css';
import resume from './assets/Resumes/Mandadi-Karthikeyan-Reddy-Resume.pdf';
import picture from './assets/Photos/background_Free.png';
import data from './data/portfolioData.json';
import { useTheme } from './context/ThemeContext';

const { personalInfo: profile, experience, projects, skills, education, achievements, learnings } = data;
const sections = [
  ['Experience', faBriefcase], ['Projects', faLayerGroup], ['Skills', faCode],
  ['Achievements', faTrophy], ['Education', faGraduationCap], ['Learning', faBookOpen]
];

function Role({ job }) {
  return <article className="job">
    <header>
      <h2>{job.company}</h2>
      <strong>{job.role}</strong>
      <p className="meta">{job.period} · {job.location}</p>
    </header>
    <ul className="highlights">
      {job.highlights.map(({ title, text }) => (
        <li key={title}><strong>{title}</strong> {text}</li>
      ))}
    </ul>
    <p className="recognition"><Icon icon={faTrophy} /> {job.recognition}</p>
    <h3>Technical details</h3>
    <dl className="role-details">
      {job.details.map(({ area, text }) => (
        <div key={area}>
          <dt>{area}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
    <p className="tech">{job.tech}</p>
  </article>;
}

function Experience() {
  return <div className="career">
    {experience.items.map(job => <Role key={job.company} job={job} />)}
  </div>;
}

function Cover({ index }) {
  return <svg className="cover" viewBox="0 0 320 160" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
    {[
      <g><path d="M160 55Q125 30 80 42V120Q125 108 160 132Q195 108 240 120V42Q195 30 160 55V132"/>
      <path d="M97 62Q120 58 143 70M97 80Q120 76 143 88M97 98Q120 94 137 104"/>
      <path fill="currentColor" d="M200 57Q201 80 221 82Q201 84 200 107Q199 84 179 82Q199 80 200 57Z"/></g>,
      <g><circle cx="160" cy="80" r="55"/><circle cx="160" cy="80" r="40"/>
      <path d="M144 57H178M144 68H178M144 57C179 57 179 83 144 83L169 106M76 103V120M88 90V120M100 79V120M219 58L242 35H228M242 35V49"/></g>,
      <g><path d="M120 18L130 25L140 18L150 25L160 18L170 25L180 18L190 25L200 18V140L190 133L180 140L170 133L160 140L150 133L140 140L130 133L120 140Z"/>
      <path d="M135 46H185M135 62H156M176 62H185M135 78H156M176 78H185M135 96H185M160 114H185"/></g>,
      <g><path d="M63 120L116 45L143 83L192 26L257 120Z"/><path d="M96 74L116 81L130 65M165 58L187 65L201 53L223 71"/>
      <path d="M116 120Q187 108 160 99T192 83" strokeDasharray="5 6"/><circle cx="85" cy="38" r="12"/></g>
    ][index]}
  </svg>;
}

function Projects() {
  return <div className="projects">
    {projects.items.map((project, index) => (
      <article key={project.name}>
        <Cover index={index} />
        <h2>{project.link ? <a href={project.link}>{project.name} <Icon icon={faArrowUpRightFromSquare} /></a> : project.name}</h2>
        <p>{project.description}</p>
        <p className="tech">{project.tech}</p>
      </article>
    ))}
  </div>;
}

export default function PortFolio() {
  const { theme, toggleTheme } = useTheme();
  const { hash } = useLocation();
  const active = Math.max(0, sections.findIndex(([name]) => '#' + name.toLowerCase() === hash));
  const [linkedin, github] = profile.socialLinks;
  const [first, ...rest] = profile.name.trim().split(/\s+/);
  const last = rest.pop();
  const { year, month } = profile.startDate;
  const now = new Date();
  const years = now.getFullYear() - year - (now.getMonth() + 1 < month ? 1 : 0);
  const panels = [
    <Experience />, <Projects />,
    <div className="skills">{skills.categories.map(group => <article key={group.name}>
      <h2>{group.name}</h2>
      {group.items.map(skill => <p key={skill.name}>{skill.name}<small>{skill.level}</small></p>)}
    </article>)}</div>,
    ...[achievements, education, learnings].map(group => <div className="entries">
      {group.items.map(item => <article key={item.event || item.degree}>
        <span>{item.period}</span>
        <div><h2>{item.event || item.degree}</h2>
        <strong>{item.organization || item.institution}</strong>
        {item.description.trim() && <p>{item.description}</p>}</div>
      </article>)}
    </div>)
  ];
  return <div className="portfolio">
    <header className="mast">
      <Link to="/" className="brand" aria-label="Home">MKR<i>.</i></Link>
      <a href={github.url} aria-label="GitHub"><Icon icon={faGithub} /></a>
      <a href={linkedin.url} aria-label="LinkedIn"><Icon icon={faLinkedin} /></a>
      <button onClick={toggleTheme} aria-label={theme === 'dark' ? 'Use light theme' : 'Use dark theme'}><Icon icon={theme === 'dark' ? faSun : faMoon} /></button>
    </header>
    <main>
      <div className="hero">
        <div className="bio">
          <div className="eyebrow">{profile.title} at {experience.items[0].company}</div>
          <h1>{first} <br/>{rest.join(' ')} <em>{last}</em></h1>
          <p>{profile.summary.replace('{years}', years)}</p>
          <div className="actions">
            <a href={linkedin.url}><Icon icon={faLinkedin}/> Connect on LinkedIn</a>
            <a className="resume" href={resume} download="Mandadi-Karthikeyan-Reddy-Resume.pdf">Résumé (PDF) <Icon icon={faArrowDown}/></a>
          </div>
          <div className="paper">{linkedin.url} · {github.url}</div>
        </div>
        <div className="portrait" aria-hidden="true">
          <svg viewBox="0 0 400 400" fill="none">
            <circle cx="203" cy="223" r="169" fill="var(--sun)" />
            <ellipse cx="200" cy="222" rx="209" ry="89" transform="rotate(-33 200 222)" stroke="currentColor"/>
            <path fill="currentColor" d="M79 39Q81 66 106 68Q81 70 79 97Q77 70 52 68Q77 66 79 39M327 50Q328 65 343 66Q328 67 327 82Q326 67 311 66Q326 65 327 50"/>
          </svg>
          <img src={picture} alt=""/>
        </div>
      </div>
      <nav aria-label="Portfolio sections">
        {sections.map(([name, icon], i) => <Link key={name} to={'#' + name.toLowerCase()} aria-current={active === i ? 'page' : undefined}>
          <Icon icon={icon}/>{name}
        </Link>)}
      </nav>
      {sections.map(([name], i) => <section aria-label={name} hidden={active !== i} key={name}>
        <h2 className="paper">{name}</h2>{panels[i]}
      </section>)}
    </main>
  </div>;
}
