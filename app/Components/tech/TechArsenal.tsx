'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { ComponentType, RefObject } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

import {
    X,
    Terminal,
    FolderGit2,
    BookOpen,
    Code2,
    Database,
    BrainCircuit,
    Layers3,
    FlaskConical,
    ScanLine,
    BarChart3,
} from 'lucide-react';

import {
    FaJava,
    FaPython,
    FaJs,
    FaReact,
    FaNodeJs,
    FaGitAlt,
    FaGithub,
} from 'react-icons/fa';

import {
    SiTypescript,
    SiNextdotjs,
    SiSpringboot,
    SiHtml5,
    SiCss,
    SiTailwindcss,
    SiVite,
    SiExpress,
    SiFastapi,
    SiPostgresql,
    SiMongodb,
    SiPrisma,
    SiSqlalchemy,
    SiScikitlearn,
    SiPandas,
    SiNumpy,
    SiOpencv,
    SiMediapipe,
    SiPytest,
    SiVitest,
    SiPostman,
} from 'react-icons/si';

import { TbSql } from 'react-icons/tb';

type TechIcon = ComponentType<{ className?: string }>;

type Category =
    | 'Languages & Core'
    | 'Frontend & UI'
    | 'Backend & APIs'
    | 'Databases & ORM'
    | 'AI/ML & Computer Vision'
    | 'Testing & Developer Tools';

interface TechItem {
    id: string;
    name: string;
    category: Category;
    icon: TechIcon;
    accentHex: string;
    learned: string;
    whereUsed: string;
    howApplied: string;
}

