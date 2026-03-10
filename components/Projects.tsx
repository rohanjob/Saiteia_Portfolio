"use client";

import { motion } from "framer-motion";

const projects = [
    {
        id: 1,
        title: "Frontend CI/CD on Azure",
        description: "Deployed Frontend with Maven via CI/CD pipelines in Azure DevOps to Azure Kubernetes Services (AKS).",
        tags: ["Maven", "Azure DevOps", "AKS", "Docker"],
    },
    {
        id: 2,
        title: "Three-Tier App on AKS",
        description: "Built & containerized a 3-tier architecture. Orchestrated deployments via YAML CI/CD pipelines on AKS with Azure Monitor.",
        tags: ["AKS", "Azure Pipelines", "Docker", "YAML"],
    },
    {
        id: 3,
        title: "Three-Tier App with Flask",
        description: "React.js frontend + Flask backend + Database integration. Containerized for efficient multi-environment deployments.",
        tags: ["React.js", "Python Flask", "Docker", "Azure Monitor"],
    },
    {
        id: 4,
        title: "GitHub Actions CI/CD App",
        description: "Automated workflows for Next.js & .NET APIs using GitHub Actions, deployed reliably to Azure App Service.",
        tags: ["GitHub Actions", "Next.js", ".NET", "Azure App Service"],
    }
];

export default function Projects() {
    return (
        <section className="relative z-20 bg-[#121212] py-32 px-6 md:px-24">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                        Selected Work
                    </h2>
                    <div className="w-20 h-1 bg-white mt-6 opacity-30"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                            className="group relative backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors duration-500 overflow-hidden cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="relative z-10 flex flex-col h-full">
                                <h3 className="text-2xl font-semibold text-white mb-4 group-hover:-translate-y-1 transition-transform duration-300">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 mb-8 flex-grow group-hover:-translate-y-1 transition-transform duration-300 delay-75">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 group-hover:-translate-y-1 transition-transform duration-300 delay-100">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-xs font-medium px-3 py-1 rounded-full bg-black/30 text-gray-300 border border-white/10"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
