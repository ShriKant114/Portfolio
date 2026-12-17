import React, { useRef } from "react";
import {
    motion as Motion,
    useInView,
    useReducedMotion,
    useScroll,
    useSpring,
} from "framer-motion";
import OPTUS from "../assets/icon/optus.png";
import MPPKVVKL from "../assets/icon/MPPKVVKL.png";

const experienceData = [
    {
        index: "01",
        company: "MPPKVVKL",
        role: "Graduate Apprenticeship Trainee",
        duration: "Aug 2026 – Present",
        location: "Jabalpur, Madhya Pradesh",
        logo: MPPKVVKL,
        current: true,
        visual: "power",
        accent: "var(--timeline-power-accent)",
        accentSoft: "var(--timeline-power-accent-soft)",
    },
    {
        index: "02",
        company: "Optus EduTech Solutions",
        role: "Product Associate Intern",
        duration: "Jan 2026 – Jul 2026",
        location: "Jabalpur, Madhya Pradesh",
        logo: OPTUS,
        current: false,
        visual: "edtech",
        accent: "var(--timeline-edtech-accent)",
        accentSoft: "var(--timeline-edtech-accent-soft)",
    },
];

const CalendarIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
    >
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 11h18" />
    </svg>
);

const PinIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
    >
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
    </svg>
);

const platformNodes = [
    { x: 86, y: 84, icon: "career", delay: 0 },
    { x: 210, y: 60, icon: "interview", delay: 0.5 },
    { x: 334, y: 84, icon: "skills", delay: 1 },
    { x: 74, y: 236, icon: "classes", delay: 1.5 },
    { x: 346, y: 236, icon: "coding", delay: 2 },
];

const PlatformIcon = ({ name }) => {
    const common = {
        stroke: "var(--art-line-1)",
        strokeOpacity: 0.65,
        strokeWidth: 1.4,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        fill: "none",
    };

    if (name === "career") {
        return (
            <g {...common}>
                <rect x="-9" y="-4" width="18" height="12" rx="2" />
                <path d="M-4 -4 V-7 A2 2 0 0 1 -2 -9 H2 A2 2 0 0 1 4 -7 V-4" />
                <path d="M-9 1 H9" />
            </g>
        );
    }

    if (name === "skills") {
        return (
            <g {...common}>
                <path d="M0 -9 L9 -4 L0 1 L-9 -4 Z" />
                <path d="M-9 1 L0 6 L9 1" />
                <path d="M-9 5 L0 10 L9 5" />
            </g>
        );
    }

    if (name === "classes") {
        return (
            <g {...common}>
                <path d="M0 -8 L11 -3 L0 2 L-11 -3 Z" />
                <path d="M-6 0 V6 Q0 10 6 6 V0" />
                <path d="M9 -1 V5" />
            </g>
        );
    }

    if (name === "coding") {
        return (
            <g {...common}>
                <path d="M-6 -6 L-11 0 L-6 6" />
                <path d="M6 -6 L11 0 L6 6" />
                <path d="M2 -8 L-2 8" />
            </g>
        );
    }

    return (
        <g {...common}>
            <path d="M-9 -6 H9 A2 2 0 0 1 11 -4 V4 A2 2 0 0 1 9 6 H-2 L-6 9 V6 H-9 A2 2 0 0 1 -11 4 V-4 A2 2 0 0 1 -9 -6 Z" />
            <path d="M-4 0 L-1 3 L5 -3" />
        </g>
    );
};

