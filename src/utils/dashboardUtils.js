export function calculateStats(projects, tasks) {
    const stats = {
        totalProjects: 0,
        totalTasks: 0
    };

    // Calculate baseline stats with array validation
    stats.totalProjects = Array.isArray(projects) ? projects.length : (projects ? projects.length : 0);
    stats.totalTasks = Array.isArray(tasks) ? tasks.length : (tasks ? tasks.length : 0);
    
    // Additional statistics calculated here by developers

    return stats;
}
