"use client";

import { useState } from "react";
import type { Project } from "@/types/content";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilter, type ProjectFilterValue } from "./ProjectFilter";

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<ProjectFilterValue>("all");
  const visible =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div>
      <ProjectFilter value={filter} onChange={setFilter} />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
