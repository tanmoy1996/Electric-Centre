import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Seo } from '@/components/seo/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { projects } from '@/data/site';

type Filter = 'All' | 'Government' | 'Consulate' | 'Education' | 'Industrial' | 'Infrastructure';

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');
  const filters = useMemo<Filter[]>(
    () => ['All', 'Government', 'Consulate', 'Education', 'Industrial', 'Infrastructure'],
    [],
  );
  const filteredProjects =
    activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter);

  return (
    <>
      <Seo
        title="Projects"
        description="Review representative Electric Center projects across government, diplomatic, educational, industrial, and infrastructure sectors."
        path="/projects"
      />
      <PageHero
        eyebrow="Projects"
        title="Representative project work shaped around real infrastructure demands."
        description="Our project portfolio reflects the kinds of environments Electric Center is prepared to support, from civic infrastructure to diplomatic facilities."
      />
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Project Gallery"
            title="Filter projects by sector to explore aligned capabilities."
            description="Representative sectors, clients, and environments aligned with our execution strengths."
          />
          <div className="mt-8 overflow-hidden rounded-[32px] border border-line">
            <img
              src="/images/metro-infrastructure.png"
              alt="Completed transit infrastructure with integrated electrical systems"
              className="h-[320px] w-full object-cover"
            />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeFilter === filter ? 'bg-gold text-carbon' : 'bg-panel text-mist'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="card-panel overflow-hidden"
              >
                <div className="h-48 bg-gradient-to-br from-panel via-navy to-gold/70 p-6">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-white">
                    {project.category}
                  </span>
                  <h2 className="mt-6 text-2xl font-semibold text-white">{project.title}</h2>
                </div>
                <div className="p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">{project.location}</p>
                  <p className="mt-4 text-sm">{project.summary}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