const PowerArtwork = ({ reduceMotion }) => (
    <div className="relative flex h-full w-full items-center justify-center p-4">
        <div className="absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(245,183,74,0.16),transparent_70%)] blur-3xl" />
        <Motion.svg
            viewBox="0 0 420 320"
            className="relative h-full w-full max-h-[320px] drop-shadow-[0_0_20px_rgba(245,183,74,0.12)]"
            fill="none"
            aria-hidden="true"
            animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
            <defs>
                <linearGradient
                    id="powerLine"
                    x1="0"
                    y1="0"
                    x2="420"
                    y2="320"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop stopColor="var(--art-line-1)" stopOpacity="var(--art-stop-1)" />
                    <stop offset="0.5" stopColor="var(--art-accent)" stopOpacity="var(--art-stop-2)" />
                    <stop offset="1" stopColor="var(--art-accent-2)" stopOpacity="var(--art-stop-3)" />
                </linearGradient>
                <radialGradient
                    id="powerHalo"
                    cx="0"
                    cy="0"
                    r="1"
                    gradientTransform="translate(210 150) scale(180 130)"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop stopColor="var(--art-accent)" stopOpacity="0.14" />
                    <stop offset="1" stopColor="var(--art-accent)" stopOpacity="0" />
                </radialGradient>
            </defs>

            <ellipse cx="210" cy="150" rx="180" ry="130" fill="url(#powerHalo)" />

            <path d="M0 284 H420" stroke="url(#powerLine)" strokeOpacity="0.12" />
            <path d="M0 262 H420" stroke="url(#powerLine)" strokeOpacity="0.06" />

            <g
                stroke="url(#powerLine)"
                strokeOpacity="0.18"
                strokeWidth="0.8"
                strokeLinecap="round"
            >
                <path d="M66 284 L88 122 L110 284" />
                <path d="M76 200 H100 M72 232 H104 L72 232 M80 168 H96" />
            </g>

            <Motion.g
                stroke="url(#powerLine)"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={
                    reduceMotion
                        ? undefined
                        : { opacity: [0.6, 0.95, 0.6] }
                }
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                <path d="M182 292 L204 78 L232 78 L254 292" />
                <path d="M196 292 L210 78 M240 292 L226 78" />
                <path d="M204 78 L188 100 H248 L232 78" />
                <path d="M188 100 L210 112 L248 100" />
                <path d="M188 100 H160 M248 100 H276" />
                <path d="M160 100 L168 114 M276 100 L268 114" />
                <path d="M190 140 H246 M186 175 H250 M181 210 H255 M176 245 H260 M171 280 H265" />
                <path d="M190 140 L250 175 M246 140 L186 175 M186 175 L255 210 M181 175 L250 210 M181 210 L260 245 M176 210 L255 245 M176 245 L265 280 M171 245 L260 280" />
                <path d="M160 100 L160 120 M276 100 L276 120" strokeOpacity="0.7" />
                <circle
                    cx="160"
                    cy="123"
                    r="3"
                    fill="var(--art-accent)"
                    fillOpacity="0.6"
                    stroke="none"
                />
                <circle
                    cx="276"
                    cy="123"
                    r="3"
                    fill="var(--art-accent)"
                    fillOpacity="0.6"
                    stroke="none"
                />
            </Motion.g>

            <g
                stroke="url(#powerLine)"
                strokeWidth="1.2"
                strokeOpacity="0.35"
                fill="none"
                strokeLinecap="round"
            >
                <path d="M0 70 C90 105 130 100 160 120" />
                <path d="M276 120 C310 100 350 105 420 70" />
                <path d="M0 96 C90 130 130 125 160 120" strokeOpacity="0.18" />
                <path d="M276 120 C310 125 350 130 420 96" strokeOpacity="0.18" />
            </g>

            <g
                stroke="var(--art-accent)"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
            >
                <Motion.path
                    d="M0 70 C90 105 130 100 160 120"
                    strokeDasharray="4 42"
                    strokeOpacity="0.6"
                    animate={
                        reduceMotion
                            ? undefined
                            : { strokeDashoffset: [0, -92] }
                    }
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
                <Motion.path
                    d="M276 120 C310 100 350 105 420 70"
                    strokeDasharray="4 42"
                    strokeOpacity="0.6"
                    animate={
                        reduceMotion
                            ? undefined
                            : { strokeDashoffset: [0, -92] }
                    }
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                        delay: 1.2,
                    }}
                />
            </g>

            <Motion.g
                animate={reduceMotion ? undefined : { opacity: [0.2, 0.65, 0.2] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
                <circle cx="120" cy="70" r="1.5" fill="var(--art-line-1)" fillOpacity="0.5" />
                <circle cx="300" cy="52" r="1.5" fill="var(--art-line-1)" fillOpacity="0.4" />
                <circle cx="350" cy="182" r="1.2" fill="var(--art-accent-2)" fillOpacity="0.4" />
                <circle cx="64" cy="190" r="1.2" fill="var(--art-accent)" fillOpacity="0.4" />
            </Motion.g>

            {/* Smart meter */}
            <path
                d="M276 123 C302 138 320 158 333 186"
                stroke="url(#powerLine)"
                strokeOpacity="0.28"
                strokeWidth="1"
                strokeDasharray="3 6"
                fill="none"
            />

            <Motion.g
                animate={reduceMotion ? undefined : { opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    filter: "drop-shadow(0 10px 18px var(--art-shadow))",
                }}
            >
                <rect
                    x="304"
                    y="186"
                    width="82"
                    height="96"
                    rx="12"
                    fill="var(--art-device)"
                    stroke="url(#powerLine)"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                />
                <rect
                    x="314"
                    y="198"
                    width="62"
                    height="34"
                    rx="5"
                    fill="var(--art-accent-2)"
                    fillOpacity="0.08"
                    stroke="var(--art-accent-2)"
                    strokeOpacity="0.35"
                    strokeWidth="1"
                />
                <g
                    stroke="var(--art-accent-2)"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                >
                    <path d="M322 216 H334" />
                    <path d="M340 216 H346" />
                    <path d="M354 210 V222" />
                    <path d="M362 214 V218" strokeWidth="1" />
                </g>
                <rect
                    x="314"
                    y="242"
                    width="62"
                    height="4"
                    rx="2"
                    fill="var(--art-line-1)"
                    fillOpacity="0.08"
                />
                <Motion.rect
                    x="314"
                    y="242"
                    width="62"
                    height="4"
                    rx="2"
                    fill="var(--art-accent)"
                    fillOpacity="0.5"
                    style={{ transformOrigin: "314px 244px" }}
                    animate={
                        reduceMotion ? undefined : { scaleX: [0.26, 1, 0.26] }
                    }
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
                <circle
                    cx="345"
                    cy="264"
                    r="9"
                    stroke="var(--art-accent)"
                    strokeOpacity="0.3"
                    strokeWidth="1.5"
                />
                <Motion.circle
                    cx="345"
                    cy="264"
                    r="9"
                    stroke="var(--art-accent)"
                    strokeOpacity="0.8"
                    strokeWidth="1.5"
                    strokeDasharray="18 40"
                    animate={
                        reduceMotion
                            ? undefined
                            : { strokeDashoffset: [0, -56] }
                    }
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
                <circle cx="372" cy="268" r="2.5" fill="var(--art-accent-2)" fillOpacity="0.7" />

                <g
                    stroke="var(--art-accent-2)"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    fill="none"
                >
                    <Motion.path
                        d="M322 180 Q345 166 368 180"
                        strokeOpacity="0.5"
                        animate={
                            reduceMotion
                                ? undefined
                                : { opacity: [0.2, 0.85, 0.2] }
                        }
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                    <Motion.path
                        d="M316 172 Q345 152 374 172"
                        strokeOpacity="0.35"
                        animate={
                            reduceMotion
                                ? undefined
                                : { opacity: [0.15, 0.65, 0.15] }
                        }
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 0.5,
                        }}
                    />
                    <Motion.path
                        d="M310 164 Q345 138 380 164"
                        strokeOpacity="0.22"
                        animate={
                            reduceMotion
                                ? undefined
                                : { opacity: [0.1, 0.5, 0.1] }
                        }
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 1,
                        }}
                    />
                </g>
            </Motion.g>
        </Motion.svg>
    </div>
);

