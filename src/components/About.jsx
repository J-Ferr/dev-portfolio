import './About.css';
import { useEffect, useRef, useState } from 'react';
import { Code2, Users, BookOpen, Palette } from 'lucide-react';

/*circuit layout function */
function getAboutWavePaths(section, bio, card) {
    const sectionRect = section.getBoundingClientRect();
    const bioRect = bio.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    const width = sectionRect.width;
    const height = sectionRect.height;
    const bioTop = bioRect.top - sectionRect.top;
    const bioBottom = bioRect.bottom - sectionRect.top;
    const bioLeft = bioRect.left - sectionRect.left;
    const cardTop = cardRect.top - sectionRect.top;
    const cardRight = cardRect.right - sectionRect.left;
    const cardBottom = cardRect.bottom - sectionRect.top;
    const stacked = cardTop >= bioBottom;

    if (stacked) {
        const left = bioLeft / 2;
        const right = (cardRight + width) / 2;
        const gapY = (bioBottom + cardTop) / 2;
        const topTurn = Math.max(18, bioTop - 24);

        const path = `
            M ${width * 0.54} -12
            C ${width * 0.52} ${topTurn - 4}, ${left} 5, ${left} ${topTurn}
            V ${gapY - 20}
            Q ${left} ${gapY}, ${left + 24} ${gapY}
            H ${right - 24}
            Q ${right} ${gapY}, ${right} ${gapY + 24}
            V ${height + 12}
        `;
        return aboutStrands.map(() => path);
    }

    const cardLeft = cardRect.left - sectionRect.left;
    const sideGutter = width - cardRight;
    const highY = Math.max(18, Math.min(bioTop, cardTop) - 34);
    const right = Math.min(width - 22, cardRight + Math.max(42, sideGutter * 0.58));
    const bendY = Math.max(highY + 30, cardTop + 28);
    const shelfY = Math.min(height - 30, cardBottom + 64);
    const upperTurn = Math.min(205, Math.max(105, sideGutter * 0.7));

    return aboutStrands.map(({ offset }) => {
        const sideX = right + offset;
        const topY = highY - offset;
        const lowerY = shelfY + offset;
        const startX = cardLeft + cardRect.width * 0.45 - offset * 3.2;
        const lowerEntry = Math.min(100, (sideX - startX) * 0.42);
        const lowerTurn = Math.min(170, (sideX - startX) * 0.48);
        const lowerShoulder = Math.max(bendY, cardBottom - 55);

        return `
            M ${startX} ${cardBottom + 10}
            C ${startX + lowerEntry * 0.22} ${lowerY - 12}, ${startX + lowerEntry * 0.62} ${lowerY}, ${startX + lowerEntry} ${lowerY}
            H ${sideX - lowerTurn}
            C ${sideX - lowerTurn * 0.3} ${lowerY}, ${sideX} ${lowerShoulder + 65}, ${sideX} ${lowerShoulder}
            V ${bendY}
            C ${sideX} ${bendY - 42}, ${sideX - upperTurn * 0.4} ${topY}, ${sideX - upperTurn} ${topY}
            C ${width * 0.58} ${topY - 14}, ${width * 0.38} ${topY + 12}, ${width * 0.28} ${topY + 12}
            C ${width * 0.18} ${topY + 12}, ${width * 0.09} ${topY}, -12 ${-16 - offset}
        `;
    });
}

const aboutStrands = [
    { name: 'main', offset: 0, delay: 0 },
    { name: 'inner', offset: -10, delay: 180 },
    { name: 'outer', offset: 10, delay: 360 },
];

function About({ waveReplay }) {
    const aboutRef = useRef(null);
    const bioRef = useRef(null);
    const strengthsRef = useRef(null);
    const [wavePaths, setWavePaths] = useState([]);
    const [showAboutWaves, setShowAboutWaves] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setShowAboutWaves(entry.isIntersecting),
            { rootMargin: '0px 0px -100px 0px' }
        );

        observer.observe(aboutRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const section = aboutRef.current;
        const bio = bioRef.current;
        const card = strengthsRef.current;
        if (!section || !bio || !card) return;

        function updateWavePaths() {
            setWavePaths(getAboutWavePaths(section, bio, card));
        }

        const observer = new ResizeObserver(updateWavePaths);
        observer.observe(section);
        observer.observe(bio);
        observer.observe(card);
        updateWavePaths();

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={aboutRef}
            id="about"
            className={`about${showAboutWaves ? ' about-waves-visible' : ''}`}
        >
            {wavePaths.length > 0 && (
                <svg key={waveReplay} className="about-wave" aria-hidden="true">
                    {aboutStrands.map(({ name, offset, delay }, index) => (
                        <g
                            key={name}
                            className={`about-wave-strand about-wave-strand-${name}`}
                            style={{ '--wave-delay': `${delay}ms`, '--wave-offset': `${offset}px` }}
                        >
                            <path className="about-wave-trace" pathLength="1" d={wavePaths[index]} />
                            <path className="about-wave-pulse" pathLength="1" d={wavePaths[index]} />
                            <path className="about-wave-pulse about-wave-pulse--second" pathLength="1" d={wavePaths[index]} />
                        </g>
                    ))}
                </svg>
            )}

            <div className="about-container">

                <div className="about-text" ref={bioRef}>
                    <span className="about-label">GET TO KNOW ME</span>

                    <h2>Building with purpose. Creating with curiosity.</h2>

                    <p>
                        I'm a software developer who enjoys both the problem-solving and creative sides of coding.
                        There's something rewarding about working through a challenge, improving
                        how something functions, and seeing it all come together visually.
                    </p>

                    <p>
                        With a background in retail leadership, I've developed strong skills in
                        collaboration, adaptability, and problem-solving in fast-paced environments.
                        I've carried those experiences into software development, where I continue to
                        learn and build full-stack applications using React, JavaScript, Node.js, Express,
                        and PostgreSQL.
                    </p>

                    <p>
                        What I enjoy most is the process of creating and refining - from figuring
                        out the logic behind an application to experimenting with layouts, colors, 
                        and small details that make the final experience feel complete.
                    </p>
                </div>

                <div className="about-strengths" ref={strengthsRef}>
                    <h3>What I bring</h3>

                    <div className="strength-item">
                        <Code2 size={20} />
                        <span>Full-Stack Development</span>
                    </div>
                    <div className="strength-item">
                        <Palette size={20} />
                        <span>Creative & Visual Thinking</span>
                    </div>
                    <div className="strength-item">
                        <Users size={20} />
                        <span>Team Collaboration & Leadership</span>
                    </div>
                    <div className="strength-item">
                        <BookOpen size={20} />
                        <span>Continuous Learning</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
