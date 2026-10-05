import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Project } from '../../../data/projects';
import Card from '../../material/Card';
import Button from '../../material/Button';
import Chip from '../../material/Chip';
import Icon from '../../material/Icon';

export interface FeaturedProjectCardProps {
  project: Project;
}

export const FeaturedProjectCard: React.FC<FeaturedProjectCardProps> = ({ project }) => {
  const navigate = useNavigate();

  return (
    <Card
      variant="filled"
      interactive
      onClick={() => navigate(`/work/${project.slug}`)}
      className="p-6 md:p-10 border-0 relative group"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]">
              FEATURED SYSTEM
            </span>
            {project.status && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface-variant)]">
                {project.status}
              </span>
            )}
            {project.year && (
              <span className="typescale-label-small text-[var(--md-sys-color-outline)]">
                {project.year}
              </span>
            )}
          </div>

          <h3 className="typescale-display-small text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-primary)] transition-colors duration-200 mb-3 tracking-tight">
            {project.title}
          </h3>

          <p className="typescale-body-large text-base sm:text-lg text-[var(--md-sys-color-on-surface-variant)] leading-relaxed mb-6">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-2 mb-8" onClick={(e) => e.stopPropagation()}>
            {project.technologies.slice(0, 4).map((tech) => (
              <Chip key={tech} label={tech} variant="assist" />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2" onClick={(e) => e.stopPropagation()}>
            <Button
              variant="filled"
              size="md"
              to={`/work/${project.slug}`}
              trailingIcon="arrow_forward"
              ariaLabel={`View ${project.title} details`}
            >
              Explore Architecture
            </Button>

            {project.repositoryUrl && (
              <Button
                variant="outlined"
                size="md"
                href={project.repositoryUrl}
                target="_blank"
                icon="code"
                ariaLabel={`View ${project.title} repository`}
              >
                Repository
              </Button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="w-full bg-[var(--md-sys-color-surface-container-highest)] rounded-2xl p-5 border-0 flex flex-col gap-3 font-mono text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--md-sys-color-outline-variant)]/30 text-[var(--md-sys-color-on-surface-variant)]">
              <span className="typescale-label-small uppercase font-sans font-bold">
                Adaptive PQC Pipeline
              </span>
              <span className="text-[10px] bg-[var(--md-sys-color-surface-container)] px-2 py-0.5 rounded">
                ESP32-S3
              </span>
            </div>

            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[var(--md-sys-color-surface-container-low)] border-0">
              <div className="w-7 h-7 rounded-lg bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] flex items-center justify-center shrink-0">
                <Icon name="sensors" size={16} />
              </div>
              <div className="flex-1">
                <div className="font-sans font-semibold text-[var(--md-sys-color-on-surface)]">
                  Hardware Telemetry
                </div>
                <div className="text-[10px] text-[var(--md-sys-color-on-surface-variant)]">
                  Vbat, Die Temp, Task Latency
                </div>
              </div>
            </div>

            <div className="flex justify-center text-[var(--md-sys-color-outline)]">
              <Icon name="arrow_downward" size={16} />
            </div>

            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[var(--md-sys-color-surface-container-low)] border-0">
              <div className="w-7 h-7 rounded-lg bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] flex items-center justify-center shrink-0">
                <Icon name="neurology" size={16} />
              </div>
              <div className="flex-1">
                <div className="font-sans font-semibold text-[var(--md-sys-color-on-surface)]">
                  TFLite Decision Engine
                </div>
                <div className="text-[10px] text-[var(--md-sys-color-on-surface-variant)]">
                  Quantized Int8 Neural Policy (&lt;4ms)
                </div>
              </div>
            </div>

            <div className="flex justify-center text-[var(--md-sys-color-outline)]">
              <Icon name="arrow_downward" size={16} />
            </div>

            <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] border-0">
              <div className="w-7 h-7 rounded-lg bg-[var(--md-sys-color-tertiary)] text-[var(--md-sys-color-on-tertiary)] flex items-center justify-center shrink-0">
                <Icon name="lock" size={16} />
              </div>
              <div className="flex-1">
                <div className="font-sans font-semibold">
                  Modulated PQC Handshake
                </div>
                <div className="text-[10px] opacity-90">
                  Hot-swap Kyber-768 / 512 / Fallback
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default FeaturedProjectCard;
