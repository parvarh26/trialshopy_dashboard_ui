"use client";

import React, { useState, useEffect } from 'react';
import './profile.css';
import './performance.css';
import { Pencil, MapPin, Calendar, Linkedin, Phone, Mail, User, Building, Briefcase, FileText } from 'lucide-react';

export default function ProfilePage() {
    const [theme, setTheme] = useState('light');
    const [activeTab, setActiveTab] = useState('Overview');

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
        const formData = {
            fullName: 'Diwanshu Chaudhary',
            email: 'diwanshu@ideawarehouse.com',
            phone: '+44 20 7123 4567',
            role: 'Project Manager',
            department: 'Operations',
            location: 'London, UK'
        };
        console.log('Saved Profile Data:', formData);
        alert('Changes saved to console!');
    };

    return (
        <div className="profile-page">
            <div className="profile-header-card">
                <img src="https://i.pravatar.cc/150?img=11" alt="Profile avatar" className="profile-avatar-large" />
                <div className="profile-header-info">
                    <div className="profile-name-status">
                        <h2>Diwanshu Chaudhary</h2>
                        <span className="status-badge active">ACTIVE</span>
                    </div>
                    <p className="profile-subtitle-role">Project Manager · Operations</p>
                    <div className="profile-meta">
                        <span><MapPin size={16} /> London, UK</span>
                        <span><Calendar size={16} /> Joined on Jan 2023</span>
                    </div>
                </div>
            </div>

            <div className="profile-tabs">
                <button
                    className={`tab ${activeTab === 'Overview' ? 'active' : ''}`}
                    onClick={() => setActiveTab('Overview')}
                >Overview</button>
                <button
                    className={`tab ${activeTab === 'Performance' ? 'active' : ''}`}
                    onClick={() => setActiveTab('Performance')}
                >Performance</button>
                <button
                    className={`tab ${activeTab === 'Recent Activity' ? 'active' : ''}`}
                    onClick={() => setActiveTab('Recent Activity')}
                >Recent Activity</button>
                <div className="theme-toggle-group">
                    <button onClick={() => toggleTheme('light')} className={`theme-btn ${theme === 'light' ? 'active' : ''}`}>Light</button>
                    <button onClick={() => toggleTheme('dark')} className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}>Dark</button>
                    <button onClick={() => toggleTheme('yellow')} className={`theme-btn ${theme === 'yellow' ? 'active' : ''}`}>Yellow</button>
                </div>
            </div>

            {activeTab === 'Overview' && (
                <div className="profile-grid">
                    <div className="profile-left-col">
                        <div className="profile-card about-card">
                            <div className="card-header-flex">
                                <h3>About</h3>
                                <button className="icon-btn"><Pencil size={16} /></button>
                            </div>
                            <p className="about-text">
                                Experienced project manager with 8+ years in digital transformation
                                and client delivery. Passionate about building high-performing teams
                                and delivering measurable results.
                            </p>

                            <h4 className="section-title">Skills & Expertise</h4>
                            <div className="skills-tags">
                                <span className="skill-tag">Project Management</span>
                                <span className="skill-tag">Agile/Scrum</span>
                                <span className="skill-tag">Client Relations</span>
                                <span className="skill-tag">Risk Assessment</span>
                                <span className="skill-tag">Budgeting</span>
                                <span className="skill-tag">Team Leadership</span>
                            </div>

                            <h4 className="section-title">Social Links</h4>
                            <div className="social-links">
                                <a href="#" className="social-icon-box"><Linkedin size={20} color="#0077b5" /></a>
                            </div>
                        </div>
                    </div>

                    <div className="profile-right-col">
                        <div className="profile-card info-card">
                            <h3>Personal Information</h3>
                            <form className="info-form" onSubmit={handleSave}>
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <div className="input-wrapper">
                                        <User size={18} className="input-icon" />
                                        <input type="text" defaultValue="Diwanshu Chaudhary" />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Email</label>
                                    <div className="input-wrapper">
                                        <Mail size={18} className="input-icon" />
                                        <input type="email" defaultValue="diwanshu@ideawarehouse.com" />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Phone number</label>
                                    <div className="input-wrapper">
                                        <Phone size={18} className="input-icon" />
                                        <input type="tel" defaultValue="+44 20 7123 4567" />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Role</label>
                                    <div className="input-wrapper">
                                        <User size={18} className="input-icon" />
                                        <input type="text" defaultValue="Project Manager" />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Department</label>
                                    <div className="input-wrapper">
                                        <Building size={18} className="input-icon" />
                                        <input type="text" defaultValue="Operations" />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Location</label>
                                    <div className="input-wrapper">
                                        <MapPin size={18} className="input-icon" />
                                        <input type="text" defaultValue="London, UK" />
                                    </div>
                                </div>

                                <div className="form-actions">
                                    <button type="submit" className="save-btn">Save Changes</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'Performance' && (
                <div className="profile-grid">
                    <div className="profile-left-col">
                        <div className="profile-card performance-card">
                            <h3 className="card-title-perf">Performance Metrics</h3>

                            <div className="metric-item">
                                <div className="metric-header">
                                    <span className="metric-label">Projects Delivered</span>
                                    <span className="metric-value">50/100</span>
                                </div>
                                <div className="metric-bar-bg">
                                    <div className="metric-bar-fill" style={{ width: '50%', backgroundColor: '#1e3a8a' }}></div>
                                </div>
                            </div>

                            <div className="metric-item">
                                <div className="metric-header">
                                    <span className="metric-label">Client Satisfaction</span>
                                    <span className="metric-value">98%</span>
                                </div>
                                <div className="metric-bar-bg">
                                    <div className="metric-bar-fill" style={{ width: '98%', backgroundColor: '#22c55e' }}></div>
                                </div>
                            </div>

                            <div className="metric-item">
                                <div className="metric-header">
                                    <span className="metric-label">On-Time Delivery</span>
                                    <span className="metric-value">100%</span>
                                </div>
                                <div className="metric-bar-bg">
                                    <div className="metric-bar-fill" style={{ width: '100%', backgroundColor: '#7dd3fc' }}></div>
                                </div>
                            </div>

                            <div className="metric-item">
                                <div className="metric-header">
                                    <span className="metric-label">Task Completion</span>
                                    <span className="metric-value">95%</span>
                                </div>
                                <div className="metric-bar-bg">
                                    <div className="metric-bar-fill" style={{ width: '95%', backgroundColor: '#FEC365' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="profile-right-col">
                        <div className="profile-card summary-card">
                            <h3 className="card-title-perf">Monthly Summary</h3>
                            <div className="summary-stats-grid">
                                <div className="summary-stat-box">
                                    <span className="stat-number">118</span>
                                    <span className="stat-label">Meetings Attended</span>
                                </div>
                                <div className="summary-stat-box">
                                    <span className="stat-number">150</span>
                                    <span className="stat-label">Hours Tracked</span>
                                </div>
                                <div className="summary-stat-box">
                                    <span className="stat-number">25</span>
                                    <span className="stat-label">Documents Created</span>
                                </div>
                                <div className="summary-stat-box">
                                    <span className="stat-number">75</span>
                                    <span className="stat-label">Email Sent</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'Recent Activity' && (
                <div className="profile-card recent-activity-card">
                    <h3 className="card-title-perf" style={{ marginBottom: '24px' }}>Recent Activity</h3>

                    <div className="activity-timeline">
                        <div className="activity-item">
                            <div className="activity-icon-container">
                                <Mail size={16} />
                            </div>
                            <div className="activity-content">
                                <h4 className="activity-title">Sent project update</h4>
                                <p className="activity-desc">Weekly progress report sent to TechCorp</p>
                                <span className="activity-time">5 Feb 2025, 09:30</span>
                            </div>
                        </div>

                        <div className="activity-item">
                            <div className="activity-icon-container">
                                <User size={16} />
                            </div>
                            <div className="activity-content">
                                <h4 className="activity-title">Client call completed</h4>
                                <p className="activity-desc">Discussed new feature requirements with Global Finance</p>
                                <span className="activity-time">4 Feb 2025, 14:00</span>
                            </div>
                        </div>

                        <div className="activity-item">
                            <div className="activity-icon-container">
                                <Briefcase size={16} />
                            </div>
                            <div className="activity-content">
                                <h4 className="activity-title">Task completed</h4>
                                <p className="activity-desc">Homepage wireframes approved</p>
                                <span className="activity-time">5 Feb 2025, 09:30</span>
                            </div>
                        </div>

                        <div className="activity-item">
                            <div className="activity-icon-container">
                                <FileText size={16} />
                            </div>
                            <div className="activity-content">
                                <h4 className="activity-title">Document uploaded</h4>
                                <p className="activity-desc">API documentation uploaded to portal</p>
                                <span className="activity-time">2 Feb 2025, 11:20</span>
                            </div>
                        </div>

                        <div className="activity-item">
                            <div className="activity-icon-container">
                                <Phone size={16} />
                            </div>
                            <div className="activity-content">
                                <h4 className="activity-title">Note added</h4>
                                <p className="activity-desc">Client requested deadline extension for EduLearn project</p>
                                <span className="activity-time">1 Feb 2025, 10:00</span>
                            </div>
                        </div>

                        <div className="activity-item">
                            <div className="activity-icon-container">
                                <Phone size={16} />
                            </div>
                            <div className="activity-content">
                                <h4 className="activity-title">Follow-up call</h4>
                                <p className="activity-desc">Discussed onboarding timeline with HealthFirst</p>
                                <span className="activity-time">31 Jan 2025, 13:30</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
