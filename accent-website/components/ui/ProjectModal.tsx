"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface PortfolioImageObj {
    thumb: string;
    large: string;
}

type PortfolioImage = string | PortfolioImageObj;

interface ProjectGroup {
    title: string;
    images: PortfolioImage[];
}

export interface PortfolioItem {
    id: number;
    title: string;
    category: string;
    type: 'project' | 'collection' | 'logos';
    coverImage: PortfolioImage;
    images: PortfolioImage[];
    groups?: ProjectGroup[];
}

interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    project: PortfolioItem | null;
}

const getImgSrc = (img: PortfolioImage): string => {
    if (typeof img === 'string') return img;
    return img.large || img.thumb;
};

const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, project }) => {
    const [mounted, setMounted] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    // Flatten all images
    const allImages = useMemo(() => {
        if (!project) return [];
        let flat: string[] = [];
        if (project.images) flat = [...project.images.map(getImgSrc)];
        if (project.groups) {
            project.groups.forEach(group => {
                flat = [...flat, ...group.images.map(getImgSrc)];
            });
        }
        return Array.from(new Set(flat));
    }, [project]);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Performance Optimization: Preload next/prev images
    useEffect(() => {
        if (!isOpen || allImages.length <= 1) return;

        const preload = (idx: number) => {
            if (idx >= 0 && idx < allImages.length) {
                const img = new Image();
                img.src = allImages[idx];
            }
        };

        preload(currentIndex + 1);
        preload(currentIndex - 1);
    }, [currentIndex, allImages, isOpen]);

    useEffect(() => {
        if (isOpen) {
            setCurrentIndex(0);
            setDirection(0);
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    const handleNext = useCallback(() => {
        if (currentIndex < allImages.length - 1) {
            setDirection(1);
            setCurrentIndex(prev => prev + 1);
        }
    }, [currentIndex, allImages.length]);

    const handlePrev = useCallback(() => {
        if (currentIndex > 0) {
            setDirection(-1);
            setCurrentIndex(prev => prev - 1);
        }
    }, [currentIndex]);

    useEffect(() => {
        const handleKeys = (e: KeyboardEvent) => {
            if (!isOpen) return;
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") handleNext();
            if (e.key === "ArrowLeft") handlePrev();
        };
        window.addEventListener("keydown", handleKeys);
        return () => window.removeEventListener("keydown", handleKeys);
    }, [isOpen, onClose, handleNext, handlePrev]);

    if (!mounted || !project) return null;

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? "20%" : "-20%",
            opacity: 0,
            scale: 0.98
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1,
            transition: {
                x: { type: "spring" as const, stiffness: 400, damping: 40, restDelta: 0.001 },
                opacity: { duration: 0.2 },
                scale: { duration: 0.2 }
            }
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? "20%" : "-20%",
            opacity: 0,
            scale: 0.98,
            transition: {
                x: { type: "spring" as const, stiffness: 400, damping: 40, restDelta: 0.001 },
                opacity: { duration: 0.2 },
                scale: { duration: 0.2 }
            }
        })
    };

    const swipeConfidenceThreshold = 5000;
    const swipePower = (offset: number, velocity: number) => {
        return Math.abs(offset) * velocity;
    };

    return createPortal(
        <AnimatePresence initial={false}>
            {isOpen && (
                <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden touch-none select-none">
                    {/* Dark Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onMouseDown={onClose}
                        className="absolute inset-0 bg-black/95 backdrop-blur-xl"
                    />

                    {/* Close Button - More compact on mobile */}
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        onClick={(e) => { e.stopPropagation(); onClose(); }}
                        className="fixed top-4 right-4 md:top-8 md:right-8 z-[10001] p-2.5 md:p-4 rounded-full bg-white/10 hover:bg-orange transition-all duration-300 text-white backdrop-blur-xl border border-white/20 group pointer-events-auto shadow-2xl"
                        aria-label="Close modal"
                    >
                        <X className="w-5 h-5 md:w-6 md:h-6 group-hover:rotate-90 transition-transform duration-300" />
                    </motion.button>

                    {/* Header: Title & Info - Safe padding for close button */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-0 left-0 right-0 z-20 p-6 md:p-10 flex items-center pointer-events-none"
                    >
                        <div className="flex flex-col pr-16 md:pr-24">
                            <span className="text-orange text-xs md:text-sm font-bold tracking-widest uppercase mb-1">
                                {project.category}
                            </span>
                            <h2 className="text-lg md:text-3xl font-bold leading-tight max-w-2xl text-white">
                                {project.title}
                            </h2>
                        </div>
                    </motion.div>

                    {/* Main Gallery Area */}
                    <div className="relative w-full h-full flex items-center justify-center p-4 md:p-12 lg:p-20 pointer-events-none">
                        <div className="relative w-full h-full flex items-center justify-center pointer-events-auto max-w-[1440px] will-change-transform">
                            <AnimatePresence initial={false} custom={direction}>
                                <motion.div
                                    key={currentIndex}
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    drag="x"
                                    dragConstraints={{ left: 0, right: 0 }}
                                    dragElastic={0.8}
                                    onDragEnd={(e, { offset, velocity }) => {
                                        const swipe = swipePower(offset.x, velocity.x);
                                        if (swipe < -swipeConfidenceThreshold) handleNext();
                                        else if (swipe > swipeConfidenceThreshold) handlePrev();
                                    }}
                                    className="absolute inset-0 flex items-center justify-center overflow-hidden will-change-transform"
                                >
                                    <img
                                        src={allImages[currentIndex]}
                                        alt={`${project.title} - ${currentIndex + 1}`}
                                        className="max-w-full max-h-full object-contain drop-shadow-2xl select-none backface-hidden"
                                        draggable={false}
                                        loading="eager"
                                    />
                                </motion.div>
                            </AnimatePresence>

                            {/* Navigation Arrows */}
                            {allImages.length > 1 && (
                                <div className="contents">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                                        disabled={currentIndex === 0}
                                        className={`absolute left-3 md:left-0 z-30 p-2 md:p-4 rounded-full bg-white/10 border border-white/20 text-white transition-all duration-300 ${currentIndex === 0 ? "opacity-0 pointer-events-none" : "opacity-100 hover:bg-orange active:scale-95"
                                            }`}
                                    >
                                        <ChevronLeft className="w-5 h-5 md:w-8 md:h-8" />
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleNext(); }}
                                        disabled={currentIndex === allImages.length - 1}
                                        className={`absolute right-3 md:right-0 z-30 p-2 md:p-4 rounded-full bg-white/10 border border-white/20 text-white transition-all duration-300 ${currentIndex === allImages.length - 1 ? "opacity-0 pointer-events-none" : "opacity-100 hover:bg-orange active:scale-95"
                                            }`}
                                    >
                                        <ChevronRight className="w-5 h-5 md:w-8 md:h-8" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Stats Counter - Perfectly centered fixed pill */}
                    {allImages.length > 1 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[10001] px-6 py-2.5 rounded-full bg-white/10 backdrop-blur-2xl border border-white/20 text-white text-sm font-bold flex items-center justify-center gap-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)] whitespace-nowrap"
                        >
                            <span className="tabular-nums">{currentIndex + 1}</span>
                            <span className="opacity-20 font-extralight text-lg">/</span>
                            <span className="opacity-50 tabular-nums">{allImages.length}</span>
                        </motion.div>
                    )}
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
};

export default ProjectModal;
