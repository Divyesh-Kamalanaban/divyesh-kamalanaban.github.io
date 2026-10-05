import React, { useState } from 'react';
import { experiences, ExperienceItem } from '../../../data/experience';
import { ListItem } from '../../material/List';

export const ExperienceList: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>('airbus');

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex flex-col gap-4">
      {experiences.map((exp: ExperienceItem) => {
        const isExpanded = expandedId === exp.id;

        return (
          <div
            key={exp.id}
            className={`
              rounded-2xl transition-all duration-200 border
              ${
                isExpanded
                  ? 'bg-[var(--md-sys-color-surface-container)] border-[var(--md-sys-color-primary)]/40 shadow-[var(--md-sys-elevation-level-1)]'
                  : 'bg-[var(--md-sys-color-surface-container-low)] border-[var(--md-sys-color-outline-variant)]/30 hover:bg-[var(--md-sys-color-surface-container)]'
              }
            `.trim()}
          >
            <ListItem
              headline={exp.role}
              supportingText={exp.organization}
              overlineText={exp.period}
              trailingMeta={isExpanded ? 'Details' : 'Tap to expand'}
              trailingIcon="expand_more"
              expanded={isExpanded}
              onClick={() => toggleExpand(exp.id)}
              className="py-4 px-5"
            >
              <div className="pt-2 text-[var(--md-sys-color-on-surface)] flex flex-col gap-4">
                <p className="typescale-body-large text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
                  {exp.description}
                </p>

                <div>
                  <h5 className="typescale-label-medium uppercase tracking-wider text-[var(--md-sys-color-primary)] font-semibold mb-2">
                    Key Accomplishments
                  </h5>
                  <ul className="flex flex-col gap-2 pl-4 list-disc marker:text-[var(--md-sys-color-primary)]">
                    {exp.accomplishments.map((item, idx) => (
                      <li
                        key={idx}
                        className="typescale-body-medium text-[var(--md-sys-color-on-surface-variant)] leading-relaxed"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--md-sys-color-outline-variant)]/20">
                  <span className="typescale-label-small text-[var(--md-sys-color-outline)]">
                    Stack:
                  </span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface-variant)] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ListItem>
          </div>
        );
      })}
    </div>
  );
};

export default ExperienceList;
