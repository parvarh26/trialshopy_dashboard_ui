"use client";

import { Bell, CheckCircle2, AlertTriangle, Clock, Info, Check, Trash2, MoreHorizontal } from 'lucide-react';
import './notifications.css';

const NOTIFICATIONS = [
    {
        id: 1,
        type: 'alert',
        title: 'Task Overdue',
        description: 'Security audit preparation is overdue by 2 days',
        date: 'Feb 6, 8:00 AM',
        icon: <AlertTriangle size={20} className="notif-icon-alert" />
    },
    {
        id: 2,
        type: 'warning',
        title: 'Meeting in 1 hour',
        description: 'Website Progress Review with TechCorp',
        date: 'Feb 6, 8:00 AM',
        icon: <Clock size={20} className="notif-icon-warning" />
    },
    {
        id: 3,
        type: 'info',
        title: 'New document shared',
        description: 'Global Finance shared updated requirements',
        date: 'Feb 6, 8:00 AM',
        icon: <Info size={20} className="notif-icon-info" />
    },
    {
        id: 4,
        type: 'success',
        title: 'Project milestone reached',
        description: 'E-Learning Platform reached 85% completion',
        date: 'Feb 6, 8:00 AM',
        icon: <CheckCircle2 size={20} className="notif-icon-success" />
    }
];

export default function NotificationsPage() {
    return (
        <div className="notifications-page">
            <div className="notifications-content">
                <div className="notif-toolbar">
                    <div className="notif-count">
                        <Bell size={16} />
                        <span>2 unread notifications</span>
                    </div>
                    <div className="notif-actions">
                        <button className="notif-action-btn">
                            <Check size={16} /> Mark all as read
                        </button>
                        <button className="notif-action-btn">
                            <Trash2 size={16} /> Delete all
                        </button>
                    </div>
                </div>

                <div className="notifications-list">
                    {NOTIFICATIONS.map(notif => (
                        <div key={notif.id} className="notification-card">
                            <div className={`notification-icon-wrapper ${notif.type}`}>
                                {notif.icon}
                            </div>
                            <div className="notification-details">
                                <div className="notification-details-header">
                                    <h3 className="notification-title">{notif.title}</h3>
                                    <div className="notification-meta">
                                        <span className="notification-time">{notif.date}</span>
                                        <button className="notif-more-btn"><MoreHorizontal size={20} /></button>
                                    </div>
                                </div>
                                <p className="notification-desc">{notif.description}</p>
                                <button className="view-details-btn">View details &rarr;</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
