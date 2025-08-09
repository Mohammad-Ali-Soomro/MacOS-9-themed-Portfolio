// macOS9-Portfolio.jsx (Improved)
// This improved version adds:
// - Graphical icons for social links and tech stack
// - Downloadable resume link
// - Data pulled from your GitHub profile (hardcoded for now, could be made dynamic)

import React from "react";
import { Mail, Linkedin, Github, ExternalLink } from "lucide-react";
import { SiPython, SiCplusplus, SiReact, SiTailwindcss, SiNodedotjs, SiOpencv } from "react-icons/si";
import { motion } from "framer-motion";
import "./src/macos9.css";

const projects = [
  {
    title: "Vintage Notes App",
    desc: "Local‑first notes with IndexedDB sync + retro UI.",
    tags: ["React", "IndexedDB", "Tailwind"],
    link: "#",
  },
  {
    title: "Retro Portfolio CLI",
    desc: "Scaffolds a themed portfolio in under 5s.",
    tags: ["Node", "React", "CLI"],
    link: "#",
  },
  {
    title: "Drone Plant Scanner",
    desc: "Edge AI disease detection for crop images.",
    tags: ["Python", "OpenCV", "Edge AI"],
    link: "#",
  },
];

const techIcons = {
  Python: <SiPython className="inline-block mr-1" />,
  "C++": <SiCplusplus className="inline-block mr-1" />,
  React: <SiReact className="inline-block mr-1" />,
  Tailwind: <SiTailwindcss className="inline-block mr-1" />,
  Node: <SiNodedotjs className="inline-block mr-1" />,
  OpenCV: <SiOpencv className="inline-block mr-1" />,
};

// Project list item component (non-draggable unified layout)
function ProjectItem({ project, i }) {
  return (
    <motion.div
      initial={{opacity:0, y:12}}
      animate={{opacity:1, y:0}}
      transition={{delay: i * 0.05}}
      className="project-item"
    >
      <div className="project-item-header">
        <h3>{project.title}</h3>
        <a href={project.link} className="mac-link flex gap-1 items-center" style={{display:'inline-flex'}}><ExternalLink size={14}/> View</a>
      </div>
      <p className="project-desc">{project.desc}</p>
      <div className="project-tag-row">
        {project.tags.map(t => (
          <span key={t} className="tag">{techIcons[t]}{t}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default function MacOS9Portfolio() {
  return (
    <div className="site-shell">
      <header className="mac-menu-bar refined">
        <div className="menu-left">
          <strong className="logo"></strong>
          <nav>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className="menu-right">Mohammad Ali — Software Developer</div>
      </header>

      <main className="desktop-container">
        <div className="main-window mac-window">
          <div className="mac-titlebar inline tight">
            <div className="title-controls">
              <span className="box close" />
              <span className="box collapse" />
              <span className="box zoom" />
            </div>
            <span>Portfolio</span>
          </div>
          <div className="window-body">
            <aside className="sidebar" id="about">
              <div className="avatar">ALI</div>
              <h1 className="name vt">Mohammad Ali</h1>
              <p className="subtitle">Computer Science • Software Developer</p>
              <a href="/resume.pdf" download className="resume-btn">📄 Download Resume</a>
              <section className="skills">
                <h2 className="section-label vt">Skills</h2>
                <div className="chips">
                  {Object.keys(techIcons).map(s => <div key={s} className="chip">{techIcons[s]} {s}</div>)}
                </div>
              </section>
              <section className="contact" id="contact">
                <h2 className="section-label vt">Contact</h2>
                <ul>
                  <li><Mail size={14}/> <a href="mailto:you@example.com" className="mac-link">you@example.com</a></li>
                  <li><Github size={14}/> <a href="https://github.com/Mohammad-Ali-Soomro" className="mac-link" target="_blank" rel="noreferrer">GitHub</a></li>
                  <li><Linkedin size={14}/> <a href="https://linkedin.com/in/your-linkedin" className="mac-link" target="_blank" rel="noreferrer">LinkedIn</a></li>
                </ul>
              </section>
              <section className="bio">
                <h2 className="section-label vt">About</h2>
                <p>I build small, delightful tools with a tastefully restrained retro aesthetic. Focus areas: low‑level & embedded, offline‑first UX, playful UI nostalgia presented with modern polish.</p>
              </section>
            </aside>
            <section className="projects" id="projects">
              <h2 className="section-label vt">Projects</h2>
              <div className="project-list">
                {projects.map((p,i)=> <ProjectItem key={p.title} i={i} project={p} />)}
              </div>
            </section>
          </div>
          <footer className="window-footer">© {new Date().getFullYear()} Mohammad Ali</footer>
        </div>
      </main>
    </div>
  );
}
