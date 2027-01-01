"use client";

import { skillCategories } from "@/data/skills";
import { MotionReveal } from "@/components/MotionReveal";

export function SkillsGrid() {
  return (
    <div className="skills-grid">
      {skillCategories.map((category, index) => (
        <MotionReveal
          key={category.dir}
          delay={index * 0.045}
          className={category.wide ? "skills-window--wide" : ""}
        >
          <article className="skills-window">
            {/* Terminal titlebar */}
            <div className="skills-window-bar">
              <span className="skills-window-dot" />
              <span className="skills-window-dot" />
              <span className="skills-window-dot" />
              <span className="skills-window-path">
                ~/skills/{category.dir}/
              </span>
              <span className="skills-window-count">
                {category.skills.length}
              </span>
            </div>

            {/* Content */}
            <div className="skills-window-body">
              <h3 className="skills-window-title">{category.title}</h3>
              <ul
                className={`skills-badges${category.wide ? " skills-badges--wide" : ""}`}
              >
                {category.skills.map((skill) => (
                  <li key={skill.name} className="skill-badge">
                    <span className="skill-badge-icon">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={skill.logo}
                        alt=""
                        width={20}
                        height={20}
                        loading="lazy"
                      />
                    </span>
                    <span className="skill-badge-name">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </MotionReveal>
      ))}
    </div>
  );
}
