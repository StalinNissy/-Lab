export function calculateStats(projects, tasks) {
    const stats = {
        totalProjects: 0,
        totalTasks: 0
    };

    // Calculate baseline stats
    stats.totalProjects = projects ? projects.length : 0;
    stats.totalTasks = tasks ? tasks.length : 0;
    
    // TODO: Calculate additional statistics here
    // Developers will add activeTasks, completedTasks, highPriorityTasks

    return stats;
}
