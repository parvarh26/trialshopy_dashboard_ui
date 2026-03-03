"use client";

import { useState, useRef, useEffect } from 'react';
import { Bell, ChevronDown } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import './Header.css';

const Header = () => {
    const pathname = usePathname() || '/';
    const router = useRouter();
    const isClients = pathname.includes('clients');
    const isProfile = pathname.includes('profile');
    const isSettings = pathname.includes('settings');
    const isNotifications = pathname.includes('notifications');
    const isTasks = pathname.includes('tasks');
    const isInbox = pathname.includes('inbox');
    const isDocuments = pathname.includes('documents');
    const isIFV = pathname.includes('ifv-pipeline');
    const isMeetings = pathname.includes('meetings');

    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const notifRef = useRef<HTMLDivElement>(null);
    const profileRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
                setIsNotifOpen(false);
            }
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header className="header">
            <div className="header-left">
                {isProfile ? (
                    <>
                        <h1 className="page-title">My Profile</h1>
                        <p className="page-subtitle">View and manage your professional profile</p>
                    </>
                ) : isSettings ? (
                    <>
                        <h1 className="page-title">Settings</h1>
                        <p className="page-subtitle">Manage your account and application preferences</p>
                    </>
                ) : isNotifications ? (
                    <>
                        <h1 className="page-title">Notifications</h1>
                        <p className="page-subtitle">Stay updated with your activities</p>
                    </>
                ) : isClients ? (
                    <>
                        <h1 className="page-title">Clients</h1>
                        <p className="page-subtitle">Manage your client relationships</p>
                    </>
                ) : isTasks ? (
                    <>
                        <h1 className="page-title">Tasks</h1>
                        <p className="page-subtitle">Manage and track all your tasks</p>
                    </>
                ) : isInbox ? (
                    <>
                        <h1 className="page-title">Inbox</h1>
                        <p className="page-subtitle">Send, receive messages and collaborate</p>
                    </>
                ) : isDocuments ? (
                    <>
                        <h1 className="page-title">Documents</h1>
                        <p className="page-subtitle">Manage and share documents with clients</p>
                    </>
                ) : isIFV ? (
                    <>
                        <h1 className="page-title">IFV Pipeline</h1>
                        <p className="page-subtitle">Innovator Founder Visa - Client Workflow Tracker</p>
                    </>
                ) : isMeetings ? (
                    <>
                        <h1 className="page-title">Meetings</h1>
                        <p className="page-subtitle">Schedule and manage your meetings</p>
                    </>
                ) : (
                    <>
                        <h1 className="page-title">Dashboard</h1>
                        <p className="page-subtitle">Welcome Back, Diwanshu</p>
                    </>
                )}
            </div>
            <div className="header-right">
                <div className="header-dropdown-wrapper" ref={notifRef}>
                    <button className="notification-btn" onClick={() => setIsNotifOpen(!isNotifOpen)}>
                        <span className="icon"><Bell size={20} strokeWidth={1.5} /></span>
                    </button>
                    {isNotifOpen && (
                        <div className="header-dropdown notif-dropdown">
                            <div className="notif-dropdown-header">
                                <h3>Notifications</h3>
                                <span className="notif-badge">2 New</span>
                            </div>
                            <div className="notif-dropdown-list">
                                <div className="notif-item">
                                    <span className="notif-dot" style={{ backgroundColor: '#ef4444' }}></span>
                                    <div className="notif-content">
                                        <h4>Rajesh Patel</h4>
                                        <p>Stage 6: Business Plan & Financial Plan</p>
                                    </div>
                                </div>
                                <div className="notif-item">
                                    <span className="notif-dot" style={{ backgroundColor: '#f59e0b' }}></span>
                                    <div className="notif-content">
                                        <h4>Meeting in 1 hour</h4>
                                        <p>Website Progress Review with TechCorp</p>
                                    </div>
                                </div>
                                <div className="notif-item">
                                    <span className="notif-dot" style={{ backgroundColor: '#3b82f6' }}></span>
                                    <div className="notif-content">
                                        <h4>New document shared</h4>
                                        <p>Global Finance shared updated requirements</p>
                                    </div>
                                </div>
                                <div className="notif-item">
                                    <span className="notif-dot" style={{ backgroundColor: '#10b981' }}></span>
                                    <div className="notif-content">
                                        <h4>Project milestone reached</h4>
                                        <p>E-Learning platform reached 85% completion</p>
                                    </div>
                                </div>
                            </div>
                            <div className="notif-dropdown-footer" onClick={() => { setIsNotifOpen(false); router.push('/notifications'); }}>
                                View all notifications
                            </div>
                        </div>
                    )}
                </div>

                <div className="header-dropdown-wrapper" ref={profileRef}>
                    <div className="user-profile" onClick={() => setIsProfileOpen(!isProfileOpen)}>
                        <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="avatar" />
                        <div className="user-info">
                            <span className="user-name">Diwanshu</span>
                            <span className="user-role">Project Manager</span>
                        </div>
                        <span className="dropdown-icon"><ChevronDown size={14} /></span>
                    </div>
                    {isProfileOpen && (
                        <div className="header-dropdown profile-dropdown">
                            <div className="profile-dropdown-label">My Account</div>
                            <button className="profile-dropdown-item" onClick={() => { setIsProfileOpen(false); router.push('/profile'); }}>Profile</button>
                            <button className="profile-dropdown-item" onClick={() => { setIsProfileOpen(false); router.push('/settings'); }}>Setting</button>
                            <button className="profile-dropdown-item" onClick={() => setIsProfileOpen(false)}>Help & Support</button>
                            <button className="profile-dropdown-item logout-option" onClick={() => setIsProfileOpen(false)}>Log out</button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
