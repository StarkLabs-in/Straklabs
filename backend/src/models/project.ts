import { randomUUID } from 'node:crypto';

export interface Project {
    id: string;
    title: string;
    description: string;
    technologies: string[];
}

function isText(value: unknown, limit: number): value is string {
    return typeof value === 'string' && value.length <= limit && value.trim().length > 0;
}

export function parseProject(input: unknown): Project | null {
    if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
    const fields = ['id', 'title', 'description', 'technologies'];
    if (Object.keys(input).some(key => !fields.includes(key))) return null;
    const { id, title, description, technologies } = input as Record<string, unknown>;
    if (id !== undefined && (typeof id !== 'string' || !/^[a-zA-Z0-9_-]{1,64}$/.test(id))) return null;
    if (!isText(title, 160) || !isText(description, 4000) ||
        !Array.isArray(technologies) || technologies.length > 32 ||
        !technologies.every(item => isText(item, 80))) return null;

    return {
        id: id ?? randomUUID(),
        title: title.trim(),
        description: description.trim(),
        technologies: technologies.map(item => item.trim()),
    };
}
