"use client";

import React, { useState, useEffect } from 'react';
import './settings.css';
import {
    Mail,
    Bell,
    Monitor,
    Smartphone,
    Shield,
    Eye,
    Globe,
    Lock,
    Command,
    Sun,
    Moon,
    Laptop,
    Calendar,
    User,
    Phone,
    Building,
    MapPin,
    Clock
} from 'lucide-react';

export default function SettingsPage() {
    const [theme, setTheme] = useState('light');
    const [activeTab, setActiveTab] = useState('Profile');

    useEffect(() => {
        const savedTheme = localStorage.getItem('dashboard-theme') || 'light';
        setTheme(savedTheme);
        document.body.setAttribute('data-theme', savedTheme);
    }, []);

    const toggleTheme = (newTheme: string) => {
        setTheme(newTheme);
        localStorage.setItem('dashboard-theme', newTheme);
        document.body.setAttribute('data-theme', newTheme);
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Saved Settings Data');
        alert('Changes saved to console!');
    };

    return (
        <div className="settings-page">
            <div className="settings-tabs-container">
                <div className="settings-tabs">
                    {['Profile', 'Notifications', 'Security', 'Appearance', 'Integrations', 'Data & Privacy'].map(tab => (
                        <button
                            key={tab}
                            className={`settings-tab ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {activeTab === 'Profile' && (
                <div className="settings-section">
                    <div className="settings-section-card">
                        <h3 className="settings-section-title">Profile Information</h3>

                        <div className="profile-info-header">
                            <div className="profile-avatar-settings"></div>
                            <form className="form-grid" style={{ flex: 1 }} onSubmit={handleSave}>
                                <div className="settings-form-group">
                                    <label>Full Name</label>
                                    <div className="settings-input-wrapper">
                                        <User size={16} className="settings-input-icon" />
                                        <input type="text" className="settings-input" defaultValue="Diwanshu Chaudhary" />
                                    </div>
                                </div>
                                <div className="settings-form-group">
                                    <label>Email</label>
                                    <div className="settings-input-wrapper">
                                        <Mail size={16} className="settings-input-icon" />
                                        <input type="email" className="settings-input" defaultValue="diwanshu@ideawarehouse.com" />
                                    </div>
                                </div>
                                <div className="settings-form-group">
                                    <label>Phone number</label>
                                    <div className="settings-input-wrapper">
                                        <Phone size={16} className="settings-input-icon" />
                                        <input type="tel" className="settings-input" defaultValue="+44 20 7123 4567" />
                                    </div>
                                </div>
                                <div className="settings-form-group">
                                    <label>Role</label>
                                    <div className="settings-input-wrapper">
                                        <Command size={16} className="settings-input-icon" />
                                        <input type="text" className="settings-input" defaultValue="Project Manager" />
                                    </div>
                                </div>
                                <div className="settings-form-group">
                                    <label>Department</label>
                                    <div className="settings-input-wrapper">
                                        <Building size={16} className="settings-input-icon" />
                                        <input type="text" className="settings-input" defaultValue="Operations" />
                                    </div>
                                </div>
                                <div className="settings-form-group">
                                    <label>Location</label>
                                    <div className="settings-input-wrapper">
                                        <MapPin size={16} className="settings-input-icon" />
                                        <input type="text" className="settings-input" defaultValue="London, UK" />
                                    </div>
                                </div>
                                <div className="settings-form-group">
                                    <label>Time Zone</label>
                                    <div className="settings-input-wrapper">
                                        <Clock size={16} className="settings-input-icon" />
                                        <input type="text" className="settings-input" defaultValue="GMT (London)" />
                                    </div>
                                </div>
                                <div className="settings-form-group" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
                                    <button type="submit" className="settings-btn-primary">Save Changes</button>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="settings-section-card">
                        <h3 className="settings-section-title">Language & Region</h3>
                        <p className="settings-section-subtitle">Set your preferred language and regional settings</p>
                        <div className="form-grid">
                            <div className="settings-form-group">
                                <label>Language</label>
                                <select className="settings-input no-icon">
                                    <option>English (UK)</option>
                                    <option>English (US)</option>
                                </select>
                            </div>
                            <div className="settings-form-group">
                                <label>Date Format</label>
                                <select className="settings-input no-icon">
                                    <option>DD/MM/YY</option>
                                    <option>MM/DD/YY</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'Notifications' && (
                <div className="settings-section">
                    <div className="settings-section-card">
                        <h3 className="settings-section-title">Email Notifications</h3>
                        <p className="settings-section-subtitle">Manage what emails you receive</p>

                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Mail size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">Daily Digest</h4>
                                    <p className="item-desc">Receive a daily summary of activity</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" defaultChecked />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Bell size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">Task Assignments</h4>
                                    <p className="item-desc">When a task is assigned to you</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" defaultChecked />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Mail size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">New Messages</h4>
                                    <p className="item-desc">When someone sends you a message</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" defaultChecked />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Calendar size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">Meeting Reminders</h4>
                                    <p className="item-desc">30 minutes before scheduled meetings</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" defaultChecked />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Globe size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">Client Updates</h4>
                                    <p className="item-desc">When client status changes</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" defaultChecked />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Shield size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">System Updates</h4>
                                    <p className="item-desc">Product updates and announcements</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" defaultChecked />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                    </div>

                    <div className="settings-section-card">
                        <h3 className="settings-section-title">Push Notifications</h3>
                        <p className="settings-section-subtitle">Browser and mobile push notification preferences</p>

                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Monitor size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">Desktop Notifications</h4>
                                    <p className="item-desc">Show browser notifications</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" defaultChecked />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Bell size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">Sound Alerts</h4>
                                    <p className="item-desc">Play sound for new notifications</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Shield size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">Urgent Only Mode</h4>
                                    <p className="item-desc">Only notify for high-priority items</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'Security' && (
                <div className="settings-section">
                    <div className="settings-section-card">
                        <h3 className="settings-section-title" style={{ marginBottom: '24px' }}>Change Password</h3>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '400px' }} onSubmit={handleSave}>
                            <div className="settings-form-group">
                                <label>Current Password</label>
                                <input type="password" placeholder="Enter current password" className="settings-input no-icon" />
                            </div>
                            <div className="settings-form-group">
                                <label>New Password</label>
                                <input type="password" placeholder="Enter new password" className="settings-input no-icon" />
                            </div>
                            <div className="settings-form-group">
                                <label>Confirm Password</label>
                                <input type="password" placeholder="Confirm new password" className="settings-input no-icon" />
                            </div>
                            <button type="submit" className="settings-btn-primary" style={{ alignSelf: 'flex-start', marginTop: '8px' }}>Update Password</button>
                        </form>
                    </div>

                    <div className="settings-section-card">
                        <h3 className="settings-section-title" style={{ marginBottom: '24px' }}>Active Sessions</h3>

                        <div className="session-item">
                            <div className="session-left">
                                <Monitor size={24} className="session-icon" />
                                <div className="session-info">
                                    <div className="session-title-wrap">
                                        <span className="session-name">Chrome on Windows</span>
                                        <span className="badge-current">CURRENT</span>
                                    </div>
                                    <span className="session-meta">London, UK · Now</span>
                                </div>
                            </div>
                        </div>

                        <div className="session-item">
                            <div className="session-left">
                                <Smartphone size={24} className="session-icon" />
                                <div className="session-info">
                                    <div className="session-title-wrap">
                                        <span className="session-name">Safari on iPhone</span>
                                    </div>
                                    <span className="session-meta">London, UK · 2 hours ago</span>
                                </div>
                            </div>
                            <button className="logout-btn">Log out</button>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'Appearance' && (
                <div className="settings-section">
                    <div className="settings-section-card">
                        <h3 className="settings-section-title">Theme</h3>
                        <p className="settings-section-subtitle">Choose your preferred color scheme</p>

                        <div className="theme-options-grid">
                            <div className={`theme-card ${theme === 'light' ? 'active' : ''}`} onClick={() => toggleTheme('light')}>
                                <Sun size={24} className="theme-card-icon" />
                                <span className="theme-card-label">Light</span>
                            </div>
                            <div className={`theme-card ${theme === 'dark' ? 'active' : ''}`} onClick={() => toggleTheme('dark')}>
                                <Moon size={24} className="theme-card-icon" />
                                <span className="theme-card-label">Dark</span>
                            </div>
                            <div className={`theme-card ${theme === 'yellow' ? 'active' : ''}`} onClick={() => toggleTheme('yellow')}>
                                <Laptop size={24} className="theme-card-icon" />
                                <span className="theme-card-label">Yellow Theme</span>
                            </div>
                        </div>
                    </div>

                    <div className="settings-section-card">
                        <h3 className="settings-section-title">Sidebar</h3>
                        <p className="settings-section-subtitle">Customize sidebar behavior</p>

                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Mail size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">Collapsed by Default</h4>
                                    <p className="item-desc">Start with sidebar collapsed on login</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" defaultChecked />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>

                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Eye size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">Show Labels</h4>
                                    <p className="item-desc">Show text labels next to icons</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                    </div>

                    <div className="settings-section-card">
                        <h3 className="settings-section-title">Density</h3>
                        <p className="settings-section-subtitle">Adjust interface spacing</p>

                        <div className="radio-group">
                            <label className="radio-label">
                                <input type="radio" name="density" /> Compact
                            </label>
                            <label className="radio-label">
                                <input type="radio" name="density" defaultChecked /> Default
                            </label>
                            <label className="radio-label">
                                <input type="radio" name="density" /> Comfortable
                            </label>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'Integrations' && (
                <div className="settings-section">
                    <div className="settings-section-card">
                        <h3 className="settings-section-title">Connected Services</h3>
                        <p className="settings-section-subtitle">Manage third-party integrations</p>

                        <div className="integration-grid">
                            <div className="integration-card">
                                <div className="integration-left">
                                    <div className="logo-box">
                                        <svg width="24" height="24" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill="#4285F4" d="M48 24L38 24L38 10L24 10L24 0L38 0C43.5228 0 48 4.47715 48 10V24Z" />
                                            <path fill="#34A853" d="M48 24V38C48 43.5228 43.5228 48 38 48H24V38H38V24H48Z" />
                                            <path fill="#FABC04" d="M10 48L10 38L24 38V48L10 48ZM10 48C4.47715 48 0 43.5228 0 38L0 24H10V38H10V48Z" />
                                            <path fill="#EA4335" d="M10 0V10H24V0H10ZM10 0C4.47715 0 0 4.47715 0 10L0 24H10V10H10V0Z" />
                                        </svg>
                                    </div>
                                    <div className="integration-info">
                                        <span className="integration-name">Google Workspace</span>
                                        <span className="integration-desc">Calendar & email sync</span>
                                    </div>
                                </div>
                                <button className="settings-btn-secondary">Disconnect</button>
                            </div>

                            <div className="integration-card">
                                <div className="integration-left">
                                    <div className="logo-box">
                                        <svg width="24" height="24" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill="#2D8CFF" d="M21 28H79C84.5228 28 89 32.4772 89 38V62C89 67.5228 84.5228 72 79 72H21C15.4772 72 11 67.5228 11 62V38C11 32.4772 15.4772 28 21 28Z" />
                                            <path fill="white" d="M37.5 44C37.5 41.7909 39.2909 40 41.5 40H58.5C60.7091 40 62.5 41.7909 62.5 44V56C62.5 58.2091 60.7091 60 58.5 60H41.5C39.2909 60 37.5 58.2091 37.5 56V44Z" />
                                        </svg>
                                    </div>
                                    <div className="integration-info">
                                        <span className="integration-name">Zoom</span>
                                        <span className="integration-desc">Video meetings</span>
                                    </div>
                                </div>
                                <button className="settings-btn-primary" style={{ padding: '8px 16px' }}>Connect</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'Data & Privacy' && (
                <div className="settings-section">
                    <div className="settings-section-card">
                        <h3 className="settings-section-title">Export Data</h3>
                        <p className="settings-section-subtitle">Download a copy of your data</p>
                        <div style={{ display: 'flex', gap: '16px' }}>
                            <button className="settings-btn-secondary">Export as CSV</button>
                            <button className="settings-btn-secondary">Export as JSON</button>
                        </div>
                    </div>

                    <div className="settings-section-card">
                        <h3 className="settings-section-title">Privacy Settings</h3>
                        <p className="settings-section-subtitle">Control how your data is used</p>

                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Globe size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">Activity Tracking</h4>
                                    <p className="item-desc">Allow tracking of your activity for analytics</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" defaultChecked />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>

                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Lock size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">Profile Visibility</h4>
                                    <p className="item-desc">Make your profile visible to other team members</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" defaultChecked />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>

                        <div className="settings-list-item">
                            <div className="item-left">
                                <div className="item-icon-box"><Mail size={18} /></div>
                                <div className="item-info">
                                    <h4 className="item-title">Marketing Emails</h4>
                                    <p className="item-desc">Receive product updates and newsletters</p>
                                </div>
                            </div>
                            <label className="toggle-switch">
                                <input type="checkbox" />
                                <span className="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
