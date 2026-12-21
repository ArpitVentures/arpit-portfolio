'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Terminal,
    ArrowDownRight,
    FileText,
    Cpu,
    ShieldCheck,
    Code2,
    MapPin,
    GraduationCap,
    BookOpen,
    Layers3,
} from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import { systemProfile, contactInfo } from '../../constants/portfolioData';

const roles = [
    'Backend Engineering',
    'Java Development',
    'AI-Powered Applications',
    'Software Engineering',
];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 3200);

        return () => clearInterval(interval);
    }, []);

    return (
        <section
            className="
                min-h-[100svh]
                flex flex-col justify-center
                px-5 sm:px-6 md:px-12 lg:px-16
                pt-24 sm:pt-28
                pb-12
                relative
                overflow-hidden
            "
        >

            <div
                className="
                    absolute
                    top-1/4
                    left-0
                    w-72
                    h-72
                    rounded-full
                    bg-[#67E8F9]/[0.04]
                    blur-[120px]
                    pointer-events-none
                "
            />

            <div
                className="
                    absolute
                    bottom-0
                    right-0
                    w-80
                    h-80
                    rounded-full
                    bg-[#A78BFA]/[0.05]
                    blur-[130px]
                    pointer-events-none
                "
            />

            <div
                className="
                    w-full
                    max-w-7xl
                    mx-auto
                    grid
                    grid-cols-1
                    lg:grid-cols-12
                    gap-12
                    lg:gap-8
                    items-center
                    relative
                    z-10
                "
            >

                <div className="lg:col-span-7 space-y-5 md:space-y-6">

                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="
                            inline-flex
                            items-center
                            gap-2
                            px-3
                            sm:px-3.5
                            py-1.5
                            rounded-full
                            bg-[#0B1020]/90
                            border border-[#1C2433]
                            font-mono
                            text-[10px]
                            sm:text-xs
                            text-[#67E8F9]
                            max-w-full
                        "
                    >
                        <Terminal className="w-3.5 h-3.5 shrink-0" />

                        <span className="truncate">
                            Learning today. Building for tomorrow.
                        </span>
                    </motion.div>

                    <div className="overflow-hidden">
                        <motion.h1
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.7,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            className="
                                flex
                                flex-col
                                items-start
                                font-heading
                                font-black
                                uppercase
                                tracking-[-0.065em]
                                leading-[0.88]
                            "
                        >
                            <span
                                className="
                                    text-5xl
                                    sm:text-7xl
                                    md:text-8xl
                                    text-[#E6EDF7]
                                "
                            >
                                ARPIT
                            </span>

                            <span
                                className="
                                    flex
                                    items-center
                                    whitespace-nowrap
                                    text-[clamp(2.35rem,7.8vw,6rem)]
                                    apple-text-shine
                                    mt-2
                                    sm:mt-3
                                    [text-shadow:0_0_18px_rgba(103,232,249,0.12)]
                                "
                            >
                                SRIVASTAVA

                                <span
                                    aria-hidden="true"
                                    className="
                                        terminal-cursor
                                        inline-block
                                        w-2
                                        sm:w-3
                                        md:w-4
                                        h-9
                                        sm:h-14
                                        md:h-20
                                        bg-[#67E8F9]
                                        ml-2
                                        sm:ml-3
                                        rounded-sm
                                        shadow-[0_0_14px_rgba(103,232,249,0.7)]
                                        shrink-0
                                    "
                                />
                            </span>
                        </motion.h1>
                    </div>

                    <div
                        className="
                            h-8
                            sm:h-9
                            flex
                            items-center
                            gap-2.5
                            font-mono
                            text-sm
                            sm:text-lg
                            md:text-xl
                            overflow-hidden
                        "
                    >
                        <span className="text-[#67E8F9] font-bold shrink-0">
                            &gt;
                        </span>

                        <AnimatePresence mode="wait">
                            <motion.span
                                key={roles[roleIndex]}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="
                                    text-[#E6EDF7]
                                    font-semibold
                                    truncate
                                "
                            >
                                {roles[roleIndex]}
                            </motion.span>
                        </AnimatePresence>
                    </div>

                    <p
                        className="
                            text-[#8FA0B8]
                            text-sm
                            sm:text-base
                            leading-relaxed
                            max-w-xl
                            font-sans
                        "
                    >
                        I’m a Computer Science student focused on backend
                        engineering and Java, with an interest in building
                        reliable software systems and AI-powered applications.
                        I enjoy learning through hands-on projects and solving
                        practical engineering problems.
                    </p>

                    <div
                        className="
                            flex
                            flex-wrap
                            items-center
                            gap-3
                            sm:gap-4
                            pt-1
                            font-mono
                            text-[10px]
                            sm:text-xs
                        "
                    >
                        <a
                            href="#projects"
                            className="
                                clickable
                                px-5
                                sm:px-6
                                py-3
                                sm:py-3.5
                                rounded-xl
                                bg-[#67E8F9]
                                text-[#05070D]
                                font-bold
                                flex
                                items-center
                                gap-2
                                hover:-translate-y-1
                                hover:shadow-[0_8px_28px_rgba(103,232,249,0.28)]
                                transition-all
                                duration-200
                            "
                        >
                            <span>View Projects</span>
                            <ArrowDownRight className="w-4 h-4" />
                        </a>

                        <a
                            href={contactInfo.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                clickable
                                px-5
                                sm:px-6
                                py-3
                                sm:py-3.5
                                rounded-xl
                                glass-card
                                text-[#E6EDF7]
                                hover:border-[#67E8F9]/50
                                hover:-translate-y-1
                                transition-all
                                duration-200
                                flex
                                items-center
                                gap-2.5
                            "
                        >
                            <FileText className="w-4 h-4 text-[#67E8F9]" />
                            <span>Resume</span>
                        </a>
                    </div>

                    <div
                        className="
                            pt-2
                            flex
                            items-start
                            gap-2
                            text-[10px]
                            sm:text-xs
                            font-mono
                            text-[#8FA0B8]
                            max-w-xl
                        "
                    >
                        <Code2 className="w-4 h-4 text-[#67E8F9] shrink-0 mt-0.5" />

                        <span>
                            Building practical software. Learning through every challenge.
                        </span>
                    </div>
                </div>

                <div className="lg:col-span-5 w-full flex justify-center">

                    <Tilt
                        tiltMaxAngleX={7}
                        tiltMaxAngleY={7}
                        perspective={900}
                        glareEnable={true}
                        glareMaxOpacity={0.08}
                        glareColor="#67E8F9"
                        scale={1.015}
                        className="w-full max-w-md"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.8,
                                delay: 0.2,
                            }}
                            className="
                                glass-card
                                glass-card-hover
                                rounded-2xl
                                p-4
                                sm:p-5
                                md:p-6
                                shadow-[0_20px_80px_rgba(0,0,0,0.3)]
                                space-y-5
                                font-mono
                                transition-all
                                duration-300
                            "
                        >

                            <div
                                className="
                                    flex
                                    items-center
                                    justify-between
                                    border-b
                                    border-[#1C2433]
                                    pb-4
                                    gap-3
                                "
                            >
                                <div className="flex items-center gap-3 min-w-0">

                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2.5 h-2.5 rounded-full bg-[#FB7185]" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]" />
                                        <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]" />
                                    </div>

                                    <div className="flex items-center gap-2 min-w-0">
                                        <Terminal className="w-4 h-4 text-[#67E8F9] shrink-0" />

                                        <span className="text-[#E6EDF7] text-[10px] sm:text-xs truncate">
                                            system_status.sh
                                        </span>
                                    </div>
                                </div>

                                <span
                                    className="
                                        text-[9px]
                                        sm:text-[10px]
                                        text-[#34D399]
                                        font-bold
                                        flex
                                        items-center
                                        gap-1.5
                                        shrink-0
                                    "
                                >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                                    ONLINE
                                </span>
                            </div>

                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <Cpu className="w-4 h-4 text-[#67E8F9]" />

                                    <span className="text-[#8FA0B8] text-[10px] sm:text-xs">
                                        SYSTEM IDENTITY
                                    </span>
                                </div>

                                <div className="flex items-end justify-between gap-2">
                                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#E6EDF7]">
                                        ARPIT.OS
                                    </h2>

                                    <span
                                        className="
                                            px-2
                                            py-1
                                            rounded-md
                                            bg-[#67E8F9]/10
                                            border border-[#67E8F9]/20
                                            text-[#67E8F9]
                                            text-[9px]
                                            sm:text-[10px]
                                            font-bold
                                        "
                                    >
                                        v2.0.0
                                    </span>
                                </div>

                                <p className="text-[#64748B] text-[9px] sm:text-[10px]">
                                    SOFTWARE ENGINEERING PROFILE
                                </p>
                            </div>

                            <div
                                className="
                                    relative
                                    overflow-hidden
                                    rounded-xl
                                    border border-[#67E8F9]/20
                                    bg-gradient-to-br
                                    from-[#67E8F9]/[0.09]
                                    to-[#0B1020]
                                    p-3.5
                                    sm:p-4
                                "
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[#8FA0B8] text-[9px] sm:text-[10px]">
                                        CORE FOCUS
                                    </span>

                                    <Layers3 className="w-4 h-4 text-[#67E8F9]" />
                                </div>

                                <h3 className="text-[#67E8F9] text-base sm:text-lg font-bold mt-2">
                                    Backend Engineering
                                </h3>

                                <p className="text-[#8FA0B8] text-[10px] sm:text-xs mt-1">
                                    Primary Language: Java
                                </p>
                            </div>

                            <div className="space-y-3">

                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-2 text-[#8FA0B8]">
                                        <BookOpen className="w-3.5 h-3.5" />

                                        <span className="text-[10px] sm:text-[11px]">
                                            CURRENT LEARNING
                                        </span>
                                    </div>

                                    <span className="text-[#E6EDF7] text-[10px] sm:text-[11px] font-semibold text-right">
                                        DSA &amp; Backend Development
                                    </span>
                                </div>

                                <div className="h-px bg-[#1C2433]/70" />

                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-2 text-[#8FA0B8]">
                                        <GraduationCap className="w-3.5 h-3.5" />

                                        <span className="text-[10px] sm:text-[11px]">
                                            EDUCATION
                                        </span>
                                    </div>

                                    <span className="text-[#E6EDF7] text-[10px] sm:text-[11px] font-semibold text-right">
                                        B.Tech CSE · AI/ML
                                    </span>
                                </div>

                                <div className="h-px bg-[#1C2433]/70" />

                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-2 text-[#8FA0B8]">
                                        <MapPin className="w-3.5 h-3.5" />

                                        <span className="text-[10px] sm:text-[11px]">
                                            LOCATION
                                        </span>
                                    </div>

                                    <span className="text-[#E6EDF7] text-[10px] sm:text-[11px] font-semibold text-right">
                                        NCR, India
                                    </span>
                                </div>
                            </div>

                            <div
                                className="
                                    rounded-xl
                                    bg-[#34D399]/[0.06]
                                    border border-[#34D399]/20
                                    p-3
                                    flex
                                    items-center
                                    gap-3
                                "
                            >
                                <div
                                    className="
                                        w-9
                                        h-9
                                        rounded-lg
                                        bg-[#34D399]/10
                                        flex
                                        items-center
                                        justify-center
                                        shrink-0
                                    "
                                >
                                    <ShieldCheck className="w-5 h-5 text-[#34D399]" />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-[#34D399] text-[9px] sm:text-[10px] font-bold">
                                        CURRENT STATUS
                                    </p>

                                    <p className="text-[#E6EDF7] text-[10px] sm:text-xs font-semibold mt-0.5">
                                        Open to SDE Internships
                                    </p>
                                </div>
                            </div>

                            <div
                                className="
                                    p-3
                                    rounded-xl
                                    bg-[#05070D]/80
                                    border border-[#1C2433]
                                    space-y-2
                                "
                            >
                                <p className="text-[#67E8F9] text-[10px] sm:text-[11px] font-bold">
                                    &gt; {systemProfile.command}
                                </p>

                                <p className="text-[#8FA0B8] text-[10px] sm:text-[11px] leading-relaxed font-sans">
                                    B.TECH Computer Science &amp; Engineering
                                    (AI/ML) @ IILM University, Greater Noida.
                                </p>
                            </div>

                        </motion.div>
                    </Tilt>
                </div>
            </div>
        </section>
    );
}
