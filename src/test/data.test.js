import { describe, it, expect } from 'vitest';
import { featuredProjects, projectMeta } from '../data/projects';
import { siteConfig, community, education } from '../data/config';

describe('Projects Data', () => {
  it('defines six featured projects with metadata', () => {
    expect(featuredProjects).toHaveLength(6);
    featuredProjects.forEach((id) => expect(projectMeta[id]).toBeDefined());
  });

  it('every project has the content needed by the card and modal', () => {
    featuredProjects.forEach((id) => {
      const project = projectMeta[id];
      expect(project.displayName.length).toBeGreaterThan(0);
      expect(project.description.length).toBeGreaterThan(0);
      expect(project.problem.length).toBeGreaterThan(0);
      expect(project.architecture.length).toBeGreaterThan(0);
      expect(project.contribution.length).toBeGreaterThan(0);
      expect(project.tech.length).toBeGreaterThan(0);
      expect(project.features.length).toBeGreaterThan(0);
      expect(project.cover).toMatch(/^\/projects\/.+\.svg$/);
    });
  });

  it('only publishes links that exist on Adhavan’s GitHub', () => {
    featuredProjects.forEach((id) => {
      const project = projectMeta[id];
      if (project.html_url) {
        expect(project.html_url).toMatch(/^https:\/\/github\.com\/ADHAVANTSB\//);
      } else {
        expect(project.private).toBe(true);
      }
    });
  });
});

describe('Profile Data', () => {
  it('uses Adhavan’s verified contact details', () => {
    expect(siteConfig.name).toBe('Adhavan T S B');
    expect(siteConfig.githubUsername).toBe('ADHAVANTSB');
    expect(siteConfig.socials.github).toBe('https://github.com/ADHAVANTSB');
    expect(siteConfig.email).toBe('adhavan955@gmail.com');
    expect(siteConfig.resumeUrl).toMatch(/\.pdf$/);
  });

  it('records the resume-verified CGPA', () => {
    expect(education[0].score).toBe('CGPA: 8.65 / 10');
  });

  it('includes BHUMI Chennai community work', () => {
    expect(community.organisation).toMatch(/BHUMI/i);
    expect(community.roles.length).toBeGreaterThan(0);
    expect(community.highlights.length).toBeGreaterThan(0);
  });
});
