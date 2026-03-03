"use client";

import { Users, Layers, Clock, BarChart2, Calendar, ChevronRight } from 'lucide-react';
import './DashboardGrid.css';

const STATS = [
    {
        id: 1,
        title: 'Total Clients',
        value: '06',
        trend: '+8.2% vs last month',
        trendColor: 'green',
        icon: <Users size={20} />
    },
    {
        id: 2,
        title: 'Active Projects',
        value: '03',
        trend: '+12.5% vs last month',
        trendColor: 'green',
        icon: <Layers size={20} />
    },
    {
        id: 3,
        title: 'My Tasks',
        value: '07',
        trend: '-5.1% vs last month',
        trendColor: 'red',
        icon: <Clock size={20} />
    },
    {
        id: 4,
        title: 'Task Completion Rate',
        value: '15%',
        trend: '1 of 8 tasks completed',
        trendColor: 'gray',
        icon: <BarChart2 size={20} />
    },
    {
        id: 5,
        title: 'Upcoming Meetings',
        value: '03',
        trend: 'View Meetings',
        trendColor: 'link',
        icon: <Calendar size={20} />
    }
];

const IFV_PIPELINE = [
    { id: 1, name: 'Rajesh Patel', stage: 'Stage 6: Business Plan & Financial Plan', progress: 50 },
    { id: 2, name: 'Rajesh Patel', stage: 'Stage 6: Business Plan & Financial Plan', progress: 50 },
    { id: 3, name: 'Rajesh Patel', stage: 'Stage 6: Business Plan & Financial Plan', progress: 50 },
];

const MY_TASKS = [
    { id: 1, title: 'Develop responsive navigation', desc: 'Build mobile-friendly navigation component', priority: 'High', status: 'In-Progress', date: 'Feb 10' },
    { id: 2, title: 'Develop responsive navigation', desc: 'Build mobile-friendly navigation component', priority: 'High', status: 'In-Progress', date: 'Feb 10' },
    { id: 3, title: 'Develop responsive navigation', desc: 'Build mobile-friendly navigation component', priority: 'High', status: 'In-Progress', date: 'Feb 10' },
    { id: 4, title: 'Develop responsive navigation', desc: 'Build mobile-friendly navigation component', priority: 'High', status: 'In-Progress', date: 'Feb 10' },
];

const PROJECT_PROGRESS = [
    { id: 1, title: 'Website Redesign', company: 'TechCorp Solutions', date: 'Due Date : Feb 30, 2025', progress: 50, status: 'In-Progress' },
    { id: 2, title: 'E-Learning Platform', company: 'EduLearn Academy', date: 'Due Date : May 30, 2025', progress: 50, status: 'Planning' },
    { id: 3, title: 'Mobile App Development', company: 'Global Finance Inc', date: 'Due Date : May 30, 2025', progress: 50, status: 'Review' },
];

const DashboardGrid = () => {
    return (
        <div className="dashboard-container">
            {/* Stats Row */}
            <div className="stats-grid">
                {STATS.map(stat => (
                    <div key={stat.id} className="stat-card">
                        <div className="stat-header">
                            <span className="stat-title">{stat.title}</span>
                            <div className="stat-icon-wrapper">
                                {stat.icon}
                            </div>
                        </div>
                        <div className="stat-value">{stat.value}</div>
                        <div className={`stat-trend ${stat.trendColor}`}>
                            {stat.trend}
                        </div>
                    </div>
                ))}
            </div>

            {/* Widgets Row */}
            <div className="widgets-grid">
                {/* IFV Pipeline */}
                <div className="dashboard-widget">
                    <div className="widget-header">
                        <h3 className="widget-title"><Layers size={18} /> IFV Pipeline</h3>
                        <button className="view-all-btn">View all <ChevronRight size={14} /></button>
                    </div>
                    <div className="widget-content">
                        {IFV_PIPELINE.map(item => (
                            <div key={item.id} className="pipeline-card">
                                <div className="pipeline-logo-info">
                                    <div className="pipeline-logo-placeholder">b</div>
                                    <div className="pipeline-info">
                                        <h4>{item.name}</h4>
                                        <p>{item.stage}</p>
                                    </div>
                                </div>
                                <div className="progress-section">
                                    <div className="progress-labels">
                                        <span>Progress</span>
                                        <span>{item.progress}%</span>
                                    </div>
                                    <div className="progress-bar-bg">
                                        <div className="progress-bar-fill" style={{ width: `${item.progress}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* My Tasks */}
                <div className="dashboard-widget">
                    <div className="widget-header">
                        <h3 className="widget-title"><Clock size={18} /> My Tasks</h3>
                        <button className="view-all-btn">View all <ChevronRight size={14} /></button>
                    </div>
                    <div className="widget-content">
                        {MY_TASKS.map(task => (
                            <div key={task.id} className="task-mini-card">
                                <h4>{task.title}</h4>
                                <p>{task.desc}</p>
                                <div className="task-mini-footer">
                                    <div className="task-badges">
                                        <span className={`badge-priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                                        <span className={`badge-status ${task.status.toLowerCase()}`}>{task.status}</span>
                                    </div>
                                    <div className="task-date">
                                        <Clock size={12} /> {task.date}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Project Progress */}
                <div className="dashboard-widget">
                    <div className="widget-header">
                        <h3 className="widget-title"><BarChart2 size={18} /> Project Progress</h3>
                        <button className="view-all-btn">View all <ChevronRight size={14} /></button>
                    </div>
                    <div className="widget-content">
                        {PROJECT_PROGRESS.map(project => (
                            <div key={project.id} className="project-mini-card">
                                <div className="project-mini-header">
                                    <div className="project-title-row">
                                        <div className="project-logo-small"></div>
                                        <h4>{project.title}</h4>
                                    </div>
                                    <span className={`project-mini-status ${project.status.toLowerCase()}`}>{project.status}</span>
                                </div>
                                <p className="project-company">{project.company}</p>
                                <div className="progress-section">
                                    <div className="progress-labels">
                                        <span>Progress</span>
                                        <span>{project.progress}%</span>
                                    </div>
                                    <div className="progress-bar-bg">
                                        <div className="progress-bar-fill" style={{ width: `${project.progress}%` }}></div>
                                    </div>
                                </div>
                                <div className="project-mini-date">
                                    <Clock size={12} /> {project.date}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardGrid;
