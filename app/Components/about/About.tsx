'use client';

import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { Terminal, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

const philosophyPoints = [
    'Understand the problem before writing code.',
    'Build software with clarity and purpose.',
    'Keep learning, experimenting, and improving.',
];

const identityDetails = [
    { label: 'Identity', value: 'Arpit Srivastava' },
    { label: 'Education', value: 'B.TECH CSE (AI/ML) · 2024–2028' },
    { label: 'Location', value: 'NCR, India' },
    { label: 'Main Stack', value: 'Java · Python · Node.js' },
];

export default function About() {
    return (
        <section
            id="about"
            className="
                scroll-mt-24
                py-16 md:py-20 lg:py-24
                px-5 sm:px-6 md:px-16
                relative
                overflow-hidden
            "
        >
            <div
                className="
                    w-full max-w-7xl mx-auto
                    grid grid-cols-1 lg:grid-cols-12
                    gap-10 md:gap-12 lg:gap-16
                    items-start
                "
            >
                <div className="lg:col-span-7 space-y-5 md:space-y-6">
                    <div className="flex flex-col items-start">
                        <span className="font-mono text-[10px] sm:text-xs text-[#67E8F9] font-bold tracking-widest uppercase mb-2">
                            $ system --info
                        </span>

                        <h2
                            className="
                                text-3xl
                                sm:text-4xl
                                md:text-5xl
                                font-black
                                font-heading
                                tracking-tight
                                text-[#E6EDF7]
                                uppercase
                                flex items-center gap-2
                            "
                        >
                            $ whoami
                        </h2>

                        <div className="w-14 md:w-16 h-0.5 bg-[#67E8F9]/50 mt-3" />
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="
                            font-mono
                            text-[11px] sm:text-xs
                            text-[#67E8F9]
                            tracking-wide
                            leading-relaxed
                        "
                    >
                        A little about the person behind the code.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="
                            space-y-4
                            text-[#8FA0B8]
                            text-sm
                            sm:text-base
                            md:text-lg
                            leading-relaxed
                            font-sans
                        "
                    >
                        <p>
                            I&apos;m a Computer Science student who enjoys
                            understanding how software works beneath the surface.
                            My interests lie in backend engineering, Java, and
                            building practical applications that solve real
                            problems.
                        </p>

                        <p>
                            I believe in learning by building, understanding
                            the fundamentals, and continuously improving the
                            way I write and design software.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="
                            glass-card
                            p-4 sm:p-5
                            rounded-xl
                            space-y-3
                            font-mono
                            text-xs
                        "
                    >
                        <p className="text-[#67E8F9] font-bold tracking-wider uppercase text-[10px] sm:text-[11px]">
                            Engineering Philosophy
                        </p>

                        <div className="space-y-2 text-[#E6EDF7] font-sans pt-1">
                            {philosophyPoints.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="
                                        flex items-start
                                        gap-2.5
                                        text-xs sm:text-sm
                                        leading-relaxed
                                    "
                                >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#67E8F9] mt-1.5 shrink-0" />

                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                <div
                    className="
                        lg:col-span-5
                        w-full
                        flex justify-center
                        lg:sticky lg:top-28
                    "
                >
                    <Tilt
                        tiltMaxAngleX={10}
                        tiltMaxAngleY={10}
                        perspective={900}
                        glareEnable={true}
                        glareMaxOpacity={0.12}
                        glareColor="#67E8F9"
                        className="w-full max-w-sm"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="
                                glass-card
                                glass-card-hover
                                rounded-2xl
                                p-4 sm:p-5 lg:p-6
                                shadow-2xl
                                relative
                                overflow-hidden
                                group
                                transition-all duration-300
                            "
                        >
                            <div
                                className="
                                    flex items-center justify-between
                                    border-b border-[#1C2433]
                                    pb-3 sm:pb-4
                                    mb-3 sm:mb-4
                                "
                            >
                                <div className="flex items-center gap-1.5 font-mono text-[9px] sm:text-[10px] text-[#8FA0B8]">
                                    <Terminal className="w-3.5 h-3.5 text-[#67E8F9]" />
                                    <span>identity_card.sys</span>
                                </div>

                                <div className="flex items-center gap-1 text-[9px] sm:text-[10px] font-mono text-[#67E8F9]">
                                    <ShieldCheck className="w-3.5 h-3.5" />
                                    <span>VERIFIED</span>
                                </div>
                            </div>

                            <div
                                className="
                                    w-full
                                    aspect-[3/2]
                                    bg-[#0B1020]
                                    border border-[#1C2433]
                                    rounded-xl
                                    overflow-hidden
                                    relative
                                    mb-3 sm:mb-4
                                    group-hover:border-[#67E8F9]/40
                                    transition-all duration-300
                                "
                            >
                                <Image
                                    src="/arpit-java-workspace.png"
                                    alt="Arpit's Java development workspace illustration"
                                    fill
                                    priority={false}
                                    sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 448px, 384px"
                                    className="
                                        object-contain
                                        transition-transform duration-500
                                        group-hover:scale-[1.02]
                                    "
                                />
                            </div>

                            <div className="space-y-2.5 font-mono text-[11px] sm:text-xs">
                                {identityDetails.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="
                                            flex flex-col
                                            sm:flex-row
                                            sm:items-start
                                            justify-between
                                            gap-1.5 sm:gap-2
                                            border-b border-[#1C2433]/70
                                            pb-2.5
                                        "
                                    >
                                        <span className="text-[9px] sm:text-[10px] uppercase text-[#8FA0B8] shrink-0">
                                            {item.label}
                                        </span>

                                        <span
                                            className="
                                                text-[#E6EDF7]
                                                font-medium
                                                text-left sm:text-right
                                                sm:max-w-[78%]
                                                break-words
                                                leading-relaxed
                                            "
                                        >
                                            {item.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </Tilt>
                </div>
            </div>
        </section>
    );
}