const techItems: TechItem[] = [

    {
        id: 'java',
        name: 'Java',
        category: 'Languages & Core',
        icon: FaJava,
        accentHex: '#F59E0B',
        learned: 'Object-oriented programming, collections, exception handling, and algorithmic problem-solving.',
        whereUsed: 'DilliDera backend & Java CLI builds / DSA practice.',
        howApplied: 'Using Java for the DilliDera backend and building console-based programs with OOP concepts and collections; also practicing data structures and algorithms.',
    },
    {
        id: 'python',
        name: 'Python',
        category: 'Languages & Core',
        icon: FaPython,
        accentHex: '#38BDF8',
        learned: 'Data processing, backend APIs, and computer vision / ML workflows.',
        whereUsed: 'FraudShield & FocusGuard Vision.',
        howApplied: 'Worked on data preparation, risk modeling workflows, FastAPI endpoints, and vision-based tracking logic.',
    },
    {
        id: 'javascript',
        name: 'JavaScript (ES6+)',
        category: 'Languages & Core',
        icon: FaJs,
        accentHex: '#FACC15',
        learned: 'Asynchronous execution, promises, modules, and full-stack web logic.',
        whereUsed: 'ORBIQ, DevPulse AI & internship work.',
        howApplied: 'Built interactive UI state, REST API integrations, and asynchronous application flows.',
    },
    {
        id: 'typescript',
        name: 'TypeScript',
        category: 'Languages & Core',
        icon: SiTypescript,
        accentHex: '#60A5FA',
        learned: 'Static typing, interfaces, and safer refactoring across application modules.',
        whereUsed: 'ARPIT.OS, DilliDera & TypeScript modules.',
        howApplied: 'Defined typed interfaces and component structures to keep frontend and application code more consistent.',
    },
    {
        id: 'sql',
        name: 'SQL',
        category: 'Languages & Core',
        icon: TbSql,
        accentHex: '#2DD4BF',
        learned: 'Relational schemas, joins, constraints, and structured querying.',
        whereUsed: 'PostgreSQL & SQLite workflows.',
        howApplied: 'Worked with relational tables and structured queries for storing and retrieving application data.',
    },

    {
        id: 'react',
        name: 'React.js',
        category: 'Frontend & UI',
        icon: FaReact,
        accentHex: '#22D3EE',
        learned: 'Component composition, hooks/state management, and responsive UI architecture.',
        whereUsed: 'ORBIQ, FraudShield, DevPulse AI & DilliDera.',
        howApplied: 'Built interactive views, task/analytics interfaces, and client workflows connected to backend APIs.',
    },
    {
        id: 'nextjs',
        name: 'Next.js',
        category: 'Frontend & UI',
        icon: SiNextdotjs,
        accentHex: '#E2E8F0',
        learned: 'React-based application architecture, file-system routing, rendering strategies, and full-stack web application structure.',
        whereUsed: 'ARPIT.OS & DilliDera.',
        howApplied: 'Using Next.js to build the portfolio and develop DilliDera’s frontend application.',
    },
    {
        id: 'vite',
        name: 'Vite',
        category: 'Frontend & UI',
        icon: SiVite,
        accentHex: '#A78BFA',
        learned: 'Fast dev server bundling and modern frontend build configuration.',
        whereUsed: 'React frontend setups.',
        howApplied: 'Used Vite for fast local development and production bundling in web projects.',
    },
    {
        id: 'tailwind',
        name: 'Tailwind CSS',
        category: 'Frontend & UI',
        icon: SiTailwindcss,
        accentHex: '#38BDF8',
        learned: 'Utility-first styling, responsive breakpoints, and dark design systems.',
        whereUsed: 'Web apps & dark interfaces.',
        howApplied: 'Created responsive layouts, card surfaces, and consistent spacing across viewports.',
    },
    {
        id: 'recharts',
        name: 'Recharts',
        category: 'Frontend & UI',
        icon: BarChart3,
        accentHex: '#34D399',
        learned: 'Data visualization components for presenting structured metrics.',
        whereUsed: 'Dashboard & analytics views.',
        howApplied: 'Used chart components to display structured data and visual summaries in dashboards.',
    },
    {
        id: 'pyqt6',
        name: 'PyQt6',
        category: 'Frontend & UI',
        icon: Code2,
        accentHex: '#4ADE80',
        learned: 'Desktop GUI layouts, widgets, and event-driven controls in Python.',
        whereUsed: 'FocusGuard Vision.',
        howApplied: 'Built a desktop interface in Python for interacting with the local vision workflow.',
    },
    {
        id: 'html5',
        name: 'HTML5',
        category: 'Frontend & UI',
        icon: SiHtml5,
        accentHex: '#FB923C',
        learned: 'Semantic page structure, forms, and accessible markup.',
        whereUsed: 'Web & portfolio pages.',
        howApplied: 'Structured semantic sections, headings, and interactive form elements.',
    },
    {
        id: 'css3',
        name: 'CSS3',
        category: 'Frontend & UI',
        icon: SiCss,
        accentHex: '#60A5FA',
        learned: 'Grid/flexbox layouts, transitions, and visual styling.',
        whereUsed: 'Web & portfolio pages.',
        howApplied: 'Styled responsive layouts, hover transitions, and visual hierarchy.',
    },

    {
        id: 'nodejs',
        name: 'Node.js',
        category: 'Backend & APIs',
        icon: FaNodeJs,
        accentHex: '#4ADE80',
        learned: 'Server-side JavaScript, async I/O, and backend service workflows.',
        whereUsed: 'ORBIQ & DevPulse AI.',
        howApplied: 'Built backend services and server-side logic supporting full-stack features.',
    },
    {
        id: 'express',
        name: 'Express.js',
        category: 'Backend & APIs',
        icon: SiExpress,
        accentHex: '#E2E8F0',
        learned: 'REST routing, middleware, and request/response handling.',
        whereUsed: 'ORBIQ & DevPulse AI.',
        howApplied: 'Structured backend routes, middleware, and API request handling.',
    },
    {
        id: 'spring-boot',
        name: 'Spring Boot',
        category: 'Backend & APIs',
        icon: SiSpringboot,
        accentHex: '#6DB33F',
        learned: 'Java-based backend development, dependency injection, REST API development, and application configuration.',
        whereUsed: 'DilliDera backend (in progress).',
        howApplied: 'Setting up a modular Java backend with Spring Boot and Maven for DilliDera.',
    },
    {
        id: 'fastapi',
        name: 'FastAPI',
        category: 'Backend & APIs',
        icon: SiFastapi,
        accentHex: '#2DD4BF',
        learned: 'Python API endpoints, request/response schemas, and service integration.',
        whereUsed: 'FraudShield.',
        howApplied: 'Exposed backend/ML endpoints to connect Python risk workflows with application interfaces.',
    },
    {
        id: 'rest',
        name: 'REST APIs',
        category: 'Backend & APIs',
        icon: Code2,
        accentHex: '#C084FC',
        learned: 'HTTP methods, JSON payloads, and frontend-backend API integration.',
        whereUsed: 'ORBIQ, FraudShield & DevPulse AI.',
        howApplied: 'Connected frontend interfaces with backend services over REST endpoints.',
    },

    {
        id: 'postgresql',
        name: 'PostgreSQL',
        category: 'Databases & ORM',
        icon: SiPostgresql,
        accentHex: '#60A5FA',
        learned: 'Relational database design, schemas, and structured data persistence.',
        whereUsed: 'ORBIQ, FraudShield & DilliDera.',
        howApplied: 'Worked with relational tables and schemas for persisting structured project data.',
    },
    {
        id: 'mongodb',
        name: 'MongoDB',
        category: 'Databases & ORM',
        icon: SiMongodb,
        accentHex: '#34D399',
        learned: 'Document data modeling and flexible application storage.',
        whereUsed: 'ORBIQ backend.',
        howApplied: 'Used document-based storage for workspace and application records.',
    },
    {
        id: 'sqlite',
        name: 'SQLite',
        category: 'Databases & ORM',
        icon: Database,
        accentHex: '#38BDF8',
        learned: 'Lightweight local relational storage fundamentals.',
        whereUsed: 'Local & project data workflows.',
        howApplied: 'Used SQLite for lightweight local relational data storage during development.',
    },
    {
        id: 'prisma',
        name: 'Prisma ORM',
        category: 'Databases & ORM',
        icon: SiPrisma,
        accentHex: '#A78BFA',
        learned: 'Schema definitions and ORM-based database access.',
        whereUsed: 'ORBIQ data layer.',
        howApplied: 'Used Prisma schema and client concepts while working with the database layer.',
    },
    {
        id: 'sqlalchemy',
        name: 'SQLAlchemy',
        category: 'Databases & ORM',
        icon: SiSqlalchemy,
        accentHex: '#F87171',
        learned: 'Python ORM model definitions and relational database queries.',
        whereUsed: 'FraudShield backend.',
        howApplied: 'Defined Python models for relational tables in the FraudShield backend.',
    },
    {
        id: 'alembic',
        name: 'Alembic',
        category: 'Databases & ORM',
        icon: Database,
        accentHex: '#FBBF24',
        learned: 'Concepts behind database schema migrations in Python projects.',
        whereUsed: 'FraudShield backend setup.',
        howApplied: 'Explored migration-based schema management alongside SQLAlchemy models.',
    },

    {
        id: 'scikitlearn',
        name: 'Scikit-learn',
        category: 'AI/ML & Computer Vision',
        icon: SiScikitlearn,
        accentHex: '#FB923C',
        learned: 'Model training, evaluation, and tabular classification workflows.',
        whereUsed: 'FraudShield.',
        howApplied: 'Trained and evaluated machine-learning models for risk and fraud detection.',
    },
    {
        id: 'pandas',
        name: 'Pandas',
        category: 'AI/ML & Computer Vision',
        icon: SiPandas,
        accentHex: '#818CF8',
        learned: 'Tabular data cleaning, filtering, and feature preparation.',
        whereUsed: 'FraudShield dataset pipeline.',
        howApplied: 'Processed tabular datasets and prepared features for ML experimentation.',
    },
    {
        id: 'numpy',
        name: 'NumPy',
        category: 'AI/ML & Computer Vision',
        icon: SiNumpy,
        accentHex: '#38BDF8',
        learned: 'Numerical arrays and basic array operations in Python.',
        whereUsed: 'Python ML & vision workflows.',
        howApplied: 'Used numerical array operations during data and signal processing.',
    },
    {
        id: 'opencv',
        name: 'OpenCV',
        category: 'AI/ML & Computer Vision',
        icon: SiOpencv,
        accentHex: '#34D399',
        learned: 'Video frame capture, image preprocessing, and computer-vision basics.',
        whereUsed: 'FocusGuard Vision.',
        howApplied: 'Processed camera frames locally for real-time vision tracking.',
    },
    {
        id: 'mediapipe',
        name: 'MediaPipe',
        category: 'AI/ML & Computer Vision',
        icon: SiMediapipe,
        accentHex: '#22D3EE',
        learned: 'Real-time facial landmark tracking for attention signals.',
        whereUsed: 'FocusGuard Vision.',
        howApplied: 'Used facial landmarks to compute attention-related signals locally.',
    },

    {
        id: 'git',
        name: 'Git',
        category: 'Testing & Developer Tools',
        icon: FaGitAlt,
        accentHex: '#F97316',
        learned: 'Version control basics, commits, branches, and tracking changes.',
        whereUsed: 'Personal, team & internship work.',
        howApplied: 'Tracked code changes and managed branches across project repositories.',
    },
    {
        id: 'github',
        name: 'GitHub',
        category: 'Testing & Developer Tools',
        icon: FaGithub,
        accentHex: '#E2E8F0',
        learned: 'Hosting repositories and collaborating on codebases.',
        whereUsed: 'Personal & team repositories.',
        howApplied: 'Maintained project codebases and shared repositories on GitHub.',
    },
    {
        id: 'postman',
        name: 'Postman',
        category: 'Testing & Developer Tools',
        icon: SiPostman,
        accentHex: '#FB923C',
        learned: 'Sending API requests and inspecting endpoint responses.',
        whereUsed: 'Backend API development.',
        howApplied: 'Tested REST endpoints, request bodies, and responses during development.',
    },
    {
        id: 'pytest',
        name: 'Pytest',
        category: 'Testing & Developer Tools',
        icon: SiPytest,
        accentHex: '#38BDF8',
        learned: 'Basics of writing and running test functions in Python.',
        whereUsed: 'Python project workflows.',
        howApplied: 'Explored and wrote small verification checks in Python when testing logic.',
    },
    {
        id: 'vitest',
        name: 'Vitest',
        category: 'Testing & Developer Tools',
        icon: SiVitest,
        accentHex: '#A3E635',
        learned: 'Basics of running unit tests in JavaScript/TypeScript setups.',
        whereUsed: 'JS/TS project workflows.',
        howApplied: 'Explored test runner setup for verifying JavaScript/TypeScript utilities.',
    },
    {
        id: 'cvat',
        name: 'CVAT',
        category: 'Testing & Developer Tools',
        icon: ScanLine,
        accentHex: '#C084FC',
        learned: 'Visual annotation concepts for labeling image/video data.',
        whereUsed: 'Computer-vision data prep.',
        howApplied: 'Used annotation workflows for organizing visual labels in computer-vision tasks.',
    },
];

