import React from "react";
import SmartImage from "./SmartImage";
import projects from "../../data/content/projects";
import { ExternalLinkIcon, GitHubIcon } from "./icons";

function WorkSamples() {
  return (
    <div className="portfolio-work-samples" aria-label="Project screenshots">
      {projects.map((project, index) => (
        <figure className="portfolio-work-image" key={project.id}>
          <SmartImage
            src={project.img}
            alt={`${project.title} project screenshot`}
            width={1920}
            height={1080}
            sizes="(min-width: 1200px) calc(100vw - 536px), calc(100vw - 40px)"
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
          />
          {(project.github || project.link) && (
            <div className="portfolio-work-overlay">
              {project.link && (
                <a
                  className="portfolio-work-action"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live preview`}
                  title="Preview"
                >
                  <ExternalLinkIcon />
                  <span className="portfolio-work-action-label">Preview</span>
                </a>
              )}
              {project.github && (
                <a
                  className="portfolio-work-action"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code`}
                  title="Source code"
                >
                  <GitHubIcon />
                  <span className="portfolio-work-action-label">Source code</span>
                </a>
              )}
            </div>
          )}
        </figure>
      ))}
    </div>
  );
}

export default WorkSamples;
