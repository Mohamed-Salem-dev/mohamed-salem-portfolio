import { useTranslations } from "next-intl";
import {
  additionalProjects,
  experiments,
  featuredProjects,
} from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function ProjectsSection() {
  const t = useTranslations();

  return (
    <section
      id="projects"
      data-section="projects"
      className="scroll-mt-24 bg-bg py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          label={t("projects.label")}
          heading={t("projects.heading")}
          intro={t("projects.intro")}
        />

        <div className="mt-16">
          <p className="editorial-label mb-2">{t("projects.featured")}</p>
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.id} project={project} index={index} />
          ))}
        </div>

        <Reveal>
          <div className="mt-20 border-t border-line pt-12">
            <h3 className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium tracking-[-0.035em] text-fg">
              {t("projects.more")}
            </h3>
          </div>
        </Reveal>

        {/* More work */}

        <div className="mt-8">
          <ProjectGallery projects={additionalProjects} />
        </div>

        <Reveal>
          <div className="mt-20 border-t border-line pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium tracking-[-0.035em] text-fg">
                  {t("projects.experiments")}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {t("projects.experimentsNote")}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {experiments.map((project) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} compact />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
