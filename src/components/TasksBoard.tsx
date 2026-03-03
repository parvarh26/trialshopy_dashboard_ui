"use client";

import { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, Plus, MoreHorizontal, Calendar } from 'lucide-react';
import './TasksBoard.css';

// Mock Data
const TASKS = [
    {
        id: 1,
        title: 'Security audit preparation',
        desc: 'Prepare documentation for security review',
        project: 'Mobile App Development',
        date: '31 Jan 2026',
        status: 'TO DO',
        priority: 'PRIORITY',
        team: ['https://i.pravatar.cc/150?img=12', 'https://i.pravatar.cc/150?img=13', 'https://i.pravatar.cc/150?img=14']
    },
    {
        id: 2,
        title: 'Security audit preparation',
        desc: 'Prepare documentation for security review',
        project: 'Mobile App Development',
        date: '31 Jan 2026',
        status: 'TO DO',
        priority: 'PRIORITY',
        team: ['https://i.pravatar.cc/150?img=12', 'https://i.pravatar.cc/150?img=13', 'https://i.pravatar.cc/150?img=14']
    },
    {
        id: 3,
        title: 'Security audit preparation',
        desc: 'Prepare documentation for security review',
        project: 'Mobile App Development',
        date: '31 Jan 2026',
        status: 'TO DO',
        priority: 'PRIORITY',
        team: ['https://i.pravatar.cc/150?img=12', 'https://i.pravatar.cc/150?img=13', 'https://i.pravatar.cc/150?img=14']
    },
    {
        id: 4,
        title: 'Security audit preparation',
        desc: 'Prepare documentation for security review',
        project: 'Mobile App Development',
        date: '31 Jan 2026',
        status: 'IN PROGRESS',
        priority: 'URGENT',
        team: ['https://i.pravatar.cc/150?img=12', 'https://i.pravatar.cc/150?img=13', 'https://i.pravatar.cc/150?img=14']
    },
    {
        id: 5,
        title: 'Security audit preparation',
        desc: 'Prepare documentation for security review',
        project: 'Mobile App Development',
        date: '31 Jan 2026',
        status: 'IN PROGRESS',
        priority: 'URGENT',
        team: ['https://i.pravatar.cc/150?img=12', 'https://i.pravatar.cc/150?img=13', 'https://i.pravatar.cc/150?img=14']
    },
    {
        id: 6,
        title: 'Security audit preparation',
        desc: 'Prepare documentation for security review',
        project: 'Mobile App Development',
        date: '31 Jan 2026',
        status: 'IN PROGRESS',
        priority: 'URGENT',
        team: ['https://i.pravatar.cc/150?img=12', 'https://i.pravatar.cc/150?img=13', 'https://i.pravatar.cc/150?img=14']
    },
    {
        id: 7,
        title: 'Security audit preparation',
        desc: 'Prepare documentation for security review',
        project: 'Mobile App Development',
        date: '31 Jan 2026',
        status: 'REVIEW',
        priority: 'PRIORITY',
        team: ['https://i.pravatar.cc/150?img=12', 'https://i.pravatar.cc/150?img=13', 'https://i.pravatar.cc/150?img=14']
    },
    {
        id: 8,
        title: 'Security audit preparation',
        desc: 'Prepare documentation for security review',
        project: 'Mobile App Development',
        date: '31 Jan 2026',
        status: 'COMPLETED',
        priority: 'INTERNAL',
        team: ['https://i.pravatar.cc/150?img=12', 'https://i.pravatar.cc/150?img=13', 'https://i.pravatar.cc/150?img=14']
    }
];

