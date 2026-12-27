import { useState, useEffect, useRef } from 'react';
import { FaPlay } from "react-icons/fa6";
import { SiGithub } from 'react-icons/si';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import projectsData from '../data/project-data.json';

const projectImages = import.meta.glob('../assets/*.{jpg,jpeg,png,webp}', {
    eager: true,
    query: '?url',
    import: 'default',
});

const Project = () => {
    const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
    const touchStartY = useRef(null);

    const projects = projectsData.map((projectData) => ({
        ...projectData,
        image: projectImages[projectData.image] ?? projectData.image,
    }));
    const project = projects[selectedProjectIndex];

    const handleSwitchProject = (newIndex) => {
        setSelectedProjectIndex(newIndex);
    };

    // Keyboard navigation: Left/Right
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "ArrowRight") {
                e.preventDefault();
                handleSwitchProject((selectedProjectIndex + 1) % projectsData.length);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              handleSwitchProject(
                (selectedProjectIndex - 1 + projectsData.length) %
                  projectsData.length,
              );
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedProjectIndex]);

    // Touch swipe navigation (vertical swipe)
    useEffect(() => {
        const handleTouchStart = (e) => {
            touchStartY.current = e.touches[0].clientY;
        };
        const handleTouchEnd = (e) => {
            if (touchStartY.current === null) return;
            const deltaY = e.changedTouches[0].clientY - touchStartY.current;
            if (Math.abs(deltaY) > 40) {
                if (deltaY < 0) {
                    // swipe up -> next project
                    handleSwitchProject((selectedProjectIndex + 1) % projectsData.length);
                } else {
                    // swipe down -> prev project
                    handleSwitchProject((selectedProjectIndex - 1 + projectsData.length) % projectsData.length);
                }
            }
            touchStartY.current = null;
        };

        window.addEventListener('touchstart', handleTouchStart, { passive: true });
        window.addEventListener('touchend', handleTouchEnd, { passive: true });
        return () => {
            window.removeEventListener('touchstart', handleTouchStart);
            window.removeEventListener('touchend', handleTouchEnd);
        };
    }, [selectedProjectIndex]);

    return (
        <div className="w-full flex flex-col items-center py-0 select-none">
        {/* Top Toolbar: Project Index & Title */}
        <div className="project-toolbar w-full max-w-4xl flex justify-between items-center mb-3 font-mono-code text-[11px] text-zinc-500 px-1">
          <div className="flex items-center gap-2">
            <span className="text-zinc-600">PROJECT</span>
            <span className="project-index text-zinc-300 font-semibold">
              {selectedProjectIndex + 1} / {projectsData.length}
            </span>
            <span className="text-zinc-600 hidden sm:inline">•</span>
            <span className="text-zinc-400 hidden sm:inline">
              {project.title}
            </span>
          </div>
        </div>

        {/* Main interactive project card */}
        <div className="project-layout w-full max-w-4xl">
          {/* Project details card */}
          <div
            className="project-view-card flex-1 border border-zinc-900 bg-[#0a0a0a]/95 backdrop-blur-sm p-5 sm:p-6 flex flex-col justify-between min-h-[300px] sm:min-h-[330px] relative overflow-hidden"
          >
            {/* Header: Title, Tags & In Dev Indicator */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="text-3xl sm:text-4xl text-white font-pixel font-normal tracking-wide">
                  {project.title}
                </h2>
                <div className="flex items-center gap-1.5 shrink-0">
                  {project.inDevelopment && (
                    <span
                      className="project-status font-mono-code text-[10px] text-amber-400 border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 rounded flex items-center gap-1"
                      title="In Active Development"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                      in dev
                    </span>
                  )}
                  <span className="project-version font-mono-code text-[10px] text-zinc-500 border border-zinc-800 px-2 py-0.5 rounded">
                    {project.version}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="project-description text-zinc-300 text-sm sm:text-base font-sans leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Bottom footer in card: Tech Tags */}
            <div className="pt-6 border-t border-zinc-900/80 flex flex-wrap items-center justify-between gap-3 mt-4">
              <div className="project-tags flex flex-wrap gap-1.5 font-mono-code text-[10px] text-zinc-400">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="project-tag border border-zinc-900 bg-zinc-950 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="project-preview">
            <img src={project.image} alt={`${project.title} preview`} />
            <div className="project-preview-links">
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                  <FaPlay size={11} /> Live Demo
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <SiGithub size={14} /> GitHub
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="project-switcher" role="group" aria-label="Project navigation">
          <button
            className="project-nav-button"
            onClick={() => handleSwitchProject((selectedProjectIndex - 1 + projectsData.length) % projectsData.length)}
            aria-label="Previous project"
          ><ChevronLeft size={16} /><span>prev</span></button>
          <div className="project-progress" role="group" aria-label="Select project">
            {projectsData.map((item, index) => (
              <button
                key={item.id}
                onClick={() => handleSwitchProject(index)}
                className={index === selectedProjectIndex ? 'is-current' : ''}
                aria-label={`Select project ${index + 1}: ${item.title}`}
                aria-current={index === selectedProjectIndex ? 'step' : undefined}
              />
            ))}
          </div>
          <button
            className="project-nav-button"
            onClick={() => handleSwitchProject((selectedProjectIndex + 1) % projectsData.length)}
            aria-label="Next project"
          ><span>next</span><ChevronRight size={16} /></button>
        </div>

        {/* Bottom Repositories Link */}
            <div className="mt-4 sm:mt-5 flex items-center justify-center font-mono-code text-xs text-zinc-400">
          <a
            href="https://github.com/aimanfazal?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors group py-1"
          >
            <span>// All Repositories</span>
          </a>
        </div>
      </div>
    );
};

export default Project;
