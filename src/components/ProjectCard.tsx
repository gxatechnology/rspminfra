import React from "react";
import { MapPin, Calendar, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { ProjectItem } from "../config/projects";
import { SafeImage } from "./SafeImage";

interface ProjectCardProps {
  project: ProjectItem;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />;
      case "ongoing":
        return <Clock className="w-3.5 h-3.5 text-amber-600" />;
      case "upcoming":
        return <Sparkles className="w-3.5 h-3.5 text-sky-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="card-elevated flex flex-col h-full bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden group hover:border-[#B8862D]/50">
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <SafeImage
          src={project.coverImage}
          alt={project.name}
          fallbackTitle={project.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 text-[11px] font-semibold bg-[#0F2D4A]/90 text-white rounded-md backdrop-blur-sm">
            {project.categoryDisplay}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-white/95 text-slate-800 rounded-md shadow-sm backdrop-blur-sm">
            {getStatusIcon(project.status)}
            <span>{project.statusDisplay}</span>
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-xs text-[#9A6E20] font-semibold mb-1.5">
          <MapPin className="w-3.5 h-3.5" />
          <span>{project.city}, {project.state}</span>
        </div>

        <h3 className="font-heading text-lg font-bold text-[#0F2D4A] group-hover:text-[#1F5282] transition-colors mb-2">
          {project.name}
        </h3>

        <p className="text-xs sm:text-sm text-[#526071] leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="mb-4 space-y-1 text-xs text-slate-600">
            {project.highlights.slice(0, 2).map((hl, idx) => (
              <li key={idx} className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B8862D]" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="pt-3 border-t border-slate-100 mt-auto flex items-center justify-between text-[11px] text-slate-500">
          {project.completionDate && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#B8862D]" />
              <span>{project.completionDate}</span>
            </span>
          )}
          {project.reraRegistration && (
            <span className="font-mono">RERA: {project.reraRegistration}</span>
          )}
        </div>
      </div>
    </div>
  );
};