const TaskCard = ({ task }: { task: any }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const getPriorityClass = (priority: string) => {
        if (priority === 'URGENT') return 'priority-urgent';
        if (priority === 'INTERNAL') return 'priority-internal';
        return 'priority-normal'; // Priority
    };

    return (
        <div className="task-card">
            <div className="task-header">
                <h4 className="task-title">{task.title}</h4>
                <div className="more-menu-wrapper" ref={menuRef}>
                    <button className="more-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <MoreHorizontal size={18} />
                    </button>
                    {isMenuOpen && (
                        <div className="task-dropdown-menu">
                            <button className="dropdown-item" onClick={() => setIsMenuOpen(false)}>Edit Task</button>
                            <button className="dropdown-item" onClick={() => setIsMenuOpen(false)}>Change Status</button>
                            <button className="dropdown-item" onClick={() => setIsMenuOpen(false)}>Reassign</button>
                            <button className="dropdown-item delete-option" onClick={() => setIsMenuOpen(false)}>Delete</button>
                        </div>
                    )}
                </div>
            </div>
            <p className="task-desc">{task.desc}</p>
            <div className="task-project-badge">{task.project}</div>

            <div className="task-footer">
                <div className="task-date">
                    <Calendar size={14} />
                    <span>{task.date}</span>
                </div>
                <div className="task-meta-right">
                    <div className="task-avatars">
                        {task.team.map((img: string, i: number) => (
                            <img key={i} src={img} alt="team" className="mini-avatar" />
                        ))}
                        <div className="mini-avatar more-avatar">+5</div>
                    </div>
                    <span className={`task-priority ${getPriorityClass(task.priority)}`}>
                        {task.priority}
                    </span>
                </div>
            </div>
        </div>
    );
};

