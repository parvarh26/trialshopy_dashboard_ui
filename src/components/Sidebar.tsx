import {
    LayoutDashboard,
    GitMerge,
    Users,
    FolderOpen,
    ListTodo,
    MessageSquare,
    FileText,
    Calendar,
    Lightbulb,
    PanelLeftClose
} from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
    activePage: string;
    onNavigate: (page: string) => void;
}

const Sidebar = ({ activePage, onNavigate }: SidebarProps) => {
    return (
        <div className="sidebar">
            <div className="logo-container">
                <div className="logo">
                    <span className="logo-icon"><Lightbulb size={24} color="#f97316" /></span>
                </div>
                <button className="collapse-btn"><PanelLeftClose size={20} /></button>
            </div>

            <div className="menu-group">
                <div className="menu-title">MAIN MENU</div>
                <ul className="menu-list">
                    <li className="menu-item"><span className="icon"><LayoutDashboard size={18} /></span> Dashboard</li>
                    <li className="menu-item"><span className="icon"><GitMerge size={18} /></span> IFV Pipeline</li>
                    <li
                        className={`menu-item ${activePage === 'clients' ? 'active' : ''}`}
                        onClick={() => onNavigate('clients')}
                    >
                        <span className="icon"><Users size={18} /></span> Clients
                    </li>
                    <li
                        className={`menu-item ${activePage === 'projects' ? 'active' : ''}`}
                        onClick={() => onNavigate('projects')}
                    >
                        <span className="icon"><FolderOpen size={18} /></span> Projects
                    </li>
                    <li className="menu-item"><span className="icon"><ListTodo size={18} /></span> Tasks</li>
                    <li className="menu-item"><span className="icon"><MessageSquare size={18} /></span> Inbox</li>
                    <li className="menu-item"><span className="icon"><FileText size={18} /></span> Documents</li>
                    <li className="menu-item"><span className="icon"><Calendar size={18} /></span> Meetings</li>
                </ul>
            </div>
        </div>
    );
};

export default Sidebar;
