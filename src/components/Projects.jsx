import './Projects.css';
import ProjectCard from './ProjectCard';
import moodReflectionImage from '../assets/projects/mood-reflection.png';
import taskManagerImage from '../assets/projects/task-manager.png';
import ecomApiImage from '../assets/projects/e-comm.png';
import WorkCircuit from './WorkCircuit';
import { useEffect, useRef } from 'react';

const headingTraces = [
    { path: 'M10 75H21L32 64V34L53 13H146', tip: [146, 13], delay: 0 },
    { path: 'M32 34H54L64 24H91', tip: [91, 24], delay: 260 },
    { path: 'M254 13H342L371 42V63L383 75H391', tip: [391, 75], delay: 380 },
    { path: 'M371 42H379L391 30V15', tip: [391, 15], delay: 640 },
    { path: 'M133 93H165L173 101H227L235 93H267', tip: [267, 93], delay: 820 },
];

function Projects({ waveReplay }) {
    const headingCircuitRef = useRef(null);

    useEffect(() => {
        const circuit = headingCircuitRef.current;
        if (!circuit) return;

        if (typeof IntersectionObserver === 'undefined') {
            circuit.classList.add('is-visible');
            return;
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                circuit.classList.add('is-visible');
                observer.disconnect();
            }
        }, { rootMargin: '0px 0px -60px 0px' });

        observer.observe(circuit);
        return () => observer.disconnect();
    }, [waveReplay]);
    return (
        <section className="projects" id="work">
            <div className="projects-heading">
                <h2>Selected Work</h2>
                <svg
                    key={waveReplay}
                    ref={headingCircuitRef}
                    className="projects-heading-circuit"
                    viewBox="0 0 400 104"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    {headingTraces.map(({ path, tip, delay }) => (
                        <g
                            key={path}
                            style={{
                                '--heading-signal-delay': `${delay}ms`,
                                '--trace-duration': '700ms',
                                '--tip-delay': `${delay + 700}ms`,
                            }}
                        >
                            <path className="projects-heading-trace" d={path} pathLength="1" />
                            <path className="projects-heading-signal" d={path} pathLength="1" />
                            <circle className="work-circuit__tip" cx={tip[0]} cy={tip[1]} r="2.8" />
                        </g>
                    ))}
                    <circle className="work-circuit__tip" cx="10" cy="75" r="2.8" />
                    <circle className="work-circuit__tip" cx="254" cy="13" r="2.8" />
                </svg>
            </div>
            <WorkCircuit key={`desktop-${waveReplay}`} />

            <div className="projects-grid">
                <ProjectCard
                    title="Mood Reflection App"
                    description="Log your moods, reflect on your day, and spot patterns over time."
                    technologies="React · Express · PostgreSQL"
                    image={moodReflectionImage}
                    imageAlt="Illustration of mood tracking dashboard with daily reflection and mood insights"
                    liveUrl="https://mood-reflection-frontend.onrender.com"
                    githubUrl="https://github.com/J-Ferr/mood-reflection-app"
                />
                <WorkCircuit key={`mobile-first-${waveReplay}`} compact />

                <ProjectCard
                    title="Task Manager App"
                    description="Break tasks into subtasks, set priorities and deadlines, and track progress on a dashboard."
                    technologies="React · Node.js · Express · PostgreSQL"
                    image={taskManagerImage}
                    imageAlt="Illustration representing a task management dashboard with tasks, priorities, and progress tracking"
                    githubUrl="https://github.com/J-Ferr/task-manager-app"
                />
                <WorkCircuit key={`mobile-second-${waveReplay}`} compact flip />

                <ProjectCard
                    title="E-Commerce Backend API"
                    description="A REST API for products and orders with user authentication and role-based access."
                    technologies="Node.js · Express · PostgreSQL · JWT"
                    image={ecomApiImage} 
                    imageAlt="Illustration representing an e-commerce backend with API endpoints and database connections"
                    githubUrl="https://github.com/J-Ferr/ecom-api"
                />
            </div>
        </section>
    );
}

export default Projects;
