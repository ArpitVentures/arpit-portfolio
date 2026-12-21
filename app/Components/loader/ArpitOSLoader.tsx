'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface LoaderProps {
    onCompleteAction: () => void;
}

const STATUSES = [
    'BOOTING ARPIT OS v2.0.0...',
    'LOADING CORE MODULES...',
    'INITIALIZING AI ENGINE...',
    'ESTABLISHING GITHUB LINK...',
    'SYSTEM READY: ACCESS GRANTED',
];

const MODULES = [
    { name: 'jvm.core', threshold: 18 },
    { name: 'api.gateway', threshold: 40 },
    { name: 'risk.engine', threshold: 65 },
    { name: 'ui.shell', threshold: 88 },
];

export default function ArpitOSLoader({ onCompleteAction }: LoaderProps) {
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState(STATUSES[0]);
    const onCompleteRef = useRef(onCompleteAction);

    useEffect(() => {
        onCompleteRef.current = onCompleteAction;
    }, [onCompleteAction]);

    useEffect(() => {
        let current = 0;
        let finishTimer: ReturnType<typeof setTimeout> | undefined;

        const interval = setInterval(() => {
            current = Math.min(100, current + 2);
            setProgress(current);

            if (current >= 20 && current < 45) setStatusText(STATUSES[1]);
            else if (current >= 45 && current < 70) setStatusText(STATUSES[2]);
            else if (current >= 70 && current < 90) setStatusText(STATUSES[3]);
            else if (current >= 90) setStatusText(STATUSES[4]);

            if (current >= 100) {
                clearInterval(interval);
                finishTimer = setTimeout(() => {
                    onCompleteRef.current();
                }, 420);
            }
        }, 20);

        return () => {
            clearInterval(interval);
            if (finishTimer) clearTimeout(finishTimer);
        };
    }, []);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.03, filter: 'blur(10px)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="
                fixed inset-0 z-[120]
                flex flex-col justify-between
                overflow-hidden
                font-mono text-[#E6EDF7]
                p-5 sm:p-8 md:p-10
                bg-[radial-gradient(circle_at_82%_26%,rgba(43,238,52,0.22),transparent_46%),radial-gradient(circle_at_16%_85%,rgba(43,238,52,0.14),transparent_50%),linear-gradient(160deg,#141414_0%,#0B120C_55%,#141414_100%)]
            "
        >

            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute inset-0 opacity-25
                    bg-[linear-gradient(to_right,rgba(43,238,52,0.11)_1px,transparent_1px),linear-gradient(to_bottom,rgba(43,238,52,0.11)_1px,transparent_1px)]
                    bg-[size:40px_40px]
                "
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(10,12,11,0.82)_100%)]"
            />

            <div className="relative z-10 flex items-center justify-between text-[11px] tracking-widest uppercase border-b border-[#2BEE34]/25 pb-3">
                <span className="text-[#2BEE34] font-bold">
                    COMBO_08 // SILVER + MOSS
                </span>
                <span className="text-neutral-400">
                    BUILD v2.0.0
                </span>
            </div>

            <div className="relative z-10 my-auto w-full max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-5 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2BEE34]/12 border border-[#2BEE34]/40 text-[#2BEE34] text-[11px] tracking-[0.2em]">
                        <span className="w-2 h-2 rounded-full bg-[#2BEE34] animate-pulse" />
                        SYSTEM BOOT SEQUENCE
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-white leading-[0.95] drop-shadow-[0_0_26px_rgba(43,238,52,0.28)]">
                        {progress < 100 ? 'INITIALIZING' : 'ACCESS GRANTED'}
                    </h1>

                    <p className="text-xs sm:text-sm text-[#2BEE34] tracking-wider h-6">
                        &gt; {statusText}
                    </p>

                    <div className="space-y-2 pt-1">
                        <div className="w-full bg-[#090C0A] border border-[#2BEE34]/35 rounded-full h-3 p-0.5 overflow-hidden shadow-[0_0_24px_rgba(43,238,52,0.22)]">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-[#2BEE34] via-[#7CFF82] to-white transition-[width] duration-75"
                                style={{ width: `${progress}%` }}
                            />
                        </div>

                        <div className="flex justify-between text-xs font-bold tabular-nums">
                            <span className="text-neutral-400">00%</span>
                            <span className="text-[#2BEE34]">{progress}%</span>
                            <span className="text-neutral-400">100%</span>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-[#0D110E]/85 border border-[#2BEE34]/30 p-4 sm:p-5 space-y-3 backdrop-blur-md">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-neutral-400 border-b border-white/10 pb-2">
                        <span>Runtime Matrix</span>
                        <span className="text-[#2BEE34]">#2BEE34</span>
                    </div>

                    {MODULES.map((mod) => {
                        const ready = progress >= mod.threshold;
                        return (
                            <div
                                key={mod.name}
                                className="flex items-center justify-between text-xs py-1"
                            >
                                <span className="text-neutral-200">{mod.name}</span>
                                <span
                                    className={
                                        ready
                                            ? 'text-[#2BEE34] font-bold'
                                            : 'text-neutral-500'
                                    }
                                >
                                    {ready ? '[OK]' : '[WAIT]'}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-xs text-neutral-400 border-t border-[#2BEE34]/20 pt-3">
                <span>ARPIT.OS // KERNEL READY</span>
                <span className="text-[#2BEE34]">HEX #141414</span>
            </div>
        </motion.div>
    );
}