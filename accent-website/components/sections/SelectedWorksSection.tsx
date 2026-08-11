"use client";

import React, { useState } from "react";
import ProjectCard from "../ui/ProjectCard";
import ProjectModal, { PortfolioItem } from "../ui/ProjectModal";
import Button from "../ui/Button";
import Link from "next/link";
import { motion, Variants } from "framer-motion";

import SectionTitle from "../ui/SectionTitle";

interface SelectedWorksSectionProps {
  projects?: PortfolioItem[];
}

const SelectedWorksSection: React.FC<SelectedWorksSectionProps> = ({ projects = [] }) => {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  if (!projects || projects.length === 0) {
    return null;
  }

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.21, 0.45, 0.32, 0.9],
      },
    },
  };

  return (
    <section className="w-full mx-auto max-w-[1660px] px-4 md:px-6 lg:px-16 py-16 md:py-24 lg:py-32">
      <ProjectModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="flex flex-col md:flex-row md:items-end justify-between  mb-12 md:mb-16"
      >
        <motion.div variants={itemVariants} className="max-w-2xl">
          <SectionTitle className="mb-4">Seçilmiş işlər</SectionTitle>
          <h2 className="text-h4 md:text-h2 font-bold text-black leading-tight">
            Keyfiyyət və yaradıcılığın vəhdəti.
          </h2>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Link href="/portfolio">
            <Button variant="black" size="M" className="hidden md:flex">
              Bütün işlərə baxın
            </Button>
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {projects.map((project, index) => (
          <motion.div key={project.id} variants={itemVariants}>
            <ProjectCard
              title={project.title}
              category={project.category}
              imageSrc={project.coverImage}
              onClick={() => setSelectedProject(project)}
              className="h-[400px]"
              priority={index === 0}
            />
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={itemVariants}
        className="mt-12 flex md:hidden justify-center"
      >
        <Link href="/portfolio">
          <Button variant="black" size="M">
            Bütün işlərə baxın
          </Button>
        </Link>
      </motion.div>
    </section>
  );
};

export default SelectedWorksSection;