const EdTechArtwork = ({ reduceMotion }) => (
    <div className="relative flex h-full w-full items-center justify-center p-4">
        <div className="absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.16),transparent_70%)] blur-3xl" />
        <Motion.svg
            viewBox="0 0 420 320"
            className="relative h-full w-full max-h-[320px] drop-shadow-[0_0_20px_rgba(167,139,250,0.12)]"
            fill="none"
            aria-hidden="true"
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
            <defs>
                <linearGradient
                    id="learnLine"
                    x1="60"
                    y1="40"
                    x2="360"
                    y2="290"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop stopColor="var(--art-line-1)" stopOpacity="var(--art-stop-1)" />
                    <stop offset="0.55" stopColor="var(--art-line-2)" stopOpacity="var(--art-stop-2)" />
                    <stop offset="1" stopColor="var(--art-line-3)" stopOpacity="var(--art-stop-3)" />
                </linearGradient>
                <radialGradient
                    id="learnHalo"
                    cx="0"
                    cy="0"
                    r="1"
                    gradientTransform="translate(210 160) scale(170 120)"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop stopColor="var(--art-halo-learn)" stopOpacity="0.14" />
                    <stop offset="1" stopColor="var(--art-halo-learn)" stopOpacity="0" />
                </radialGradient>
            </defs>

            <ellipse cx="210" cy="160" rx="170" ry="120" fill="url(#learnHalo)" />

            <g transform="rotate(-18 210 160)">
                <Motion.ellipse
                    cx="210"
                    cy="160"
                    rx="138"
                    ry="44"
                    stroke="url(#learnLine)"
                    strokeOpacity="0.22"
                    strokeDasharray="3 14"
                    animate={
                        reduceMotion
                            ? undefined
                            : { strokeDashoffset: [0, -68] }
                    }
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
            </g>

            <Motion.g
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            >
                <circle
                    cx="210"
                    cy="160"
                    r="82"
                    stroke="url(#learnLine)"
                    strokeOpacity="0.26"
                />
                <ellipse
                    cx="210"
                    cy="160"
                    rx="82"
                    ry="30"
                    stroke="url(#learnLine)"
                    strokeOpacity="0.14"
                />
                <ellipse
                    cx="210"
                    cy="160"
                    rx="82"
                    ry="56"
                    stroke="url(#learnLine)"
                    strokeOpacity="0.14"
                />
                <Motion.g
                    animate={
                        reduceMotion
                            ? undefined
                            : { scaleX: [1, 0.35, 1] }
                    }
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    style={{ transformOrigin: "210px 160px" }}
                    stroke="url(#learnLine)"
                    strokeOpacity="0.14"
                >
                    <ellipse cx="210" cy="160" rx="30" ry="82" />
                    <ellipse cx="210" cy="160" rx="56" ry="82" />
                    <path d="M210 78 V242" />
                </Motion.g>

                {[
                    [210, 78],
                    [210, 242],
                    [128, 160],
                    [292, 160],
                    [152, 105],
                    [268, 215],
                    [268, 105],
                    [152, 215],
                ].map(([cx, cy], i) => (
                    <Motion.circle
                        key={`${cx}-${cy}`}
                        cx={cx}
                        cy={cy}
                        r="2.6"
                        fill="var(--art-line-1)"
                        fillOpacity="0.6"
                        animate={
                            reduceMotion
                                ? undefined
                                : {
                                      opacity: [0.3, 0.9, 0.3],
                                      scale: [1, 1.3, 1],
                                  }
                        }
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i * 0.35,
                        }}
                        style={{ transformOrigin: `${cx}px ${cy}px` }}
                    />
                ))}
            </Motion.g>

            {/* All-in-one platform hub */}
            <Motion.g
                animate={
                    reduceMotion
                        ? undefined
                        : { scale: [1, 1.04, 1], opacity: [0.85, 1, 0.85] }
                }
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    transformOrigin: "210px 160px",
                    filter: "drop-shadow(0 10px 18px var(--art-shadow))",
                }}
            >
                <circle cx="210" cy="160" r="44" fill="url(#learnHalo)" />
                <circle
                    cx="210"
                    cy="160"
                    r="34"
                    fill="var(--art-device)"
                    stroke="url(#learnLine)"
                    strokeOpacity="0.6"
                    strokeWidth="1.3"
                />
                <circle
                    cx="210"
                    cy="160"
                    r="26"
                    stroke="url(#learnLine)"
                    strokeOpacity="0.25"
                    strokeDasharray="2 6"
                />
                <g
                    transform="translate(210 160)"
                    stroke="url(#learnLine)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <rect x="-9" y="-9" width="7" height="7" rx="1.5" />
                    <rect x="2" y="-9" width="7" height="7" rx="1.5" />
                    <rect x="-9" y="2" width="7" height="7" rx="1.5" />
                    <path d="M5.5 2 V9 M2 5.5 H9" />
                </g>
            </Motion.g>

            {/* Platform connections */}
            <Motion.g
                stroke="url(#learnLine)"
                strokeWidth="1"
                strokeOpacity="0.24"
                strokeDasharray="3 7"
                animate={
                    reduceMotion
                        ? undefined
                        : { strokeDashoffset: [0, -40] }
                }
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
                {platformNodes.map(({ x, y, icon }) => (
                    <path key={icon} d={`M210 160 L${x} ${y}`} />
                ))}
            </Motion.g>

            {/* Feature nodes */}
            {platformNodes.map(({ x, y, icon, delay }) => (
                <g key={icon} transform={`translate(${x} ${y})`}>
                    <Motion.g
                        animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay,
                        }}
                        style={{
                            filter: "drop-shadow(0 6px 12px var(--art-shadow))",
                        }}
                    >
                        <rect
                            x="-21"
                            y="-21"
                            width="42"
                            height="42"
                            rx="12"
                            fill="var(--art-device)"
                            stroke="url(#learnLine)"
                            strokeOpacity="0.5"
                        />
                        <rect
                            x="-15"
                            y="-15"
                            width="30"
                            height="30"
                            rx="8"
                            fill="var(--art-line-1)"
                            fillOpacity="0.04"
                        />
                        <PlatformIcon name={icon} />
                    </Motion.g>
                </g>
            ))}
        </Motion.svg>
    </div>
);

