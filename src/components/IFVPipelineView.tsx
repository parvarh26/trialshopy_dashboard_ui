"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Search, Filter, MoreHorizontal, Phone, Mail, Calendar, User, CheckCircle2, ChevronDown, Check, Send, Paperclip, Smile, Image as ImageIcon, X, FileText } from 'lucide-react';
import './IFVPipelineView.css';

// Mock Data
const PIPELINE_DATA = [
    {
        id: 1,
        title: 'Project Doughnut Dungeon',
        email: 'contact@techcorp.com',
        phone: '+44 20 7123 4567',
        status: 'ONGOING',
        progress: 76,
        assignee: 'Michael Chen',
        designation: 'Mobile App Development',
        priority: 'HIGH PRIORITY',
        isActive: true,
        startDate: 'Oct 1, 2024',
        sales: 'Diwanshu',
        writer: 'Writer A',
        quickNote: 'Fintech background. Near submission stage.',
        stages: [
            { id: '00', title: 'Onboarding', status: 'completed', assignee: null, type: 'basic', team: 'Sales Team', completedOn: 'Oct 02, 2024' },
            { id: '01', title: 'Intro Call', status: 'completed', assignee: { initials: 'MC', name: 'Michael Chen' }, desc: 'Blockchain-Based Cross-Border Payment Platform', badge: 'ACTIVE', progress: 76, type: 'detailed', team: 'Sales Team', completedOn: 'Oct 05, 2024' },
            { id: '02', title: 'Pre-Idea Meeting', status: 'completed', assignee: null, type: 'basic', team: 'Sales Team', completedOn: 'Oct 10, 2024' },
            { id: '03', title: 'Idea Creation', status: 'completed', assignee: null, type: 'basic', team: 'Writer', completedOn: 'Oct 15, 2024' },
            { id: '04', title: 'Idea Final', status: 'pending', assignee: null, type: 'basic', team: 'Writer', completedOn: null },
            { id: '05', title: 'Novelty', status: 'pending', assignee: null, type: 'basic', team: 'Writer', completedOn: null },
            { id: '06', title: 'BP & FP', status: 'pending', assignee: null, type: 'basic', team: 'Writer', completedOn: null },
            { id: '07', title: 'LOI & Pitch', status: 'pending', assignee: null, type: 'basic', team: 'Writer', completedOn: null },
            { id: '08', title: 'CV & Web', status: 'pending', assignee: null, type: 'basic', team: 'Writer', completedOn: null },
            { id: '09', title: 'Review', status: 'pending', assignee: null, type: 'basic', team: 'Writer', completedOn: null },
            { id: '10', title: 'Bank Stmt', status: 'pending', assignee: null, type: 'basic', team: 'Writer', completedOn: null }
        ]
    }
];
// Duplicate for display
PIPELINE_DATA.push({ ...PIPELINE_DATA[0], id: 2 });

const INITIAL_MESSAGES = [
    { id: 1, sender: 'Michael Chen', text: 'Hi, I just created a business plan draft. Can you help me review it?', time: '10:00 AM', isMe: false, avatar: 'https://i.pravatar.cc/150?img=12' },
    { id: 2, sender: 'Me', text: 'Yes ✅', time: '10:05 AM', isMe: true }
];

