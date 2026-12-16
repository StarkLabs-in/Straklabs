import { Project } from '../models/project';

export class PortfolioService {
    private readonly projects = new Map<string, Project>();

    public fetchProjects(): Project[] {
        return Array.from(this.projects.values());
    }

    public addProject(project: Project): boolean {
        if (this.projects.size >= 250 || this.projects.has(project.id)) return false;
        this.projects.set(project.id, project);
        return true;
    }
}