const TimelineItem = ({ item, index }) => {
    const itemRef = useRef(null);
    const reduceMotion = useReducedMotion();
    const isInView = useInView(itemRef, { once: false, amount: 0.5 });
    const isEven = index % 2 === 0;

    const contentOrder = isEven ? "md:order-1" : "md:order-2";
    const artOrder = isEven ? "md:order-2" : "md:order-1";
    const artBorder = isEven
        ? "border-t md:border-l md:border-t-0"
        : "border-t md:border-r md:border-t-0";

    return (
        <li className="grid grid-cols-[28px_1fr] gap-4 md:grid-cols-[40px_1fr] md:gap-6">
            {/* Rail node */}
            <div
                ref={itemRef}
                className="relative z-10 flex justify-center pt-8"
            >
                <span
                    className={`relative flex h-7 w-7 items-center justify-center rounded-full border bg-[var(--bg-color)] transition-all duration-500 ${
                        isInView
                            ? "border-[var(--item-accent)] shadow-[0_0_0_5px_var(--item-accent-soft),0_0_24px_var(--item-accent-soft)]"
                            : "border-[var(--timeline-border)]"
                    }`}
                >
                    <span
                        className="h-2 w-2 rounded-full transition-all duration-500"
                        style={{
                            backgroundColor: isInView
                                ? item.accent
                                : "var(--timeline-track)",
                        }}
                    />
                    {item.current && (
                        <span
                            className="absolute inset-0 animate-ping rounded-full border opacity-40"
                            style={{ borderColor: item.accent }}
                            aria-hidden="true"
                        />
                    )}
                </span>
            </div>

            {/* Experience panel */}
            <Motion.article
                initial={{ opacity: 0, y: reduceMotion ? 0 : 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                    duration: reduceMotion ? 0 : 0.65,
                    ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                    "--item-accent": item.accent,
                    "--item-accent-soft": item.accentSoft,
                }}
                className="group relative overflow-hidden rounded-[2rem] border border-[var(--timeline-border)] bg-[var(--timeline-card)] shadow-[0_20px_60px_-40px_var(--shadow-color)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1 hover:border-[var(--item-accent)] hover:shadow-[0_30px_90px_-40px_var(--item-accent-soft)]"
            >
                <span
                    className="absolute inset-x-0 top-0 z-20 h-px opacity-50 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                        background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
                    }}
                    aria-hidden="true"
                />

                <div className="grid md:grid-cols-[1.06fr_0.94fr]">
                    {/* Content */}
                    <div
                        className={`relative z-10 flex flex-col justify-center p-7 sm:p-9 md:p-10 ${contentOrder}`}
                    >
                        <div className="flex items-center gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-2.5 shadow-[0_12px_32px_-14px_rgba(0,0,0,0.6)] ring-1 ring-black/5 md:h-16 md:w-16 md:p-3">
                                <img
                                    src={item.logo}
                                    alt={`${item.company} logo`}
                                    loading="lazy"
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>
                            <div className="min-w-0">
                                <h3 className="text-xl font-bold leading-tight tracking-tight sm:text-2xl md:text-[28px]">
                                    {item.company}
                                </h3>
                                <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                                    <p
                                        className="text-sm font-semibold sm:text-base"
                                        style={{ color: item.accent }}
                                    >
                                        {item.role}
                                    </p>
                                    {item.current && (
                                        <span
                                            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em]"
                                            style={{
                                                borderColor: item.accent,
                                                color: item.accent,
                                            }}
                                        >
                                            <span className="relative flex h-1.5 w-1.5">
                                                <span
                                                    className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                                                    style={{
                                                        backgroundColor:
                                                            item.accent,
                                                    }}
                                                />
                                                <span
                                                    className="relative inline-flex h-1.5 w-1.5 rounded-full"
                                                    style={{
                                                        backgroundColor:
                                                            item.accent,
                                                    }}
                                                />
                                            </span>
                                            Current
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="mt-7 h-px w-full bg-gradient-to-r from-[var(--timeline-border)] to-transparent" />

                        <div className="mt-6 flex flex-wrap gap-2.5">
                            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--timeline-border)] bg-[var(--timeline-art)] px-3.5 py-2 text-xs opacity-80 sm:text-[13px]">
                                <CalendarIcon />
                                {item.duration}
                            </span>
                            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--timeline-border)] bg-[var(--timeline-art)] px-3.5 py-2 text-xs opacity-80 sm:text-[13px]">
                                <PinIcon />
                                {item.location}
                            </span>
                        </div>
                    </div>

                    {/* Artwork */}
                    <div
                        aria-hidden="true"
                        className={`relative min-h-[220px] overflow-hidden border-[var(--timeline-border)] bg-[var(--timeline-art)] md:min-h-[320px] ${artOrder} ${artBorder}`}
                    >
                        {item.visual === "power" ? (
                            <PowerArtwork reduceMotion={reduceMotion} />
                        ) : (
                            <EdTechArtwork reduceMotion={reduceMotion} />
                        )}

                        <span className="pointer-events-none absolute right-4 top-1 select-none text-[88px] font-black leading-none tracking-tighter text-[var(--timeline-index)] md:right-6 md:top-2 md:text-[124px]">
                            {item.index}
                        </span>

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--timeline-card)] via-transparent to-transparent opacity-[var(--timeline-art-fade)]" />
                    </div>
                </div>
            </Motion.article>
        </li>
    );
};