const ScrollableStages = ({ stages }: { stages: typeof PIPELINE_DATA[0]['stages'] }) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [thumbStyle, setThumbStyle] = useState({ width: '100%', left: '0%' });
    const isDragging = useRef(false);
    const startX = useRef(0);
    const startScrollLeft = useRef(0);

    const updateScrollbar = () => {
        if (!scrollRef.current) return;
        const { scrollWidth, clientWidth, scrollLeft } = scrollRef.current;
        if (scrollWidth <= clientWidth) {
            setThumbStyle({ width: '100%', left: '0%' });
            return;
        }
        const widthPercent = (clientWidth / scrollWidth) * 100;
        const scrollPercent = (scrollLeft / (scrollWidth - clientWidth)) * (100 - widthPercent);
        setThumbStyle({ width: `${widthPercent}%`, left: `${scrollPercent}%` });
    };

    useEffect(() => {
        updateScrollbar();
        window.addEventListener('resize', updateScrollbar);
        return () => window.removeEventListener('resize', updateScrollbar);
    }, [stages]);

    const handleScroll = () => {
        if (!isDragging.current) updateScrollbar();
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        e.preventDefault();
        isDragging.current = true;
        startX.current = e.clientX;
        if (scrollRef.current) {
            startScrollLeft.current = scrollRef.current.scrollLeft;
        }
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (!isDragging.current || !scrollRef.current || !trackRef.current) return;
        const deltaX = e.clientX - startX.current;

        const { scrollWidth, clientWidth } = scrollRef.current;
        const trackWidth = trackRef.current.clientWidth;
        const thumbWidth = trackWidth * (clientWidth / scrollWidth);
        const scrollDragRatio = (scrollWidth - clientWidth) / (trackWidth - thumbWidth);

        scrollRef.current.scrollLeft = startScrollLeft.current + (deltaX * scrollDragRatio);
        updateScrollbar();
    };

    const handleMouseUp = () => {
        isDragging.current = false;
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
    };

    const scrollByAmount = (amount: number) => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
        }
    };

    return (
        <div className="track-stages-container">
            <div className="stages-scroll-view no-scrollbar" ref={scrollRef} onScroll={handleScroll}>
                {stages.map((stage, idx) => (
                    <div key={stage.id} className="stage-card">
                        <div className="stage-card-header">
                            <div className="stage-icon-title">
                                <span className="stage-icon">
                                    {idx === 0 && '🚀'}
                                    {idx === 1 && '📞'}
                                    {idx === 2 && '💡'}
                                    {idx === 3 && '🧠'}
                                    {idx === 4 && '📑'}
                                    {idx > 4 && '📄'}
                                </span>
                                <div className="stage-title-col">
                                    <span className="stage-num">STAGE {stage.id}</span>
                                    <h4>{stage.title}</h4>
                                </div>
                            </div>
                            <span className="stage-badge">01</span>
                        </div>

                        {stage.type === 'detailed' && (
                            <div className="stage-card-body">
                                <div className="assignee-row">
                                    <div className="assignee-avatar">{stage.assignee?.initials}</div>
                                    <span className="assignee-name">{stage.assignee?.name}</span>
                                </div>
                                <p className="stage-desc">{stage.desc}</p>
                                <div className="stage-footer">
                                    <span className="tag-active">{stage.badge}</span>
                                    <span className="stage-progress-text">{stage.progress}%</span>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="custom-scroll-controls">
                <button className="scroll-arrow" onClick={() => scrollByAmount(-200)}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="15,18 9,12 15,6" /></svg>
                </button>
                <div className="custom-scroll-track" ref={trackRef}>
                    <div
                        className="custom-scroll-thumb"
                        style={thumbStyle}
                        onMouseDown={handleMouseDown}
                    />
                </div>
                <button className="scroll-arrow" onClick={() => scrollByAmount(200)}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="9,18 15,12 9,6" /></svg>
                </button>
            </div>
        </div>
    );
};

const IFVPipelineView = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState<'pipeline' | 'list'>('pipeline');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState<typeof PIPELINE_DATA[0] | null>(null);

    // Chat State
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Track Menus
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenuId(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleOpenModal = (project: typeof PIPELINE_DATA[0]) => {
        setSelectedProject(project);
        setIsModalOpen(true);
        setOpenMenuId(null); // Close menu
    };

    const handleSendMessage = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!newMessage.trim()) return;

        setMessages([...messages, {
            id: messages.length + 1,
            sender: 'Me',
            text: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isMe: true
        }]);
        setNewMessage('');
    };

    return (
        <div className="ifv-container">
            {/* Top Stats Cards */}
            <div className="ifv-stats-row">
                <div className="ifv-stat-card">
                    <span className="stat-label">Total IFV Clients</span>
                    <span className="stat-value">05</span>
                </div>
                <div className="ifv-stat-card">
                    <span className="stat-label">In Progress</span>
                    <span className="stat-value">04</span>
                </div>
                <div className="ifv-stat-card">
                    <span className="stat-label">Near Completion</span>
                    <span className="stat-value">02</span>
                </div>
                <div className="ifv-stat-card">
                    <span className="stat-label">High Priority</span>
                    <span className="stat-value">03</span>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="ifv-filters-bar">
                <div className="search-box">
                    <Search size={16} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search task..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="filter-dropdown">
                    <Filter size={16} /> All Stages <ChevronDown size={14} />
                </div>

                <div className="filter-dropdown">
                    Priority <ChevronDown size={14} />
                </div>

                <div className="view-mode-toggle">
                    <button
                        className={`view-btn text-btn ${viewMode === 'pipeline' ? 'active' : ''}`}
                        onClick={() => setViewMode('pipeline')}
                    >
                        Pipeline View
                    </button>
                    <button
                        className={`view-btn text-btn ${viewMode === 'list' ? 'active' : ''}`}
                        onClick={() => setViewMode('list')}
                    >
                        List View
                    </button>
                </div>
            </div>

            {/* Project Tracks */}
            <div className="ifv-projects-list">
                {PIPELINE_DATA.map(project => (
                    <div key={project.id} className="ifv-project-track">
                        {/* Track Header */}
                        <div className="track-header">
                            <div className="track-identity">
                                <div className="project-icon">b</div>
                                <h3>{project.title}</h3>
                            </div>

                            <div className="track-info">
                                <a href={`mailto:${project.email}`} className="info-item email-link"><Mail size={14} /> {project.email}</a>
                                <span className="info-item"><Phone size={14} /> {project.phone}</span>
                            </div>

                            <div className="track-status">
                                <span className="status-label">Status :</span>
                                <span className="status-badge">{project.status}</span>
                            </div>

                            <div className="track-progress-wrapper">
                                <div className="progress-bar-container">
                                    <div className="progress-bar-fill" style={{ width: `${project.progress}%` }}></div>
                                </div>
                                <span className="progress-text">{project.progress}%</span>
                            </div>

                            <div className="track-actions" ref={openMenuId === project.id ? menuRef : null}>
                                <button className="more-btn" onClick={() => setOpenMenuId(openMenuId === project.id ? null : project.id)}>
                                    <MoreHorizontal size={20} />
                                </button>
                                {openMenuId === project.id && (
                                    <div className="doc-dropdown-menu">
                                        <button className="dropdown-item" onClick={() => handleOpenModal(project)}>
                                            Open Details
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Stages Scroll Container */}
                        <ScrollableStages stages={project.stages} />
                    </div>
                ))}
            </div>

            {/* Project Details Modal */}
            {isModalOpen && selectedProject && (
                <div className="ifv-modal-overlay">
                    <div className="ifv-modal-content">
                        {/* Close Button Top Right Floating */}
                        <button className="modal-close-float" onClick={() => setIsModalOpen(false)}>
                            <X size={16} />
                        </button>

                        {/* Modal Header */}
                        <div className="modal-top-section">
                            <div className="assignee-header">
                                <div className="assignee-avatar large"></div>
                                <div className="assignee-info-large">
                                    <h2>Assignee : @{selectedProject.assignee}</h2>
                                    <p>Designation - {selectedProject.designation}</p>
                                    <div className="tags-row">
                                        <span className="tag-purple">{selectedProject.designation}</span>
                                        <span className="tag-red">{selectedProject.priority}</span>
                                        <span className="tag-green">ACTIVE</span>
                                    </div>
                                </div>
                            </div>

                            <div className="modal-contact-grid">
                                <a href={`mailto:${selectedProject.email}`} className="contact-item email-link"><Mail size={16} /> {selectedProject.email}</a>
                                <div className="contact-item"><Phone size={16} /> {selectedProject.phone}</div>
                                <div className="contact-item"><Calendar size={16} /> Started {selectedProject.startDate}</div>
                                <div className="contact-item"><User size={16} /> Sales : {selectedProject.sales}</div>
                                <div className="contact-item">@ UKSV</div>
                                <div className="contact-item"><FileText size={16} /> Writer: {selectedProject.writer}</div>
                            </div>

                            <div className="quick-note-box">
                                Quick Note By User : {selectedProject.quickNote}
                            </div>
                        </div>

                        {/* Modal Body Columns */}
                        <div className="modal-body-split">
                            {/* Left: Stage Progress */}
                            <div className="stage-progress-col">
                                <h3>STAGE PROGRESS</h3>
                                <div className="stepper-list">
                                    {selectedProject.stages.map((stage, idx) => (
                                        <div key={stage.id} className={`stepper-item ${stage.status}`}>
                                            <div className="stepper-icon-col">
                                                <div className="stepper-circle">
                                                    {stage.status === 'completed' && <Check size={14} />}
                                                </div>
                                                {idx < selectedProject.stages.length - 1 && <div className="stepper-line"></div>}
                                            </div>
                                            <div className={`stepper-content ${stage.title === 'Pre-Idea Meeting' ? 'active-step-card' : ''}`}> {/* Match active mockup styling temporarily */}
                                                <h4>STAGE {stage.id} : {stage.title}</h4>
                                                {stage.team && <p className="stepper-team">{stage.team.toUpperCase()} : {selectedProject.sales}</p>}
                                                {stage.completedOn && <p className="stepper-date"><CheckCircle2 size={12} /> Completed On : {stage.completedOn}</p>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right: Chats and Docs */}
                            <div className="chats-docs-col">
                                <h3>CHATS AND DOCS</h3>
                                <div className="modal-chat-container">
                                    <div className="chat-messages-area small-scroll">
                                        {messages.map(msg => (
                                            <div key={msg.id} className={`message-wrapper ${msg.isMe ? 'message-mine' : 'message-theirs'}`}>
                                                {!msg.isMe && (
                                                    <img src={msg.avatar || 'https://i.pravatar.cc/150'} alt="avatar" className="chat-avatar small" />
                                                )}
                                                <div className="message-bubble">
                                                    <p>{msg.text}</p>
                                                </div>
                                            </div>
                                        ))}
                                        <div ref={messagesEndRef} />
                                    </div>
                                    <div className="chat-input-area compact">
                                        <form className="chat-input-form" onSubmit={handleSendMessage}>
                                            <input
                                                type="text"
                                                placeholder="Type your message..."
                                                value={newMessage}
                                                onChange={e => setNewMessage(e.target.value)}
                                            />
                                            <div className="input-actions-group">
                                                <button type="button" className="input-icon-btn"><Smile size={18} /></button>
                                                <button type="button" className="input-icon-btn"><ImageIcon size={18} /></button>
                                                <button type="button" className="input-icon-btn"><Paperclip size={18} /></button>
                                                <button type="submit" className="send-btn compact-send icon-only" disabled={!newMessage.trim()}>
                                                    <Send size={16} />
                                                </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default IFVPipelineView;