const categories: {
    name: Category;
    command: string;
    icon: TechIcon;
    headerColor: string;
}[] = [
    { name: 'Languages & Core', command: 'stack/languages', icon: Code2, headerColor: '#F59E0B' },
    { name: 'Frontend & UI', command: 'stack/frontend', icon: Layers3, headerColor: '#22D3EE' },
    { name: 'Backend & APIs', command: 'stack/backend', icon: Terminal, headerColor: '#34D399' },
    { name: 'Databases & ORM', command: 'stack/databases', icon: Database, headerColor: '#A78BFA' },
    { name: 'AI/ML & Computer Vision', command: 'stack/ai-ml', icon: BrainCircuit, headerColor: '#FB923C' },
    { name: 'Testing & Developer Tools', command: 'stack/tooling', icon: FlaskConical, headerColor: '#38BDF8' },
];

export default function TechArsenal() {
    const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);
    const [pausedTrack, setPausedTrack] = useState<'top' | 'bottom' | null>(null);

    const prefersReducedMotion = useReducedMotion();
    const modalRef = useRef<HTMLDivElement | null>(null);
    const closeButtonRef = useRef<HTMLButtonElement | null>(null);
    const triggerElementRef = useRef<HTMLElement | null>(null);

    const topTrackItems = useMemo(
        () => techItems.filter((_, index) => index % 2 === 0),
        []
    );

    const bottomTrackItems = useMemo(
        () => techItems.filter((_, index) => index % 2 !== 0),
        []
    );

    const groupedCategories = useMemo(
        () =>
            categories.map((category) => ({
                ...category,
                items: techItems.filter((item) => item.category === category.name),
            })),
        []
    );

    const handleOpenTech = (item: TechItem, trigger: HTMLElement) => {
        triggerElementRef.current = trigger;
        setSelectedTech(item);
    };

    const handleCloseTech = () => {
        setSelectedTech(null);
    };

    useEffect(() => {
        if (!selectedTech) {
            if (triggerElementRef.current) {
                triggerElementRef.current.focus();
                triggerElementRef.current = null;
            }
            return;
        }

        const focusTimer = window.requestAnimationFrame(() => {
            closeButtonRef.current?.focus();
        });

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                setSelectedTech(null);
                return;
            }

            if (event.key === 'Tab' && modalRef.current) {
                const focusable = modalRef.current.querySelectorAll<HTMLElement>(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );

                if (focusable.length === 0) return;

                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (event.shiftKey) {
                    if (
                        document.activeElement === first ||
                        !modalRef.current.contains(document.activeElement)
                    ) {
                        event.preventDefault();
                        last.focus();
                    }
                } else {
                    if (
                        document.activeElement === last ||
                        !modalRef.current.contains(document.activeElement)
                    ) {
                        event.preventDefault();
                        first.focus();
                    }
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            window.cancelAnimationFrame(focusTimer);
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [selectedTech]);

    const renderMarqueeButton = (
        item: TechItem,
        key: string,
        isDuplicate: boolean
    ) => {
        const Icon = item.icon;

        return (
            <button
                key={key}
                type="button"
                tabIndex={isDuplicate ? -1 : 0}
                aria-hidden={isDuplicate ? true : undefined}
                onClick={(e) => handleOpenTech(item, e.currentTarget)}
                aria-label={isDuplicate ? undefined : `Inspect ${item.name}`}
                className="
                    clickable
                    glass-card
                    px-4 py-2.5
                    rounded-xl
                    flex items-center gap-3
                    font-mono text-xs sm:text-sm
                    text-[#E6EDF7]
                    transition-all duration-200
                    shrink-0
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#67E8F9]
                "
                style={{
                    borderColor: `${item.accentHex}33`,
                }}
            >
                <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                        backgroundColor: `${item.accentHex}18`,
                        boxShadow: `0 0 14px ${item.accentHex}22`,
                    }}
                >
                    <span style={{ color: item.accentHex }} className="flex items-center justify-center">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                </span>
                <span className="font-medium whitespace-nowrap">{item.name}</span>
            </button>
        );
    };

    return (
        <section
            id="skills"
            className="
                scroll-mt-24
                py-16 md:py-20 lg:py-24
                relative
                overflow-hidden
                border-t border-[#1C2433]
            "
        >

            <div className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-16 mb-8 md:mb-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <span className="font-mono text-[10px] sm:text-xs text-[#67E8F9] font-bold tracking-widest uppercase mb-2 block">
                            $ query engine
                        </span>

                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading tracking-tight text-[#E6EDF7] uppercase">
                            &gt; tech --list
                        </h2>

                        <div className="w-14 md:w-16 h-0.5 bg-[#67E8F9]/50 mt-3" />

                        <p className="text-sm sm:text-base text-[#8FA0B8] mt-4 max-w-xl leading-relaxed">
                            Technologies I&apos;ve worked with across backend, AI/CV, and full-stack projects.
                        </p>
                    </div>

                    <p className="font-mono text-[10px] sm:text-xs text-[#8FA0B8] flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#34D399]" />
                        <span>Hover to pause · Click to inspect · {techItems.length} items</span>
                    </p>
                </div>
            </div>

            <div className="space-y-3 border-y border-[#1C2433] bg-[#0B1020]/55 py-5 sm:py-6 relative overflow-hidden">
                <div className="absolute inset-y-0 left-0 w-8 sm:w-20 md:w-28 bg-gradient-to-r from-[#05070D] to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-8 sm:w-20 md:w-28 bg-gradient-to-l from-[#05070D] to-transparent z-10 pointer-events-none" />

                <div
                    className="overflow-hidden flex"
                    onMouseEnter={() => setPausedTrack('top')}
                    onMouseLeave={() => setPausedTrack(null)}
                    onFocusCapture={() => setPausedTrack('top')}
                    onBlurCapture={() => setPausedTrack(null)}
                >
                    <div
                        className="animate-infinite-scroll flex w-max gap-3 sm:gap-4 items-center px-2"
                        style={{
                            animationDuration: '34s',
                            animationPlayState:
                                prefersReducedMotion || pausedTrack === 'top' || selectedTech
                                    ? 'paused'
                                    : 'running',
                        }}
                    >
                        {topTrackItems.map((item, index) =>
                            renderMarqueeButton(item, `top-orig-${item.id}-${index}`, false)
                        )}
                        {topTrackItems.map((item, index) =>
                            renderMarqueeButton(item, `top-dup-${item.id}-${index}`, true)
                        )}
                    </div>
                </div>

                <div
                    className="overflow-hidden flex"
                    onMouseEnter={() => setPausedTrack('bottom')}
                    onMouseLeave={() => setPausedTrack(null)}
                    onFocusCapture={() => setPausedTrack('bottom')}
                    onBlurCapture={() => setPausedTrack(null)}
                >
                    <div
                        className="animate-infinite-scroll flex w-max gap-3 sm:gap-4 items-center px-2"
                        style={{
                            animationDirection: 'reverse',
                            animationDuration: '40s',
                            animationPlayState:
                                prefersReducedMotion || pausedTrack === 'bottom' || selectedTech
                                    ? 'paused'
                                    : 'running',
                        }}
                    >
                        {bottomTrackItems.map((item, index) =>
                            renderMarqueeButton(item, `bottom-orig-${item.id}-${index}`, false)
                        )}
                        {bottomTrackItems.map((item, index) =>
                            renderMarqueeButton(item, `bottom-dup-${item.id}-${index}`, true)
                        )}
                    </div>
                </div>
            </div>

            <div className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-8 md:mt-12">
                {groupedCategories.map((group, index) => {
                    const CategoryIcon = group.icon;

                    return (
                        <motion.div
                            key={group.name}
                            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.45, delay: index * 0.06 }}
                            className="glass-card glass-card-hover rounded-2xl p-4 sm:p-5 md:p-6 transition-all duration-300"
                        >
                            <div
                                className="flex items-center justify-between gap-3 font-mono text-[10px] sm:text-xs mb-4 pb-3 border-b border-[#1C2433]"
                                style={{ color: group.headerColor }}
                            >
                                <div className="flex items-center gap-2 min-w-0">
                                    <CategoryIcon className="w-4 h-4 shrink-0" />
                                    <span className="font-bold truncate">$ ls {group.command}</span>
                                </div>

                                <span className="text-[#8FA0B8] shrink-0">
                                    {String(group.items.length).padStart(2, '0')}
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {group.items.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={(e) => handleOpenTech(item, e.currentTarget)}
                                            className="
                                                clickable
                                                px-3 py-2
                                                rounded-xl
                                                bg-[#05070D]/75
                                                border border-[#1C2433]
                                                hover:border-[#67E8F9]/45
                                                text-[#E6EDF7]
                                                font-mono text-[11px] sm:text-xs
                                                flex items-center gap-2.5
                                                transition-all duration-200
                                                focus-visible:outline-none
                                                focus-visible:ring-2
                                                focus-visible:ring-[#67E8F9]
                                            "
                                        >
                                            <span
                                                style={{ color: item.accentHex }}
                                                className="flex items-center justify-center shrink-0"
                                            >
                                                <Icon className="w-4 h-4" />
                                            </span>
                                            <span>{item.name}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            <AnimatePresence>
                {selectedTech && (
                    <motion.div
                        key="tech-inspector-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-[#02040A]/80 backdrop-blur-md"
                        onClick={handleCloseTech}
                    >
                        <motion.div
                            ref={modalRef}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="tech-inspector-title"
                            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 8 }}
                            transition={{ duration: 0.2 }}
                            onClick={(event) => event.stopPropagation()}
                            className="glass-card w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-2xl p-4 sm:p-6 shadow-2xl relative"
                        >

                            <div className="flex items-center justify-between border-b border-[#1C2433] pb-4 mb-5 gap-3">
                                <div className="flex items-center gap-3 min-w-0">
                                    {(() => {
                                        const Icon = selectedTech.icon;
                                        return (
                                            <div
                                                className="w-12 h-12 rounded-xl border flex items-center justify-center shrink-0"
                                                style={{
                                                    backgroundColor: `${selectedTech.accentHex}18`,
                                                    borderColor: `${selectedTech.accentHex}45`,
                                                    color: selectedTech.accentHex,
                                                }}
                                            >
                                                <Icon className="w-7 h-7" />
                                            </div>
                                        );
                                    })()}

                                    <div className="min-w-0">
                                        <h3
                                            id="tech-inspector-title"
                                            className="font-heading font-bold text-lg sm:text-xl text-[#E6EDF7] truncate"
                                        >
                                            {selectedTech.name}
                                        </h3>

                                        <p
                                            className="font-mono text-[10px] uppercase tracking-wider truncate"
                                            style={{ color: selectedTech.accentHex }}
                                        >
                                            {selectedTech.category}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    ref={closeButtonRef as RefObject<HTMLButtonElement>}
                                    type="button"
                                    onClick={handleCloseTech}
                                    aria-label="Close technology details"
                                    className="
                                        p-2 rounded-lg
                                        bg-[#05070D]/80
                                        border border-[#1C2433]
                                        text-[#8FA0B8]
                                        hover:text-[#E6EDF7]
                                        hover:border-[#67E8F9]/40
                                        transition shrink-0
                                        focus-visible:outline-none
                                        focus-visible:ring-2
                                        focus-visible:ring-[#67E8F9]
                                    "
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="space-y-4 text-sm leading-relaxed">
                                <div className="space-y-1.5">
                                    <h4
                                        className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider"
                                        style={{ color: selectedTech.accentHex }}
                                    >
                                        <BookOpen className="w-4 h-4 shrink-0" />
                                        What I&apos;ve learned
                                    </h4>
                                    <p className="text-[#E6EDF7]/90">{selectedTech.learned}</p>
                                </div>

                                <div className="space-y-1.5">
                                    <h4
                                        className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider"
                                        style={{ color: selectedTech.accentHex }}
                                    >
                                        <FolderGit2 className="w-4 h-4 shrink-0" />
                                        Where I&apos;ve used it
                                    </h4>
                                    <p className="text-[#E6EDF7] bg-[#05070D]/70 border border-[#1C2433] rounded-xl px-3.5 py-2.5">
                                        {selectedTech.whereUsed}
                                    </p>
                                </div>

                                <div className="space-y-1.5">
                                    <h4
                                        className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider"
                                        style={{ color: selectedTech.accentHex }}
                                    >
                                        <Code2 className="w-4 h-4 shrink-0" />
                                        How I&apos;ve applied it
                                    </h4>
                                    <p className="text-[#8FA0B8]">{selectedTech.howApplied}</p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-[#1C2433] font-mono text-[10px] sm:text-xs text-[#8FA0B8]">
                                <span className="flex items-center gap-2 truncate">
                                    <Terminal className="w-3.5 h-3.5 text-[#67E8F9] shrink-0" />
                                    <span className="truncate">ARPIT.OS / TECH_INSPECTOR</span>
                                </span>

                                <span className="text-[#34D399] flex items-center gap-1.5 shrink-0">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                                    INDEXED
                                </span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
