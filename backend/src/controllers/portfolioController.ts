import { Request, Response } from 'express';
import { PortfolioService } from '../services/portfolioService';
import { parseProject } from '../models/project';

export default class PortfolioController {
    constructor(private readonly portfolioService: PortfolioService) {}

    public getPortfolio(_req: Request, res: Response): void {
        res.json(this.portfolioService.fetchProjects());
    }

    public createProject(req: Request, res: Response): void {
        const project = parseProject(req.body);
        if (!project) {
            res.status(400).json({ message: 'Invalid project' });
        } else if (!this.portfolioService.addProject(project)) {
            res.status(409).json({ message: 'Duplicate project or portfolio full' });
        } else {
            res.status(201).json(project);
        }
    }
}
