import './Skills.css';
import { Monitor, Server, Wrench } from 'lucide-react'
import { useEffect, useRef, useState } from 'react';

const skillCategories = [
  {
    title: "Frontend",
    icon: <Monitor />,
    featuredSkill: "React",
    skills: ["JavaScript", "React","TypeScript", "HTML", "CSS", "Tailwind CSS"]
  },
  {
    title: "Backend",
    icon: <Server />,
    featuredSkill: "PostgreSQL",
    skills: ["Node.js", "Python", "Express", "PostgreSQL", "REST APIs"]
  },
  {
    title: "Tools & Workflow",
    icon: <Wrench />,
    featuredSkill: "Git",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Figma", "Vite"]
  }
];

/*circuit layout function */
function getCircuitLayout(section, cards) {
    const bounds = section.getBoundingClientRect();
    const [frontend, backend, tools] = cards.map((card) => {
        const rect = card.getBoundingClientRect();

        return {
            left: rect.left - bounds.left,
            right: rect.right - bounds.left,
            top: rect.top - bounds.top,
            center: rect.left - bounds.left + rect.width / 2,
        };
    });

    const stacked = Math.abs(frontend.top - backend.top) > 1;
    const twoColumns = !stacked && Math.abs(frontend.top - tools.top) > 1;

    if (stacked) {
        const railX = frontend.left - 16;
        const railTop = frontend.top - 16;
        const nodes = [frontend, backend, tools].map((card) => ({
            x: card.left,
            y: card.top + 40,
        }));
        const railBottom = nodes[2].y;
        const rail = `M ${railX} ${railTop} V ${railBottom}`;

        return {
            traces: [
                rail,
                ...nodes.map(({ x, y }) =>
                    `M ${railX} ${y - 10} Q ${railX} ${y} ${x} ${y}`
                ),
            ],
            pulses: [{ path: rail, delay: 0 }],
            nodes: nodes.map((node) => ({
                ...node,
                arrival: 1.8 * (node.y - railTop) / (railBottom - railTop),
            })),
        };
    }

    const bendY = frontend.top - 24;
    const gapCenter = (frontend.right + backend.left) / 2;
    const starts = twoColumns ? [0.76, 0.88, 0.82] : [0.54, 0.61, 0.68];
    const nodes = [
        { x: frontend.center, y: frontend.top },
        { x: backend.center, y: backend.top },
        { x: twoColumns ? gapCenter : tools.center, y: tools.top },
    ];

    const traces = nodes.map(({ x, y }, index) => {
        const startX = bounds.width * starts[index];

        return `M ${startX} 0 V ${bendY - 24}
                C ${startX} ${bendY}, ${x} ${bendY - 4}, ${x} ${bendY + 12}
                V ${y}`;
    });

    return {
        traces,
        pulses: traces.map((path, index) => ({ path, delay: index * 0.35 })),
        nodes: nodes.map((node, index) => ({
            ...node,
            arrival: 1.8 + index * 0.35,
        })),
    };
}

function Skills() {
    const skillsRef = useRef(null);
    const [showCircuit, setShowCircuit] = useState(false);

    useEffect(() => {
        const section = skillsRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => setShowCircuit(entry.isIntersecting),
            { threshold: 0.12 }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    const [circuit, setCircuit] = useState(null);

useEffect(() => {
    const section = skillsRef.current;
    if (!section) return;

    const cards = Array.from(section.querySelectorAll('.skill-card'));
    if (cards.length !== 3) return;

    function updateCircuit() {
        setCircuit(getCircuitLayout(section, cards));
    }

    const observer = new ResizeObserver(updateCircuit);
    observer.observe(section);
    cards.forEach((card) => observer.observe(card));
    updateCircuit();

    return () => observer.disconnect();
}, []);

  return (
    <section ref={skillsRef} className={`skills-section${showCircuit ? ' skills-circuit-active' : ''}`} id="skills">
        {circuit && (
            <svg className="skills-circuit" aria-hidden="true">
                <g className="skills-circuit-traces">
                    {circuit.traces.map((path) => (
                        <path key={path} d={path} />
                    ))}
                </g>

                {circuit.pulses.map(({ path, delay }) => (
                    <path
                        key={path}
                        className="skills-circuit-pulse"
                        pathLength="1"
                        d={path}
                        style={{ '--pulse-delay': `${delay}s` }}
                    />
                ))}

                {circuit.nodes.map(({ x, y, arrival }, index) => (
                    <circle
                        key={skillCategories[index].title}
                        cx={x}
                        cy={y}
                        r="3"
                        style={{ '--node-delay': `${arrival}s` }}
                    />
                ))}
            </svg>
        )}

        <div className="skills-container">
            <span className="skills-label">MY TOOLKIT</span>

            <h2>Skills & Technologies</h2>

            <p className="skills-intro">
                Technologies and tools I use to build functional,
                responsive, and user-focused applications.
            </p>

            

            <div className="skills-grid">
                {skillCategories.map((category, index) => (
                    <div className="skill-card" key={category.title} style={{ '--node-delay': `${circuit?.nodes[index]?.arrival || 0}s` }}>
                        <div className="skill-card-heading">
                            {category.icon}
                            <h3>{category.title}</h3>
                        </div>

                        <div className="skill-tags">
                            {category.skills.map((skill) => (
                                <span
                                    className={`skill-tag${skill === category.featuredSkill ? ' skill-tag-featured' : ''}`}
                                    key={skill}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
}

export default Skills;
