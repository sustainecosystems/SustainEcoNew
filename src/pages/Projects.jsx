import React, { useState } from 'react';
import { PageHead, Section, CtaBand } from '../components/ui';
import { ProjectCard } from '../components/blocks';
import { projects, projectFilters } from '../data/projects';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const shown =
    filter === 'All' ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <>
      <PageHead
        eyebrow="Our projects"
        title="Transforming environmental challenges into sustainable solutions"
        lead="Studies, DPRs, digital platforms and recycling projects across India and abroad."
        crumb="Projects"
      />

      <Section>
        <div className="mb-7 flex flex-wrap gap-2">
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                filter === f
                  ? 'border-brand-800 bg-brand-800 text-white'
                  : 'border-line bg-white text-[#2A3B34] hover:border-brand-600'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <p className="mb-5 text-sm text-muted">
          Showing {shown.length} of {projects.length} projects.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
};

export default Projects;
