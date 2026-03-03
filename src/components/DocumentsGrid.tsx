"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Search, MoreHorizontal, LayoutGrid, List, Filter, Plus, FileText, Download, Share2, Edit2, Trash2 } from 'lucide-react';
import './DocumentsGrid.css';

// Mock Data
const INITIAL_DOCS = [
    { id: 1, name: 'TechCorp_Website_Requirements.pdf', size: '2.3 MB', date: 'Jan 10, 2025', type: 'PDF', category: 'projects' },
    { id: 2, name: 'Acme_API_Integration_Specs.pdf', size: '1.8 MB', date: 'Jan 15, 2025', type: 'PDF', category: 'projects' },
    { id: 3, name: 'Globex_Design_System_v2.pdf', size: '4.5 MB', date: 'Feb 02, 2025', type: 'PDF', category: 'projects' },
    { id: 4, name: 'Initech_Database_Schema.pdf', size: '1.2 MB', date: 'Feb 10, 2025', type: 'PDF', category: 'projects' },
    { id: 5, name: 'Soylent_Mobile_App_Wireframes.pdf', size: '8.4 MB', date: 'Feb 18, 2025', type: 'PDF', category: 'projects' },
    { id: 6, name: 'Umbrella_Corp_Security_Audit.pdf', size: '3.1 MB', date: 'Feb 20, 2025', type: 'PDF', category: 'projects' },
    { id: 7, name: 'Q1_2025_Financial_Report.pdf', size: '5.2 MB', date: 'Jan 05, 2025', type: 'PDF', category: 'important' },
    { id: 8, name: 'Employee_Handbook_2025.pdf', size: '12.0 MB', date: 'Jan 01, 2025', type: 'PDF', category: 'important' },
    { id: 9, name: 'Weekly_Meeting_Notes_Feb.pdf', size: '0.8 MB', date: 'Feb 25, 2025', type: 'PDF', category: 'general' },
    { id: 10, name: 'Onboarding_Checklist.pdf', size: '0.5 MB', date: 'Jan 12, 2025', type: 'PDF', category: 'general' },
    { id: 11, name: 'Brand_Guidelines_Draft.pdf', size: '4.2 MB', date: 'Feb 14, 2025', type: 'PDF', category: 'general' },
    { id: 12, name: 'Office_Layout_Plan.pdf', size: '1.9 MB', date: 'Jan 22, 2025', type: 'PDF', category: 'general' },
    { id: 13, name: 'Software_Licenses.pdf', size: '2.7 MB', date: 'Feb 05, 2025', type: 'PDF', category: 'general' },
    { id: 14, name: 'Marketing_Campaign_Ideas.pdf', size: '1.4 MB', date: 'Feb 08, 2025', type: 'PDF', category: 'general' },
    { id: 15, name: 'Client_Feedback_Summary.pdf', size: '0.9 MB', date: 'Feb 22, 2025', type: 'PDF', category: 'general' },
    { id: 16, name: 'Q2_Roadmap_Draft.pdf', size: '1.1 MB', date: 'Feb 26, 2025', type: 'PDF', category: 'general' }
];

const DocumentCard = ({ doc, onDelete }: { doc: any, onDelete: (id: number) => void }) => {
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

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsMenuOpen(false);
        onDelete(doc.id);
    };

    return (
        <div className="doc-card">
            <div className="doc-card-header">
                <div className="doc-icon-wrapper">
                    <div className="doc-file-icon">
                        <FileText size={24} color="#94a3b8" />
                        <span className="doc-type-badge">{doc.type}</span>
                    </div>
                </div>
                <div className="more-menu-wrapper" ref={menuRef}>
                    <button className="more-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        <MoreHorizontal size={18} />
                    </button>
                    {isMenuOpen && (
                        <div className="doc-dropdown-menu">
                            <button className="dropdown-item" onClick={() => setIsMenuOpen(false)}>
                                <span className="dd-icon"><Download size={14} /></span> Download
                            </button>
                            <button className="dropdown-item" onClick={() => setIsMenuOpen(false)}>
                                <span className="dd-icon"><Share2 size={14} /></span> Share
                            </button>
                            <button className="dropdown-item" onClick={() => setIsMenuOpen(false)}>
                                <span className="dd-icon"><Edit2 size={14} /></span> Rename
                            </button>
                            <button className="dropdown-item delete-option" onClick={handleDelete}>
                                <span className="dd-icon"><Trash2 size={14} /></span> Delete
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <div className="doc-card-body">
                <h4 className="doc-title" title={doc.name}>{doc.name}</h4>
                <div className="doc-meta">
                    <span className="doc-size">{doc.size}</span>
                    <span className="doc-date">{doc.date}</span>
                </div>
            </div>
        </div>
    );
};

const DocumentsGrid = () => {
    const [docs, setDocs] = useState(INITIAL_DOCS);
    const [activeTab, setActiveTab] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const tabs = ['All', 'Projects based', 'Important'];

    const getTabCount = (index: number) => {
        if (index === 0) return docs.length;
        if (index === 1) return docs.filter(d => d.category === 'projects').length;
        if (index === 2) return docs.filter(d => d.category === 'important').length;
        return 0;
    };

    const handleDeleteDoc = (id: number) => {
        setDocs(docs.filter(d => d.id !== id));
    };

    const handleUpload = () => {
        const newDoc = {
            id: docs.length ? Math.max(...docs.map(d => d.id)) + 1 : 1,
            name: `New_Document_${Math.floor(Math.random() * 100)}.pdf`,
            size: '1.5 MB',
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            type: 'PDF',
            category: 'general'
        };
        setDocs([newDoc, ...docs]);
    };

    const filteredDocs = docs.filter(doc => {
        const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesTab =
            activeTab === 'All' ||
            (activeTab === 'Projects based' && doc.category === 'projects') ||
            (activeTab === 'Important' && doc.category === 'important');
        return matchesSearch && matchesTab;
    });

    return (
        <div className="documents-container">
            {/* Control Bar Header */}
            <div className="docs-controls-bar">
                <div className="docs-tabs">
                    {tabs.map((tab, i) => (
                        <button
                            key={tab}
                            className={`doc-tab ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab} <span className="tab-count">({getTabCount(i)})</span>
                        </button>
                    ))}
                </div>

                <div className="docs-filters-actions">
                    <div className="search-box">
                        <Search size={16} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search document..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="view-mode-toggle">
                        <button
                            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                            onClick={() => setViewMode('grid')}
                            title="Grid View"
                        >
                            <LayoutGrid size={16} />
                        </button>
                        <button
                            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                            onClick={() => setViewMode('list')}
                            title="List View"
                        >
                            <List size={16} />
                        </button>
                    </div>

                    <button className="filter-btn-neutral">
                        <Filter size={14} /> Filter
                    </button>

                    <button className="upload-btn" onClick={handleUpload}>
                        <Plus size={16} /> Upload
                    </button>
                </div>
            </div>

            {/* Documents Presentation Area */}
            <div className={`docs-display-area ${viewMode}`}>
                {filteredDocs.length > 0 ? (
                    filteredDocs.map(doc => (
                        <DocumentCard key={doc.id} doc={doc} onDelete={handleDeleteDoc} />
                    ))
                ) : (
                    <div className="no-docs-found">
                        <p>No documents found matching "{searchQuery}"</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DocumentsGrid;
