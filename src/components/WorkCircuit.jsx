import { useEffect, useRef, useState } from "react";

const desktop = {
    viewBox: "0 0 1440 600",
    origin: [500, 516],
    branches: [
        { path: "M500 516 H365 L340 491 H110", tip: [110, 491], direction: [-1, 0], delay: 160, duration: 780 },
        { path: "M500 516 L580 436 H850 L874 412 H970", tip: [970, 412], direction: [1, 0], delay: 260, duration: 900 },
        { path: "M500 516 H645 L672 543 H1170", tip: [1170, 543], direction: [1, 0], delay: 360, duration: 1000 },
        { path: "M110 491 H90 L48 449 V335 L77 306 V174", tip: [77, 174], direction: [0, -1], delay: 940, duration: 780 },
        { path: "M110 491 H104 L63 450 V347 L94 316 V242 H116", tip: [116, 242], direction: [1, 0], delay: 1040, duration: 720 },
        { path: "M970 412 H1100 L1122 390 H1210", tip: [1210, 390], direction: [1, 0], delay: 1160, duration: 540 },
        { path: "M1170 543 H1215 L1338 420 V309 L1372 275 V179", tip: [1372, 179], direction: [0, -1], delay: 1360, duration: 860 },
        { path: "M1170 543 H1240 L1353 430 V325 L1394 284 V123", tip: [1394, 123], direction: [0, -1], delay: 1460, duration: 900 },
        { path: "M104 491 L126 469 V413 L150 389 V360", tip: [150, 360], direction: [0, -1], delay: 1760, duration: 540, accent: true},
        { path: "M126 413 H177 L193 429 V460 H216", tip: [216, 460], direction: [1, 0], delay: 2010, duration: 500, accent: true },
        { path: "M1338 420 H1302 L1276 394 V242 L1256 222 V154", tip: [1256, 154], direction: [0, -1], delay: 1920, duration: 760, accent: true },
        { path: "M1276 242 H1300 L1313 229 V126", tip: [1313, 126], direction: [0, -1], delay: 2390, duration: 490, accent: true },
        { path: "M895 543 L920 518 H990 L1004 504 H1060", tip: [1060, 504], direction: [1, 0], delay: 1310, duration: 540, accent: true },
    ],
};

const mobile = {
    viewBox: "0 0 320 52",
    origin: [42, 30],
    branches: [
        { path: "M42 30 H125 L140 15 H236", tip: [236, 15], direction: [1, 0], delay: 140, duration: 620 },
        { path: "M42 30 H108 L119 41 H199 L210 30 H263", tip: [263, 30], direction: [1, 0], delay: 300, duration: 680 },
    ],
};

const pixelScatter = [
    [11, -5],
    [19, 3],
    [28, -8],
];

export default function WorkCircuit({ compact = false, flip = false }) {
    const circuitRef = useRef(null);
    const [isVisible, setIsVisible] = useState(() => typeof IntersectionObserver === "undefined");
    const { viewBox, origin, branches } = compact ? mobile : desktop;

    useEffect(() => {
        const circuit = circuitRef.current;

        if (typeof IntersectionObserver === "undefined") {
            return;
        }

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { rootMargin: "0px 0px -60px 0px" });

        observer.observe(circuit);
        return () => observer.disconnect();
    }, []);

    return (
        <svg
            ref={circuitRef}
            className={`work-circuit work-circuit--${compact ? "mobile" : "desktop"}${isVisible ? " is-visible" : ""}`}
            viewBox={viewBox}
            preserveAspectRatio={compact ? "xMidYMid meet" : "none"}
            aria-hidden="true"
        >
            <g transform={flip ? "translate(320 0) scale(-1 1)" : undefined}>
                {branches.map(({ path, tip, direction, delay, duration, accent }) => (
                    <g
                        key={path}
                        className={accent ? "work-circuit__branch--accent" : undefined}
                        style={{
                            "--trace-delay": `${delay}ms`,
                            "--trace-duration": `${duration}ms`,
                            "--tip-delay": `${delay + duration}ms`,
                        }}
                    >
                        <path className="work-circuit__trace" d={path} pathLength="1" />
                        <path className="work-circuit__signal" d={path} pathLength="1" />
                        <circle className="work-circuit__tip" cx={tip[0]} cy={tip[1]} r="3" />

                        {pixelScatter.map(([forward, sideways], index) => {
                            const [dx, dy] = direction;
                            const x = dx * forward - dy * sideways;
                            const y = dy * forward + dx * sideways;

                            return (
                                <rect
                                    key={forward}
                                    className="work-circuit__pixel"
                                    x={tip[0] - 2}
                                    y={tip[1] - 2}
                                    width="4"
                                    height="4"
                                    style={{
                                        "--pixel-x": `${x}px`,
                                        "--pixel-y": `${y}px`,
                                        "--pixel-delay": `${delay + duration + index * 45}ms`,
                                    }}
                                />
                            );
                        })}
                    </g>
                ))}

                <circle
                    className="work-circuit__origin"
                    cx={origin[0]}
                    cy={origin[1]}
                    r={compact ? 4 : 7}
                />
            </g>
        </svg>
    );
}
