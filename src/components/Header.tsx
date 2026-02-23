import { Bell, ChevronDown } from 'lucide-react';
import './Header.css';

interface HeaderProps {
    activePage: string;
}

const Header = ({ activePage }: HeaderProps) => {
    return (
        <header className="header">
            <div className="header-left">
                {activePage === 'projects' ? (
                    <>
                        <h1 className="page-title">Projects</h1>
                        <p className="page-subtitle">Track and manage all your projects</p>
                    </>
                ) : (
                    <>
                        <h1 className="page-title">Clients</h1>
                        <p className="page-subtitle">Manage your client relationships</p>
                    </>
                )}
            </div>
            <div className="header-right">
                <button className="notification-btn">
                    <span className="icon"><Bell size={20} strokeWidth={1.5} /></span>
                </button>
                <div className="user-profile">
                    <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="avatar" />
                    <div className="user-info">
                        <span className="user-name">Diwanshu</span>
                        <span className="user-role">Project Manager</span>
                    </div>
                    <span className="dropdown-icon"><ChevronDown size={14} /></span>
                </div>
            </div>
        </header>
    );
};

export default Header;