const TasksBoard = () => {
    const [tasks, setTasks] = useState(TASKS);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newTask, setNewTask] = useState({
        title: '',
        desc: '',
        project: '',
        status: 'TO DO',
        priority: 'NORMAL'
    });

    const handleAddTask = (e: React.FormEvent) => {
        e.preventDefault();
        const nextId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
        const taskToAdd = {
            id: nextId,
            title: newTask.title || 'New Task',
            desc: newTask.desc || 'No description provided',
            project: newTask.project || 'General',
            date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            status: newTask.status,
            priority: newTask.priority,
            team: ['https://i.pravatar.cc/150?img=12']
        };
        setTasks([...tasks, taskToAdd]);
        setIsAddModalOpen(false);
        setNewTask({ title: '', desc: '', project: '', status: 'TO DO', priority: 'NORMAL' });
    };

    const [activeTab, setActiveTab] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('Status');
    const [priorityFilter, setPriorityFilter] = useState('Priority');
    const [isStatusOpen, setIsStatusOpen] = useState(false);
    const [isPriorityOpen, setIsPriorityOpen] = useState(false);

    const statusRef = useRef<HTMLDivElement>(null);
    const priorityRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (statusRef.current && !statusRef.current.contains(event.target as Node)) setIsStatusOpen(false);
            if (priorityRef.current && !priorityRef.current.contains(event.target as Node)) setIsPriorityOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const tabs = ['All', 'To-do', 'In Progress', 'Review', 'Complete']; // Adding "Doing" mapped to "In Progress" in your logic, matching screen
    const internalTabs = ['All', 'TO DO', 'IN PROGRESS', 'REVIEW', 'COMPLETED'];

    const getTabCount = (index: number) => {
        if (index === 0) return tasks.length;
        return tasks.filter(t => t.status === internalTabs[index]).length;
    };

    let filteredTasks = tasks.filter(task => {
        // Tab Filtering
        let tabMatch = true;
        const currentInternalTab = internalTabs[tabs.indexOf(activeTab)];
        if (currentInternalTab !== 'All') {
            tabMatch = task.status === currentInternalTab;
        }

        // Search
        const searchMatch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            task.project.toLowerCase().includes(searchQuery.toLowerCase());

        // Status Dropdown
        const statusMatch = statusFilter === 'Status' ? true : task.status.toLowerCase() === statusFilter.toLowerCase();

        // Priority
        const priorityMatch = priorityFilter === 'Priority' ? true : task.priority.toLowerCase() === priorityFilter.toLowerCase();

        return tabMatch && searchMatch && statusMatch && priorityMatch;
    });

    const columns = [
        { id: 'TO DO', title: 'To Do', count: tasks.filter(t => t.status === 'TO DO').length, icon: '📋' },
        { id: 'IN PROGRESS', title: 'In Progress', count: tasks.filter(t => t.status === 'IN PROGRESS').length, icon: '⏱️' },
        { id: 'REVIEW', title: 'Review', count: tasks.filter(t => t.status === 'REVIEW').length, icon: '💬' },
        { id: 'COMPLETED', title: 'Completed', count: tasks.filter(t => t.status === 'COMPLETED').length, icon: '✓' }
    ];

    return (
        <div className="tasks-board-container">
            {/* Top Controls */}
            <div className="tasks-controls-bar">
                <div className="tasks-tabs">
                    {tabs.map((tab, i) => (
                        <button
                            key={tab}
                            className={`task-tab ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab} <span className="tab-count">({getTabCount(i)})</span>
                        </button>
                    ))}
                </div>

                <div className="tasks-filters">
                    <div className="search-box">
                        <Search size={16} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search task..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="filter-dropdown-wrapper" ref={statusRef}>
                        <button className="filter-btn" onClick={() => setIsStatusOpen(!isStatusOpen)}>
                            <span className="filter-icon">Y</span> {statusFilter === 'Status' ? 'Status' : statusFilter} <ChevronDown size={14} />
                        </button>
                        {isStatusOpen && (
                            <div className="filter-dropdown-menu">
                                {['Status', 'To Do', 'In Progress', 'Review', 'Completed'].map(opt => (
                                    <button
                                        key={opt}
                                        className="filter-item"
                                        onClick={() => { setStatusFilter(opt); setIsStatusOpen(false); }}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="filter-dropdown-wrapper" ref={priorityRef}>
                        <button className="filter-btn" onClick={() => setIsPriorityOpen(!isPriorityOpen)}>
                            {priorityFilter === 'Priority' ? 'Priority' : priorityFilter} <ChevronDown size={14} />
                        </button>
                        {isPriorityOpen && (
                            <div className="filter-dropdown-menu">
                                {['Priority', 'Urgent', 'Internal'].map(opt => (
                                    <button
                                        key={opt}
                                        className="filter-item"
                                        onClick={() => { setPriorityFilter(opt); setIsPriorityOpen(false); }}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <button className="add-task-btn" onClick={() => setIsAddModalOpen(true)}>
                        <Plus size={16} /> Add task
                    </button>
                </div>
            </div>

            {/* Kanban Columns */}
            <div className="kanban-board">
                {columns.map(column => (
                    <div key={column.id} className="kanban-column">
                        <div className="column-header">
                            <div className="column-title-wrap">
                                <span className="column-icon">{column.icon}</span>
                                <h3>{column.title}</h3>
                                <span className="column-count">{column.count < 10 ? `0${column.count}` : column.count}</span>
                            </div>
                        </div>
                        <div className="column-tasks">
                            {filteredTasks
                                .filter(task => task.status === column.id)
                                .map(task => (
                                    <TaskCard key={task.id} task={task} />
                                ))
                            }
                        </div>
                    </div>
                ))}
            </div>
            {/* Add Task Modal */}
            {isAddModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>Add New Task</h2>
                            <button className="close-modal-btn" onClick={() => setIsAddModalOpen(false)}>✕</button>
                        </div>
                        <form className="add-task-form" onSubmit={handleAddTask}>
                            <div className="form-group">
                                <label>Task Title</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Design Landing Page"
                                    value={newTask.title}
                                    onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    rows={3}
                                    placeholder="Task details..."
                                    value={newTask.desc}
                                    onChange={e => setNewTask({ ...newTask, desc: e.target.value })}
                                />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Project</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Website Overhaul"
                                        value={newTask.project}
                                        onChange={e => setNewTask({ ...newTask, project: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Status</label>
                                    <select
                                        value={newTask.status}
                                        onChange={e => setNewTask({ ...newTask, status: e.target.value })}
                                    >
                                        <option value="TO DO">To Do</option>
                                        <option value="IN PROGRESS">In Progress</option>
                                        <option value="REVIEW">Review</option>
                                        <option value="COMPLETED">Completed</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Priority</label>
                                <select
                                    value={newTask.priority}
                                    onChange={e => setNewTask({ ...newTask, priority: e.target.value })}
                                >
                                    <option value="NORMAL">Normal</option>
                                    <option value="PRIORITY">Priority</option>
                                    <option value="URGENT">Urgent</option>
                                    <option value="INTERNAL">Internal</option>
                                </select>
                            </div>
                            <div className="form-actions">
                                <button type="button" className="cancel-btn" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
                                <button type="submit" className="submit-btn">Create Task</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TasksBoard;
