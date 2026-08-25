/**
 * Filters and sorts projects based on search criteria and status filters.
 * @param {Array} projects - List of project objects
 * @param {Object} filters - Filter criteria (search, status)
 * @returns {Array} Filtered and sorted projects
 */
export function getProjects(projects = [], filters = {}) {
    let filteredProjects = Array.isArray(projects) ? [...projects] : [];

    // Search by project name (case-insensitive)
    if (filters && filters.search) {
        const searchTerm = filters.search.trim().toLowerCase();
        if (searchTerm) {
            filteredProjects = filteredProjects.filter(project =>
                project.name.toLowerCase().includes(searchTerm)
            );
        }
    }

    // Filter by project status (Active, Completed, Archived)
    if (filters && filters.status && filters.status !== 'All') {
        filteredProjects = filteredProjects.filter(project =>
            project.status.toLowerCase() === filters.status.toLowerCase()
        );
    }

    // Return filtered projects sorted by creation date (newest first)
    return filteredProjects.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}