const ExperienceTimeline = () => {
    const timelineRef = useRef(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ["start 78%", "end 72%"],
    });
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 90,
        damping: 26,
        restDelta: 0.001,
    });
    const lineScale = reduceMotion ? scrollYProgress : smoothProgress;

    return (
        <section
            id="journey"
            className="relative overflow-hidden px-5 py-20 sm:px-10 md:px-20 md:py-28"
            style={{ backgroundImage: "var(--timeline-section-bg)" }}
        >
            <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                aria-hidden="true"
            >
                <div className="absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-[var(--timeline-glow)] opacity-25 blur-[130px]" />
                <div className="absolute bottom-10 right-0 h-64 w-64 rounded-full bg-[var(--timeline-accent-soft)] opacity-30 blur-[110px]" />
            </div>

            <div className="relative mx-auto max-w-6xl">
                <div className="flex flex-col items-center text-center">
                    <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                        Experience
                    </h2>
                    <span
                        className="mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[var(--timeline-accent)] to-transparent"
                        aria-hidden="true"
                    />
                </div>

                <div ref={timelineRef} className="relative mt-16 md:mt-20">
                    <div
                        className="absolute bottom-2 left-[13px] top-2 w-px -translate-x-1/2 rounded-full bg-[var(--timeline-track)] md:left-5"
                        aria-hidden="true"
                    >
                        <Motion.div
                            style={{ scaleY: lineScale }}
                            className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[var(--timeline-accent)] via-[var(--timeline-accent)] to-[var(--art-halo-learn)] shadow-[0_0_16px_var(--timeline-glow)]"
                        />
                    </div>

                    <ol className="relative space-y-8 md:space-y-12">
                        {experienceData.map((item, index) => (
                            <TimelineItem
                                key={item.company}
                                item={item}
                                index={index}
                            />
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
};

export default ExperienceTimeline;
