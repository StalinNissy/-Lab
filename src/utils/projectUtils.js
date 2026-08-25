export function getProjects(projects, filters = {}) {
    let filteredProjects = [...projects];

    // Search by project name (case-insensitive)
    if (filters && filters.search) {
        const searchTerm = filters.search.trim().toLowerCase();
        if (searchTerm) {
            filteredProjects = filteredProjects.filter(project =>
                project.name.toLowerCase().includes(searchTerm)
            );
        }
    }

    return filteredProjects.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}
