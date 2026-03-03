"use client";

import { useState, useRef, useEffect } from 'react';
import { Search, ArrowUpDown, Filter, Plus } from 'lucide-react';
import './ProjectsGrid.css';
import ProjectCard from './ProjectCard';

const PROJECTS = [
    {
        id: 1,
        title: 'Project Doughnut Dungeon',
        status: 'COMPLETED' as const,
        client: 'Monsters, Inc',
        founderType: 'Solo / dual founder',
        progress: 100,
        started: '31 January 2026',
        deadline: '28 February 2026',
        tasks: 56
    },
    {
        id: 2,
        title: 'Project Doughnut Dungeon',
        status: 'INACTIVE' as const,
        client: 'Monsters, Inc',
        budget: 56789.00,
        progress: 76,
        started: '31 January 2026',
        deadline: '28 February 2026',
        tasks: 112
    },
    {
        id: 3,
        title: 'Project Doughnut Dungeon',
        status: 'ONGOING' as const,
        client: 'Monsters, Inc',
        budget: 56789.00,
        progress: 45,
        started: '31 January 2026',
        deadline: '28 February 2026',
        tasks: 56
    },
    {
        id: 4,
        title: 'Project Doughnut Dungeon',
        status: 'COMPLETED' as const,
        client: 'Monsters, Inc',
        founderType: 'Solo / dual founder',
        progress: 100,
        started: '31 January 2026',
        deadline: '28 February 2026',
        tasks: 56
    },
    {
        id: 5,
        title: 'Project Doughnut Dungeon',
        status: 'CANCELLED' as const,
        client: 'Monsters, Inc',
        budget: 56789.00,
        progress: 40,
        started: '31 January 2026',
        deadline: '28 February 2026',
        tasks: 112
    },
    {
        id: 6,
        title: 'Project Doughnut Dungeon',
        status: 'ONGOING' as const,
        client: 'Monsters, Inc',
        budget: 56789.00,
        progress: 82,
        started: '31 January 2026',
        deadline: '28 February 2026',
        tasks: 56
    }
];

const ProjectsGrid = () => {
    const [activeTab, setActiveTab] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddDropdownOpen, setIsAddDropdownOpen] = useState(false);

    // Set up click outside for Add new project dropdown
    const addDropdownRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (addDropdownRef.current && !addDropdownRef.current.contains(event.target as Node)) {
                setIsAddDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredProjects = PROJECTS.filter(project => {
        // Tab filtering
        let tabMatch = true;
        if (activeTab === 'Ongoing') tabMatch = project.status === 'ONGOING';
        if (activeTab === 'Cancelled') tabMatch = project.status === 'CANCELLED';
        if (activeTab === 'Finished') tabMatch = project.status === 'COMPLETED';
        if (activeTab === 'Postponed') tabMatch = project.status === 'INACTIVE';

        // Search filtering
        const searchMatch = project.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.title.toLowerCase().includes(searchQuery.toLowerCase());

        return tabMatch && searchMatch;
    });

    const getTabCount = (tabName: string) => {
        if (tabName === 'All') return PROJECTS.length;
        if (tabName === 'Ongoing') return PROJECTS.filter(p => p.status === 'ONGOING').length;
        if (tabName === 'Cancelled') return PROJECTS.filter(p => p.status === 'CANCELLED').length;
        if (tabName === 'Finished') return PROJECTS.filter(p => p.status === 'COMPLETED').length;
        if (tabName === 'Postponed') return PROJECTS.filter(p => p.status === 'INACTIVE').length;
        return 0;
    };

    const tabs = ['All', 'Ongoing', 'Cancelled', 'Finished', 'Postponed'];

    return (
        <div className="projects-section">
            <div className="controls-bar">
                <div className="tabs">
                    {tabs.map(tab => (
                        <button
                            key={tab}
                            className={`tab ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab} <span className="badge">({getTabCount(tab)})</span>
                        </button>
                    ))}
                </div>

                <div className="actions">
                    <div className="search-box">
                        <span className="search-icon"><Search size={16} /></span>
                        <input
                            type="text"
                            placeholder="Search client..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <button className="action-btn" onClick={() => alert('Sort function triggered!')}>
                        <span className="icon"><ArrowUpDown size={14} /></span> Sort
                    </button>
                    <button className="action-btn" onClick={() => alert('Filter function triggered!')}>
                        <span className="icon"><Filter size={14} /></span> Filter
                    </button>
                    <div style={{ position: 'relative' }} ref={addDropdownRef}>
                        <button className="add-btn" onClick={() => setIsAddDropdownOpen(!isAddDropdownOpen)}>
                            <Plus size={16} className="add-icon" /> Add new project
                        </button>
                        {isAddDropdownOpen && (
                            <div className="card-dropdown" style={{ width: '200px' }}>
                                <button className="dropdown-item" onClick={() => setIsAddDropdownOpen(false)}>New Blank Project</button>
                                <button className="dropdown-item" onClick={() => setIsAddDropdownOpen(false)}>From Template</button>
                                <button className="dropdown-item" onClick={() => setIsAddDropdownOpen(false)}>Import from CSV</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="grid-container">
                {filteredProjects.map(project => (
                    <ProjectCard key={project.id} {...project} />
                ))}
                {filteredProjects.length === 0 && (
                    <div style={{ padding: '40px', color: 'var(--text-secondary)', gridColumn: '1 / -1', textAlign: 'center' }}>
                        No projects found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectsGrid;
