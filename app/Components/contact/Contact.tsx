'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Mail,
    MapPin,
    ArrowUpRight,
    Download,
    FileText,
    Check,
    Copy,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { contactInfo } from '../../constants/portfolioData';

export default function Contact() {
    const [copied, setCopied] = useState(false);

    const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        contactInfo.personalEmail
    )}`;

    const handleCopyEmail = async () => {
        const email = contactInfo.personalEmail;

        const markCopied = () => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        };

        try {
            if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(email);
                markCopied();
                return;
            }
        } catch {
            // Fallback below
        }

        try {
            const textarea = document.createElement('textarea');
            textarea.value = email;
            textarea.setAttribute('readonly', '');
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(textarea);
            if (ok) {
                markCopied();
            }
        } catch {
            setCopied(false);
        }
    };

    return (
        <section
            id="contact"
            className="
                scroll-mt-24
                py-16 md:py-20 lg:py-24
                px-5 sm:px-6 md:px-16
                relative
                overflow-hidden
                border-t border-[#1C2433]
            "
        >

            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute -top-24 right-1/4
                    w-80 h-80 rounded-full
                    bg-[#67E8F9]/10 blur-[120px]
                "
            />
            <div
                aria-hidden="true"
                className="
                    pointer-events-none
                    absolute -bottom-24 left-1/5
                    w-72 h-72 rounded-full
                    bg-[#34D399]/8 blur-[120px]
                "
            />

            <div
                className="
                    relative z-10
                    w-full
                    max-w-7xl
                    mx-auto
                    grid
                    grid-cols-1
                    lg:grid-cols-12
                    gap-10
                    lg:gap-12
                    items-center
                "
            >

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45 }}
                    className="lg:col-span-5 space-y-5 md:space-y-6"
                >
                    <div className="flex flex-col items-start">
                        <span className="font-mono text-[10px] sm:text-xs text-[#67E8F9] font-bold tracking-widest uppercase mb-2">
                            $ socket --open
                        </span>

                        <h2
                            className="
                                text-2xl
                                sm:text-3xl
                                md:text-4xl
                                font-black
                                font-heading
                                tracking-tight
                                text-[#E6EDF7]
                                uppercase
                                leading-tight
                            "
                        >
                            Open to Software Engineering Internships &amp; Backend Roles.
                        </h2>

                        <div className="w-14 md:w-16 h-0.5 bg-[#67E8F9]/50 mt-3 md:mt-4" />
                    </div>

                    <p className="text-[#8FA0B8] text-xs sm:text-sm leading-relaxed font-sans max-w-xl">
                        Reach out directly for SDE internships, backend engineering discussions,
                        or project collaborations.
                    </p>

                    <div className="space-y-3 font-mono text-[11px] sm:text-xs pt-1">
                        <div className="flex items-center gap-3 text-[#E6EDF7]">
                            <MapPin className="w-4 h-4 text-[#67E8F9] shrink-0" />
                            <span>{contactInfo.location}</span>
                        </div>

                        <div className="flex items-center gap-2.5 text-[#34D399]">
                            <span className="relative flex h-2.5 w-2.5 shrink-0">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-75" />
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#34D399]" />
                            </span>
                            <span>Available for Software Engineering Opportunities in 2027</span>
                        </div>
                    </div>
                </motion.div>

                <div
                    className="
                        lg:col-span-7
                        grid
                        grid-cols-1
                        sm:grid-cols-2
                        gap-3.5
                        md:gap-4
                    "
                >

                    <motion.div
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="
                            glass-card
                            glass-card-hover
                            p-4 sm:p-5 md:p-6
                            rounded-2xl
                            transition-all duration-300
                            flex flex-col
                            justify-between
                            min-h-[11rem]
                        "
                    >
                        <div className="flex justify-between items-start gap-2">
                            <div className="w-10 h-10 rounded-xl bg-[#67E8F9]/12 border border-[#67E8F9]/25 flex items-center justify-center">
                                <Mail className="w-5 h-5 text-[#67E8F9]" />
                            </div>

                            <button
                                type="button"
                                onClick={handleCopyEmail}
                                aria-label="Copy email address"
                                className="
                                    clickable
                                    px-2.5 py-1.5
                                    rounded-lg
                                    bg-[#05070D]/80
                                    border border-[#1C2433]
                                    hover:border-[#67E8F9]/45
                                    font-mono text-[10px]
                                    text-[#8FA0B8]
                                    hover:text-[#67E8F9]
                                    flex items-center gap-1.5
                                    transition
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-[#67E8F9]
                                "
                            >
                                {copied ? (
                                    <Check className="w-3.5 h-3.5 text-[#34D399]" />
                                ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                )}
                                <span
                                    aria-live="polite"
                                    className={copied ? 'text-[#34D399]' : undefined}
                                >
                                    {copied ? 'Copied' : 'Copy'}
                                </span>
                            </button>
                        </div>

                        <div className="min-w-0 mt-4">
                            <p className="font-mono text-[9px] sm:text-[10px] text-[#67E8F9] font-bold uppercase tracking-wider">
                                Email
                            </p>

                            <a
                                href={gmailComposeHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    clickable
                                    group
                                    font-bold
                                    text-[#E6EDF7]
                                    font-heading
                                    mt-1
                                    text-xs
                                    sm:text-sm
                                    hover:text-[#67E8F9]
                                    transition
                                    inline-flex
                                    items-center
                                    gap-1.5
                                    max-w-full
                                "
                            >
                                <span className="truncate">{contactInfo.personalEmail}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#67E8F9] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>

                            <p className="text-[10px] sm:text-[11px] text-[#8FA0B8] font-sans mt-1.5">
                                Opens Gmail compose directly for roles and interviews.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="
                            glass-card
                            glass-card-hover
                            p-4 sm:p-5 md:p-6
                            rounded-2xl
                            transition-all duration-300
                            flex flex-col
                            justify-between
                            min-h-[11rem]
                        "
                    >
                        <div className="flex justify-between items-start gap-2">
                            <div className="w-10 h-10 rounded-xl bg-[#34D399]/12 border border-[#34D399]/25 flex items-center justify-center">
                                <FileText className="w-5 h-5 text-[#34D399]" />
                            </div>

                            <span className="font-mono text-[10px] text-[#34D399] bg-[#34D399]/10 border border-[#34D399]/25 px-2 py-0.5 rounded">
                                2027 EDITION
                            </span>
                        </div>

                        <div className="mt-4">
                            <p className="font-mono text-[9px] sm:text-[10px] text-[#34D399] font-bold uppercase tracking-wider">
                                Resume / CV
                            </p>

                            <p className="font-bold text-[#E6EDF7] font-heading mt-1 text-xs sm:text-sm">
                                SDE &amp; Backend Resume
                            </p>

                            <div className="flex items-center gap-2 mt-3 font-mono text-[10px] sm:text-xs">
                                <a
                                    href={contactInfo.resume}
                                    download="Arpit_Srivastava_SDE_Resume.pdf"
                                    className="
                                        clickable
                                        flex-1
                                        py-2 px-3
                                        rounded-xl
                                        bg-[#67E8F9]
                                        text-[#05070D]
                                        font-bold
                                        inline-flex items-center justify-center gap-1.5
                                        hover:brightness-105
                                        active:scale-[0.98]
                                        transition
                                    "
                                >
                                    <Download className="w-3.5 h-3.5" />
                                    <span>Download</span>
                                </a>

                                <a
                                    href={contactInfo.resume}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                        clickable
                                        py-2 px-3
                                        rounded-xl
                                        bg-[#05070D]/80
                                        border border-[#1C2433]
                                        hover:border-[#67E8F9]/45
                                        text-[#E6EDF7]
                                        hover:text-[#67E8F9]
                                        inline-flex items-center justify-center gap-1
                                        transition
                                    "
                                >
                                    <span>View</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    <motion.a
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                        href={contactInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            clickable
                            glass-card
                            glass-card-hover
                            p-4 sm:p-5 md:p-6
                            rounded-2xl
                            group
                            transition-all duration-300
                            flex flex-col
                            justify-between
                            h-32 sm:h-36
                        "
                    >
                        <div className="flex justify-between items-start">
                            <FaGithub className="w-5 h-5 md:w-6 md:h-6 text-[#E6EDF7]" />
                            <ArrowUpRight className="w-4 h-4 text-[#8FA0B8] group-hover:text-[#67E8F9] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                        </div>

                        <div>
                            <p className="font-mono text-[9px] sm:text-[10px] text-[#8FA0B8] uppercase">
                                Repositories
                            </p>
                            <p className="font-bold text-[#E6EDF7] font-heading text-xs sm:text-sm mt-1 group-hover:text-[#67E8F9] transition">
                                github.com/ArpitVentures
                            </p>
                        </div>
                    </motion.a>

                    <motion.a
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                        href={contactInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            clickable
                            glass-card
                            glass-card-hover
                            p-4 sm:p-5 md:p-6
                            rounded-2xl
                            group
                            transition-all duration-300
                            flex flex-col
                            justify-between
                            h-32 sm:h-36
                        "
                    >
                        <div className="flex justify-between items-start">
                            <FaLinkedin className="w-5 h-5 md:w-6 md:h-6 text-[#38BDF8]" />
                            <ArrowUpRight className="w-4 h-4 text-[#8FA0B8] group-hover:text-[#67E8F9] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                        </div>

                        <div>
                            <p className="font-mono text-[9px] sm:text-[10px] text-[#8FA0B8] uppercase">
                                Professional Network
                            </p>
                            <p className="font-bold text-[#E6EDF7] font-heading text-xs sm:text-sm mt-1 group-hover:text-[#67E8F9] transition">
                                LinkedIn Profile
                            </p>
                        </div>
                    </motion.a>
                </div>
            </div>
        </section>
    );
}