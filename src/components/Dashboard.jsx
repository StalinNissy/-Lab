import React, { useState, useEffect } from 'react';
import ProjectList from './ProjectList';
import TaskList from './TaskList';
import UserList from './UserList';
import NotificationPanel from './NotificationPanel';
import { projects as initialProjects, tasks as initialTasks, users as initialUsers, notifications as initialNotifications } from '../data/data';
import { getProjects } from '../utils/projectUtils';
import { getTasks, createTask } from '../utils/taskUtils';
import { calculateStats } from '../utils/dashboardUtils';

function Dashboard() {
    const [projects, setProjects] = useState(initialProjects);
    const [tasks, setTasks] = useState(initialTasks);
    const [users, setUsers] = useState(initialUsers);
    const [notifications, setNotifications] = useState(initialNotifications);

    // Filters state
    const [projectFilters, setProjectFilters] = useState({});
    const [taskFilters, setTaskFilters] = useState({});

    // Processed Data
    const displayedProjects = getProjects(projects, projectFilters);
    const displayedTasks = getTasks(tasks, taskFilters);
    const stats = calculateStats(displayedProjects, displayedTasks);

    const handleCreateTask = (taskData) => {
        try {
            const updatedTasks = createTask(taskData, tasks);
            setTasks(updatedTasks);
            
            // Note: Dev C might add notification logic here or in createTask directly
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Project Management Dashboard</h1>
                
                {/* DASHBOARD CONTROLS — Developer A: Search & Status Filter */}
                <div className="dashboard-controls">
                    {/* Project Search & Status Filter (Developer A) */}
                    <div className="search-control">
                        <input
                            type="text"
                            placeholder="Search projects..."
                            value={projectFilters.search || ''}
                            onChange={(e) => setProjectFilters(prev => ({ ...prev, search: e.target.value }))}
                            className="search-input"
                            aria-label="Search projects"
                        />
                        {projectFilters.search && (
                            <button
                                type="button"
                                className="clear-search-btn"
                                onClick={() => setProjectFilters(prev => ({ ...prev, search: '' }))}
                                aria-label="Clear project search"
                            >
                                ×
                            </button>
                        )}
                    </div>
                    <div className="filter-control">
                        <select
                            value={projectFilters.status || 'All'}
                            onChange={(e) => setProjectFilters(prev => ({ ...prev, status: e.target.value }))}
                            className="status-select"
                        >
                            <option value="All">All Statuses</option>
                            <option value="Active">Active</option>
                            <option value="Completed">Completed</option>
                            <option value="Archived">Archived</option>
                        </select>
                    </div>
                    <div className="stat-card">
                        <span>Total Projects: {stats.totalProjects}</span>
                    </div>
                    <div className="stat-card">
                        <span>Total Tasks: {stats.totalTasks}</span>
                    </div>
                </div>
            </header>

            <div className="dashboard-content">
                <main className="main-content">
                    <section className="dashboard-section">
                        <h2>Projects</h2>
                        <ProjectList projects={displayedProjects} />
                    </section>

                    <section className="dashboard-section">
                        <h2>Tasks</h2>
                        <TaskList tasks={displayedTasks} onCreateTask={handleCreateTask} projects={projects} users={users} />
                    </section>

                    <section className="dashboard-section">
                        <h2>Team Members</h2>
                        <UserList users={users} />
                    </section>
                </main>

                <aside className="sidebar">
                    <NotificationPanel notifications={notifications} />
                </aside>
            </div>
        </div>
    );
}

export default Dashboard;
