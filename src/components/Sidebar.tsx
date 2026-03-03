"use client";

import {
    LayoutDashboard,
    GitMerge,
    Users,
    FolderOpen,
    ListTodo,
    MessageSquare,
    FileText,
    Settings,
    Lightbulb,
    PanelLeftClose,
    Calendar
} from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import './Sidebar.css';

const Sidebar = () => {
    const pathname = usePathname() || '/';
    const router = useRouter();

    return (
        <div className="sidebar">
            <div className="logo-container">
                <div className="logo">
                    <span className="logo-icon"><Lightbulb size={24} color="#FEC365" /></span>
                </div>
                <button className="collapse-btn"><PanelLeftClose size={20} /></button>
            </div>

            <div className="menu-group">
                <div className="menu-title">MAIN MENU</div>
                <ul className="menu-list">
                    <li
                        className={`menu-item ${(pathname === '/' || pathname === '/dashboard') ? 'active' : ''}`}
                        onClick={() => router.push('/')}
                        style={{ cursor: 'pointer' }}
                    >
                        <span className="icon"><LayoutDashboard size={18} /></span> Dashboard
                    </li>
                    <li
                        className={`menu-item ${pathname.includes('ifv-pipeline') ? 'active' : ''}`}
                        onClick={() => router.push('/ifv-pipeline')}
                        style={{ cursor: 'pointer' }}
                    >
                        <span className="icon"><GitMerge size={18} /></span> IFV Pipeline
                    </li>
                    <li
                        className={`menu-item ${pathname.includes('clients') ? 'active' : ''}`}
                        onClick={() => router.push('/clients')}
                        style={{ cursor: 'pointer' }}
                    >
                        <span className="icon"><Users size={18} /></span> Clients
                    </li>
                    <li
                        className={`menu-item ${pathname.includes('projects') ? 'active' : ''}`}
                        onClick={() => router.push('/projects')}
                        style={{ cursor: 'pointer' }}
                    >
                        <span className="icon"><FolderOpen size={18} /></span> Projects
                    </li>
                    <li
                        className={`menu-item ${pathname.includes('tasks') ? 'active' : ''}`}
                        onClick={() => router.push('/tasks')}
                        style={{ cursor: 'pointer' }}
                    >
                        <span className="icon"><ListTodo size={18} /></span> Tasks
                    </li>
                    <li
                        className={`menu-item ${pathname.includes('inbox') ? 'active' : ''}`}
                        onClick={() => router.push('/inbox')}
                        style={{ cursor: 'pointer' }}
                    >
                        <span className="icon"><MessageSquare size={18} /></span> Inbox
                    </li>
                    <li
                        className={`menu-item ${pathname.includes('documents') ? 'active' : ''}`}
                        onClick={() => router.push('/documents')}
                        style={{ cursor: 'pointer' }}
                    >
                        <span className="icon"><FileText size={18} /></span> Documents
                    </li>
                    <li
                        className={`menu-item ${pathname.includes('meetings') ? 'active' : ''}`}
                        onClick={() => router.push('/meetings')}
                        style={{ cursor: 'pointer' }}
                    >
                        <span className="icon"><Calendar size={18} /></span> Meetings
                    </li>
                    <li
                        className={`menu-item ${pathname.includes('settings') ? 'active' : ''}`}
                        onClick={() => router.push('/settings')}
                        style={{ cursor: 'pointer' }}
                    >
                        <span className="icon"><Settings size={18} /></span> Settings
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Sidebar;
