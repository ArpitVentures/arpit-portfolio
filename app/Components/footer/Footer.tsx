'use client';

import {
    Terminal,
    Code2,
    ArrowUpRight,
    FileText,
    Mail,
    Activity,
} from 'lucide-react';

import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { contactInfo } from '../../constants/portfolioData';

export default function Footer() {
    const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        contactInfo.personalEmail
    )}`;

    return (
        <footer
            className="
                relative
                overflow-hidden
                py-12 sm:py-14
                px-5 sm:px-6 md:px-16
                bg-[#05070D]
                border-t border-[#1C2433]
                font-mono
                text-xs
                text-[#8FA0B8]
            "
        >

            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute
                    -top-24
                    left-1/2
                    -translate-x-1/2
                    w-[560px]
                    h-40
                    rounded-full
                    bg-[#67E8F9]/[0.07]
                    blur-[110px]
                "
            />

            <div className="relative z-10 w-full max-w-7xl mx-auto space-y-6">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">

                    <div
                        className="
                            lg:col-span-4
                            glass-card
                            border border-[#1C2433]
                            hover:border-[#67E8F9]/30
                            rounded-2xl
                            p-5
                            flex flex-col
                            justify-between
                            space-y-5
                            text-left
                            transition-colors duration-300
                        "
                    >
                        <div className="space-y-3">

                            <div className="inline-flex items-center gap-2 text-[#E6EDF7] font-bold tracking-wide">
                                <Terminal className="w-4 h-4 text-[#67E8F9]" />

                                <span>
                                    &gt;_ ARPIT.OS • v2.0.0
                                </span>
                            </div>

                            <p className="text-[11px] text-[#8FA0B8] font-sans leading-relaxed">
                                Backend-focused CS undergraduate building
                                Java systems, AI tooling, and practical
                                full-stack applications.
                            </p>

                        </div>

                        <div
                            className="
                                flex
                                items-center
                                justify-between
                                gap-3
                                pt-3
                                border-t border-[#1C2433]/80
                                text-[10px]
                            "
                        >
                            <span className="inline-flex items-center gap-2 text-[#34D399]">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                                2027 OPEN
                            </span>

                            <span className="text-[#8FA0B8]">
                                {contactInfo.location}
                            </span>
                        </div>
                    </div>

                    <div
                        className="
                            lg:col-span-4
                            glass-card
                            border border-[#67E8F9]/20
                            hover:border-[#67E8F9]/40
                            rounded-2xl
                            overflow-hidden
                            text-left
                            flex flex-col
                            shadow-[0_0_30px_rgba(103,232,249,0.04)]
                            transition-colors duration-300
                        "
                    >

                        <div
                            className="
                                bg-[#0B1020]
                                px-4
                                py-2.5
                                border-b border-[#1C2433]
                                flex
                                items-center
                                justify-between
                                gap-2
                                text-[11px]
                            "
                        >
                            <div className="flex items-center gap-2">
                                <Code2 className="w-3.5 h-3.5 text-[#67E8F9]" />

                                <span className="font-semibold text-[#E6EDF7]">
                                    mindset.py
                                </span>
                            </div>

                            <span className="text-[#67E8F9]">
                                Python
                            </span>
                        </div>

                        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-center gap-4">

                            <div className="flex items-center justify-between">
                                <span className="text-[9px] sm:text-[10px] text-[#8FA0B8] tracking-widest font-bold">
                                    ITERATION LOOP
                                </span>

                                <Activity className="w-4 h-4 text-[#34D399]" />
                            </div>

                            <div className="text-[#E6EDF7] text-[11px] sm:text-xs leading-[1.9] overflow-x-auto">
                                <p className="text-[#8FA0B8]">
                                    while not converged:
                                </p>

                                <p className="pl-5 whitespace-nowrap">
                                    idea = <span className="text-[#67E8F9] font-semibold">observe</span>()
                                </p>

                                <p className="pl-5 whitespace-nowrap">
                                    loss = <span className="text-[#67E8F9] font-semibold">build_and_test</span>(idea)
                                </p>

                                <p className="pl-5 whitespace-nowrap">
                                    mindset.<span className="text-[#34D399] font-semibold">step</span>(loss)
                                </p>
                            </div>

                            <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#1C2433]/80">
                                <span className="text-[9px] text-[#64748B]">
                                    OBSERVE → BUILD → TEST
                                </span>

                                <span className="text-[9px] text-[#34D399] font-bold">
                                    ITERATING
                                </span>
                            </div>

                        </div>
                    </div>

                    <div
                        className="
                            lg:col-span-4
                            glass-card
                            border border-[#1C2433]
                            hover:border-[#67E8F9]/30
                            rounded-2xl
                            p-5
                            flex flex-col
                            justify-between
                            space-y-5
                            text-left
                            transition-colors duration-300
                        "
                    >

                        <div className="space-y-4">

                            <div className="flex items-center gap-2 text-[#E6EDF7] font-bold">
                                <Terminal className="w-4 h-4 text-[#67E8F9]" />

                                <span className="text-[11px] tracking-wide">
                                    EXPLORE THE SYSTEM
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-x-3 gap-y-3 text-[11px]">

                                <a
                                    href="#about"
                                    className="clickable hover:text-[#67E8F9] transition"
                                >
                                    ./whoami
                                </a>

                                <a
                                    href="#tech"
                                    className="clickable hover:text-[#67E8F9] transition"
                                >
                                    ./tech-stack
                                </a>

                                <a
                                    href="#projects"
                                    className="clickable hover:text-[#67E8F9] transition"
                                >
                                    ./projects
                                </a>

                                <a
                                    href="#contact"
                                    className="clickable hover:text-[#67E8F9] transition"
                                >
                                    ./connect
                                </a>

                            </div>

                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#1C2433]/80">

                            <a
                                href={contactInfo.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="
                                    clickable
                                    px-3 py-1.5
                                    rounded-lg
                                    bg-[#0B1020]
                                    border border-[#1C2433]
                                    hover:border-[#67E8F9]/50
                                    text-[#E6EDF7]
                                    hover:text-[#67E8F9]
                                    inline-flex
                                    items-center
                                    gap-1.5
                                    text-[11px]
                                    transition
                                "
                            >
                                <FaGithub className="w-3.5 h-3.5" />
                                <span>GitHub</span>
                            </a>

                            <a
                                href={contactInfo.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="
                                    clickable
                                    px-3 py-1.5
                                    rounded-lg
                                    bg-[#0B1020]
                                    border border-[#1C2433]
                                    hover:border-[#67E8F9]/50
                                    text-[#E6EDF7]
                                    hover:text-[#67E8F9]
                                    inline-flex
                                    items-center
                                    gap-1.5
                                    text-[11px]
                                    transition
                                "
                            >
                                <FaLinkedin className="w-3.5 h-3.5" />
                                <span>LinkedIn</span>
                            </a>

                            <a
                                href={gmailHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Email"
                                className="
                                    clickable
                                    px-3 py-1.5
                                    rounded-lg
                                    bg-[#0B1020]
                                    border border-[#1C2433]
                                    hover:border-[#67E8F9]/50
                                    text-[#E6EDF7]
                                    hover:text-[#67E8F9]
                                    inline-flex
                                    items-center
                                    gap-1
                                    text-[11px]
                                    transition
                                "
                            >
                                <Mail className="w-3.5 h-3.5" />
                                <span>Mail</span>
                            </a>

                            <a
                                href={contactInfo.resume}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    clickable
                                    px-3 py-1.5
                                    rounded-lg
                                    bg-[#67E8F9]/[0.08]
                                    border border-[#67E8F9]/30
                                    text-[#67E8F9]
                                    hover:bg-[#67E8F9]/15
                                    inline-flex
                                    items-center
                                    gap-1
                                    text-[11px]
                                    transition
                                "
                            >
                                <FileText className="w-3.5 h-3.5" />
                                <span>CV</span>
                                <ArrowUpRight className="w-3 h-3" />
                            </a>

                        </div>
                    </div>

                </div>

                <div
                    className="
                        flex
                        flex-col sm:flex-row
                        items-center
                        justify-between
                        gap-3
                        px-4
                        py-3
                        rounded-xl
                        bg-[#0B1020]/60
                        border border-[#1C2433]/80
                        text-[9px] sm:text-[10px]
                        tracking-wide
                    "
                >
                    <div className="flex items-center gap-2">
                        <span className="text-[#67E8F9]">
                            &gt;_
                        </span>

                        <span className="text-[#8FA0B8]">
                            SYSTEM STATUS:
                        </span>

                        <span className="text-[#E6EDF7] font-bold">
                            ALWAYS LEARNING
                        </span>
                    </div>

                    <span className="text-[#64748B]">
                        OBSERVE → BUILD → TEST → IMPROVE
                    </span>

                    <span className="text-[#34D399] font-bold">
                        ● OPERATIONAL
                    </span>
                </div>

                <div
                    className="
                        pt-4
                        border-t border-[#1C2433]/70
                        flex
                        flex-col sm:flex-row
                        items-center
                        justify-between
                        gap-2
                        text-[11px]
                    "
                >
                    <p className="text-[#E6EDF7] font-medium font-sans">
                        © 2026 Arpit Srivastava
                    </p>

                    <p className="text-[#8FA0B8] text-center">
                        Engineered with Next.js, Framer Motion &amp; Curiosity.
                    </p>
                </div>

            </div>
        </footer>
    );
}
