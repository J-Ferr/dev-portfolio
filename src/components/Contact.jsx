import './Contact.css';
import { Mail, CodeXml, BriefcaseBusiness, FileText } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

function Contact() {
    const contactRef = useRef(null);
    const waveRef = useRef(null);
    const [showContactWaves, setShowContactWaves] = useState(false);
    
    useEffect(() => {
        const section = contactRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => setShowContactWaves(entry.isIntersecting),
            { rootMargin: '0px 0px -100px 0px' }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const svg = waveRef.current;
        if (!showContactWaves || !svg) return;

        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const waves = Array.from(svg.querySelectorAll('path'), (path) => {
            const length = path.getTotalLength();
            const steps = Math.max(1, Math.ceil(length / 8));
            const points = Array.from({ length: steps + 1 }, (_, index) =>
                path.getPointAtLength((index / steps) * length)
            );

            return { path, original: path.getAttribute('d'), points };
        });

        let frameId;
        let startTime;

        function animate(now) {
            startTime ??= now;
            const elapsed = (now - startTime) / 1000;
            const strength = Math.min(elapsed / 0.6, 1);

            waves.forEach(({ path, points }, index) => {
                const coordinates = points.map(({ x, y }) => {
                    const progress = Math.max(0, Math.min(1, x / 1440));
                    const envelope = Math.sin(progress * Math.PI);
                    const phase = progress * 2 * Math.PI * 1.75 - elapsed * 1.4 + index * 0.22;
                    const ripple = Math.sin(phase) * 32 * envelope * strength;

                    return `${x.toFixed(2)} ${(y + ripple).toFixed(2)}`;
                });

                path.setAttribute('d', `M ${coordinates.join(' L ')}`);
            });

            frameId = requestAnimationFrame(animate);
        }

        function stop() {
            cancelAnimationFrame(frameId);
            startTime = undefined;
            waves.forEach(({ path, original }) => path.setAttribute('d', original));
        }

        function syncMotion() {
            stop();
            if (!motion.matches) frameId = requestAnimationFrame(animate);
        }

        syncMotion();
        motion.addEventListener('change', syncMotion);

        return () => {
            motion.removeEventListener('change', syncMotion);
            stop();
        };
    }, [showContactWaves]);
    return(
        <section className={`contact-section${showContactWaves ? ' contact-waves-visible' : ''}`} id="contact" ref={contactRef}>
            <svg ref={waveRef}
                className="contact-wave"
                viewBox="0 0 1440 460"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <path
                    pathLength="1"
                    style={{ color: '#16a378' }}
                    d="M -32 268 C 152 268, 245 142, 436 142 S 790 286, 1000 286 S 1270 144, 1472 144"
                />
                <path
                    pathLength="1"
                    style={{ color: '#355cff' }}
                    d="M -32 290 C 152 290, 245 156, 436 156 S 790 300, 1000 300 S 1270 166, 1472 166"
                />
                <path
                    pathLength="1"
                    style={{ color: '#c8f26a' }}
                    d="M -32 312 C 152 312, 245 170, 436 170 S 790 314, 1000 314 S 1270 188, 1472 188"
                />
                <path
                    pathLength="1"
                    style={{ color: '#ffae24' }}
                    d="M -32 334 C 152 334, 245 184, 436 184 S 790 328, 1000 328 S 1270 210, 1472 210"
                />
            </svg>

            <div className="contact-container">

                <span className="contact-label">LET'S CONNECT</span>

                <h2>Let's build something together.</h2>

                <p className="contact-intro">
                    I'm always excited to connect with people who share a love for 
                    technology, creativity, and building something meaningful. 
                    Whether it's a new opportunity, a collaboration, or simply a 
                    conversation, I'd love to hear from you.
                </p>

                <a className="contact-button" href="mailto:arellano.ferrara1@gmail.com">
                    <Mail size={20} />
                    <span>Get in touch</span>
                </a>

                <div className="contact-socials">
                    <a href="https://github.com/J-Ferr" target="_blank" rel="noopener noreferrer">
                        <CodeXml size={20} />
                        <span>GitHub</span>
                    </a>
                    <a href="https://www.linkedin.com/in/jaaferrara" target="_blank" rel="noopener noreferrer">
                        <BriefcaseBusiness size={20} />
                        <span>LinkedIn</span>
                    </a>
                    <a href="/JAF-Resume.pdf" target="_blank" rel="noopener noreferrer" className="contact-link">
                        <FileText size={20} />
                        <span>View Resume</span>
                    </a>
                </div>

            </div>
        </section>
    );
}

export default Contact;