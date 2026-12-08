import './About.css';
import { useEffect, useRef, useState } from 'react';
import { Code2, Users, BookOpen, Palette } from 'lucide-react';

/*circuit layout function */
function getAboutWavePath(section, bio, card) {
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

        return `
            M ${width * 0.54} -12
            C ${width * 0.52} ${topTurn - 4}, ${left} 5, ${left} ${topTurn}
            V ${gapY - 20}
            Q ${left} ${gapY}, ${left + 24} ${gapY}
            H ${right - 24}
            Q ${right} ${gapY}, ${right} ${gapY + 24}
            V ${height + 12}
        `;
    }

    const highY = Math.max(18, Math.min(bioTop, cardTop) - 34);
    const right = Math.min(width - 12, cardRight + 18);
    const bendY = Math.max(highY + 30, cardTop + 30);

    return `
        M -12 -16
        C ${width * 0.09} ${highY}, ${width * 0.18} ${highY + 12}, ${width * 0.28} ${highY + 12}
        S ${width * 0.58} ${highY - 14}, ${right - 105} ${highY}
        C ${right - 42} ${highY}, ${right} ${bendY - 42}, ${right} ${bendY}
        C ${right} ${cardBottom - 40}, ${right + 8} ${cardBottom + 22}, ${width + 18} ${height - 14}
    `;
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
    const [wavePath, setWavePath] = useState('');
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

        function updateWavePath() {
            setWavePath(getAboutWavePath(section, bio, card));
        }

        const observer = new ResizeObserver(updateWavePath);
        observer.observe(section);
        observer.observe(bio);
        observer.observe(card);
        updateWavePath();

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={aboutRef}
            id="about"
            className={`about${showAboutWaves ? ' about-waves-visible' : ''}`}
        >
            {wavePath && (
                <svg key={waveReplay} className="about-wave" aria-hidden="true">
                    {aboutStrands.map(({ name, offset, delay }) => (
                        <g
                            key={name}
                            className={`about-wave-strand about-wave-strand-${name}`}
                            style={{ '--wave-delay': `${delay}ms`, '--wave-offset': `${offset}px` }}
                        >
                            <path className="about-wave-trace" pathLength="1" d={wavePath} />
                            <path className="about-wave-pulse" pathLength="1" d={wavePath} />
                            <path className="about-wave-pulse about-wave-pulse--second" pathLength="1" d={wavePath} />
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
