"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Plus, MoreHorizontal, Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import './MeetingsView.css';

const MOCK_MEETINGS = [
    {
        id: 'm1',
        title: 'UAT Feedback Session',
        subtitle: 'EduLearn Academy',
        agenda: 'Review testing feedback with client',
        date: 'Thu, Feb 6',
        time: '03:00 PM - 25 Min',
        avatars: [11, 12, 13]
    },
    {
        id: 'm2',
        title: 'UAT Feedback Session',
        subtitle: 'EduLearn Academy',
        agenda: 'Review testing feedback with client',
        date: 'Thu, Feb 6',
        time: '03:00 PM - 25 Min',
        avatars: [11, 12, 13]
    },
    {
        id: 'm3',
        title: 'UAT Feedback Session',
        subtitle: 'EduLearn Academy',
        agenda: 'Review testing feedback with client',
        date: 'Thu, Feb 6',
        time: '03:00 PM - 25 Min',
        avatars: [11, 12, 13]
    },
    {
        id: 'm4',
        title: 'UAT Feedback Session',
        subtitle: 'EduLearn Academy',
        agenda: 'Review testing feedback with client',
        date: 'Thu, Feb 6',
        time: '03:00 PM - 25 Min',
        avatars: [11, 12, 13]
    }
];

const MeetingsView = () => {
    const [dropdownOpenId, setDropdownOpenId] = useState<string | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setDropdownOpenId(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleDropdown = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setDropdownOpenId(dropdownOpenId === id ? null : id);
    };

    return (
        <div className="meetings-container">
            {/* Header / Actions */}
            <div className="meetings-header-actions">
                <div className="meetings-title-group">
                    <h2>All Meetings</h2>
                    <span className="meetings-count">({MOCK_MEETINGS.length} meetings)</span>
                </div>
                <div className="meetings-action-btns">
                    <button className="btn-calendar">Calendar</button>
                    <button className="btn-schedule">
                        <Plus size={16} strokeWidth={3} />
                        Schedule Meeting
                    </button>
                </div>
            </div>

            {/* Horizontal Cards Area */}
            <div className="meetings-cards-wrapper">
                <div className="meetings-cards-scroll">
                    {MOCK_MEETINGS.map((meeting) => (
                        <div key={meeting.id} className="meeting-card">
                            <div className="meeting-card-header">
                                <div className="meeting-card-title">
                                    <h3>{meeting.title}</h3>
                                    <p>{meeting.subtitle}</p>
                                </div>
                                <div style={{ position: 'relative' }}>
                                    <button
                                        className="more-options-btn"
                                        onClick={(e) => toggleDropdown(meeting.id, e)}
                                    >
                                        <MoreHorizontal size={20} />
                                    </button>

                                    {dropdownOpenId === meeting.id && (
                                        <div className="meeting-dropdown" ref={dropdownRef}>
                                            <button className="meeting-dropdown-item" onClick={() => setDropdownOpenId(null)}>Join Meeting</button>
                                            <button className="meeting-dropdown-item" onClick={() => setDropdownOpenId(null)}>Edit</button>
                                            <button className="meeting-dropdown-item" onClick={() => setDropdownOpenId(null)}>Reschedule</button>
                                            <button className="meeting-dropdown-item" onClick={() => setDropdownOpenId(null)}>Cancel</button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="meeting-agenda">
                                <span>Agenda:</span> {meeting.agenda}
                            </div>

                            <div className="meeting-card-footer">
                                <div className="meeting-time-info">
                                    <div className="time-item">
                                        <CalendarIcon size={14} />
                                        {meeting.date}
                                    </div>
                                    <div className="time-item">
                                        <Clock size={14} />
                                        {meeting.time}
                                    </div>
                                </div>

                                <div className="meeting-avatars">
                                    {meeting.avatars.map((avId, idx) => (
                                        <img
                                            key={idx}
                                            src={`https://i.pravatar.cc/150?img=${avId}`}
                                            alt="avatar"
                                            className="avatar-small"
                                        />
                                    ))}
                                    <div className="avatar-more">+5</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Visual Custom Scrollbar for Cards mimicking the mockup could go here if needed, but the mockup just shows a clean scroll area */}
            </div>

            {/* Calendar Grid Section */}
            <div className="calendar-section">
                <div className="calendar-header">
                    <button className="nav-arrow"><ChevronLeft size={20} /></button>
                    <div className="date-navigator">
                        <CalendarIcon size={18} />
                        FEB 01 - FEB 07 (2025)
                    </div>
                    <button className="nav-arrow"><ChevronRight size={20} /></button>

                    <div style={{ marginLeft: 'auto' }}>
                        <select className="time-filter">
                            <option>Last 07 days</option>
                            <option>This Week</option>
                            <option>This Month</option>
                        </select>
                    </div>
                </div>

                <div className="calendar-grid">
                    {/* Top Header Row */}
                    <div className="calendar-days-row">
                        <div className="calendar-corner"></div>
                        <div className="calendar-day-header">04 WED</div>
                        <div className="calendar-day-header">05 THU</div>
                        <div className="calendar-day-header">06 FRI</div>
                        <div className="calendar-day-header">07 SAT</div>
                        <div className="calendar-day-header">08 SUN</div>
                        <div className="calendar-day-header">09 MON</div>
                        <div className="calendar-day-header">10 TUE</div>
                    </div>

                    {/* 09:00 AM Row */}
                    <div className="calendar-time-row">
                        <div className="calendar-time-cell">09:00 AM</div>
                        {/* WED Cell with Event */}
                        <div className="calendar-grid-cell">
                            <div className="calendar-event event-blue" style={{ height: '70px', top: '10px' }}>
                                <span className="event-title">Daily Stand up - All Team</span>
                                <span className="event-time">09:00 - 09:45 AM (IST)</span>
                                <div className="event-footer">
                                    <div className="event-avatars">
                                        <img src="https://i.pravatar.cc/150?img=11" alt="av" />
                                        <img src="https://i.pravatar.cc/150?img=12" alt="av" />
                                        <img src="https://i.pravatar.cc/150?img=13" alt="av" />
                                        <div className="avatar-more" style={{ width: '20px', height: '20px', fontSize: '9px' }}>+5</div>
                                    </div>
                                    <div className="event-icon" style={{ backgroundColor: '#10b981', color: 'white', fontSize: '10px' }}>✓</div>
                                </div>
                            </div>
                        </div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                    </div>

                    {/* 10:00 AM Row */}
                    <div className="calendar-time-row">
                        <div className="calendar-time-cell">10:00 AM</div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                    </div>

                    {/* 11:00 AM Row */}
                    <div className="calendar-time-row">
                        <div className="calendar-time-cell">11:00 AM</div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        {/* FRI Cell with Event spanning down a bit */}
                        <div className="calendar-grid-cell">
                            <div className="calendar-event event-yellow" style={{ height: '60px', top: '10px' }}>
                                <span className="event-title">Idea Generation Meeting</span>
                                <span className="event-time">09:00 - 09:30 AM (UTC)</span>
                            </div>
                        </div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                    </div>

                    {/* 12:00 AM Row */}
                    <div className="calendar-time-row">
                        <div className="calendar-time-cell">12:00 AM</div>
                        <div className="calendar-grid-cell"></div>
                        {/* THU Cell with Event */}
                        <div className="calendar-grid-cell">
                            <div className="calendar-event event-purple" style={{ height: '80px', top: '10px', zIndex: 10 }}>
                                <span className="event-title">Inspiration Gather Meet...</span>
                                <span className="event-time">11:15 - 12:30 PM (UTC)</span>
                                <div className="event-footer" style={{ marginTop: 'auto' }}>
                                    <div className="event-avatars">
                                        <img src="https://i.pravatar.cc/150?img=14" alt="av" />
                                        <img src="https://i.pravatar.cc/150?img=15" alt="av" />
                                        <div className="avatar-more" style={{ width: '20px', height: '20px', fontSize: '9px', background: 'white' }}>+1</div>
                                    </div>
                                    <div className="event-icon" style={{ backgroundColor: '#10b981', color: 'white', fontSize: '10px' }}>✓</div>
                                </div>
                            </div>
                        </div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                    </div>

                    {/* 01:00 AM Row */}
                    <div className="calendar-time-row">
                        <div className="calendar-time-cell">01:00 AM</div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                        <div className="calendar-grid-cell"></div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default MeetingsView;
