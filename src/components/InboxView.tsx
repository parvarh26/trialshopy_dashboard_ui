"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Search, MoreHorizontal, Paperclip, Smile, Send, Video, Phone, CheckSquare } from 'lucide-react';
import './InboxView.css';

// Mock Data
const INITIAL_CHATS = [
    {
        id: 1,
        name: 'Sarah Johnson',
        avatar: 'https://i.pravatar.cc/150?img=5',
        lastMessage: 'The client is happy with progress.',
        time: '10:30 AM',
        unread: 3,
        isPinned: true,
        online: true
    },
    {
        id: 2,
        name: 'Darlene Robertson',
        avatar: 'https://i.pravatar.cc/150?img=9',
        lastMessage: 'Great. Do we need to prepare anything?',
        time: 'Yesterday',
        unread: 1,
        isPinned: true,
        online: false
    },
    {
        id: 3,
        name: 'Michael Chen',
        avatar: 'MC',
        isInitials: true,
        lastMessage: 'Almost done. Just fixing a few things.',
        time: 'Tuesday',
        unread: 0,
        isPinned: true,
        online: true
    },
    {
        id: 4,
        name: '# General',
        avatar: '#',
        isInitials: true,
        lastMessage: 'Olivia: Reminder: Team lunch today',
        time: '11:00 AM',
        unread: 0,
        isPinned: false,
        online: false
    },
    {
        id: 5,
        name: 'Website Redesign',
        avatar: '#',
        isInitials: true,
        lastMessage: 'James: Business_description.pdf',
        time: 'Yesterday',
        unread: 0,
        isPinned: false,
        online: false
    },
    {
        id: 6,
        name: 'James Brown',
        avatar: 'https://i.pravatar.cc/150?img=11',
        lastMessage: 'Design system tokens are finalized',
        time: 'Monday',
        unread: 0,
        isPinned: false,
        online: false
    },
    {
        id: 7,
        name: '# Dev Updates',
        avatar: '#',
        isInitials: true,
        lastMessage: 'Olivia: Release deployed successfully',
        time: 'Last Week',
        unread: 0,
        isPinned: false,
        online: false
    }
];

const INITIAL_MESSAGES = [
    { id: 1, senderId: 5, text: 'Hi Sarah, how is the TechCorp project going?', time: '10:00 AM', isMe: true },
    { id: 2, senderId: 3, text: 'Going well! We are at 65% completion. The client is happy with progress.', time: '10:15 AM', isMe: false },
    { id: 3, senderId: 5, text: 'Great. Do we need to prepare anything for the weekly review?', time: '10:20 AM', isMe: true },
    { id: 4, senderId: 3, text: 'Yes, let us get the updated timeline and budget summary ready.', time: '10:25 AM', isMe: false },
    { id: 5, senderId: 3, text: 'Can you review the TechCorp proposal before the meeting tomorrow?', time: '10:30 AM', isMe: false }
];

const InboxView = () => {
    const [chats, setChats] = useState(INITIAL_CHATS);
    const [activeChatId, setActiveChatId] = useState(3); // Default Michael Chen
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [newMessage, setNewMessage] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('All');

    // Header Dropdown
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // Call states
    const [activeCall, setActiveCall] = useState<{ type: 'video' | 'voice', name: string } | null>(null);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const activeChat = chats.find(c => c.id === activeChatId);

    const handleSendMessage = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!newMessage.trim()) return;

        const newMsg = {
            id: messages.length + 1,
            senderId: 0, // Me
            text: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isMe: true
        };

        setMessages([...messages, newMsg]);
        setNewMessage('');
    };

    const handleCall = (type: 'video' | 'voice') => {
        if (activeChat) {
            setActiveCall({ type, name: activeChat.name });
            setTimeout(() => setActiveCall(null), 5000); // Auto end call after 5s for demo
        }
    };

    const handleDeleteChat = () => {
        setChats(chats.filter(c => c.id !== activeChatId));
        setIsMenuOpen(false);
        if (chats.length > 1) {
            const nextChat = chats.find(c => c.id !== activeChatId);
            setActiveChatId(nextChat?.id || 1);
        }
    };

    const handleMarkUnread = () => {
        setChats(chats.map(c => c.id === activeChatId ? { ...c, unread: c.unread + 1 } : c));
        setIsMenuOpen(false);
    };

    const pinnedChats = chats.filter(c => c.isPinned && c.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const recentChats = chats.filter(c => !c.isPinned && c.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const renderAvatar = (chat: typeof chats[0]) => {
        if (chat.isInitials) {
            return <div className="chat-avatar initials">{chat.avatar}</div>;
        }
        return <img src={chat.avatar} alt={chat.name} className="chat-avatar" />;
    };

    return (
        <div className="inbox-container">
            {/* Active Call Banner */}
            {activeCall && (
                <div className="active-call-banner">
                    <span className="call-icon">{activeCall.type === 'video' ? <Video size={16} /> : <Phone size={16} />}</span>
                    <span>{activeCall.type === 'video' ? 'Video' : 'Voice'} call with <strong>{activeCall.name}</strong> in progress...</span>
                    <button className="end-call-btn" onClick={() => setActiveCall(null)}>End Call</button>
                </div>
            )}

            <div className="inbox-layout">
                {/* Sidebar - Chats List */}
                <div className="inbox-sidebar">
                    <div className="sidebar-header">
                        <h2>Chats</h2>
                        <div className="search-box">
                            <Search size={16} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search task..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="chat-tabs">
                            {['All', 'Direct', 'Groups', 'Channels'].map(tab => (
                                <button
                                    key={tab}
                                    className={`chat-tab ${activeTab === tab ? 'active' : ''}`}
                                    onClick={() => setActiveTab(tab)}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="chat-list-scrollable">
                        {/* Pinned Section */}
                        {pinnedChats.length > 0 && (
                            <div className="chat-list-section">
                                <div className="section-title"><CheckSquare size={12} /> PINNED</div>
                                {pinnedChats.map(chat => (
                                    <div
                                        key={chat.id}
                                        className={`chat-list-item ${activeChatId === chat.id ? 'active' : ''}`}
                                        onClick={() => setActiveChatId(chat.id)}
                                    >
                                        <div className="avatar-wrapper">
                                            {renderAvatar(chat)}
                                            {chat.online && <span className="online-indicator"></span>}
                                        </div>
                                        <div className="chat-info">
                                            <div className="chat-info-top">
                                                <h4>{chat.name}</h4>
                                                {chat.unread > 0 && <span className="unread-badge">{chat.unread}</span>}
                                            </div>
                                            <p className="chat-preview">{chat.lastMessage}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Recent Section */}
                        {recentChats.length > 0 && (
                            <div className="chat-list-section">
                                <div className="section-title">RECENT</div>
                                {recentChats.map(chat => (
                                    <div
                                        key={chat.id}
                                        className={`chat-list-item ${activeChatId === chat.id ? 'active' : ''}`}
                                        onClick={() => setActiveChatId(chat.id)}
                                    >
                                        <div className="avatar-wrapper">
                                            {renderAvatar(chat)}
                                            {chat.online && <span className="online-indicator"></span>}
                                        </div>
                                        <div className="chat-info">
                                            <div className="chat-info-top">
                                                <h4>{chat.name}</h4>
                                                {chat.unread > 0 && <span className="unread-badge">{chat.unread}</span>}
                                            </div>
                                            <p className="chat-preview">{chat.lastMessage}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Main Chat Area */}
                <div className="inbox-main">
                    {activeChat ? (
                        <>
                            {/* Chat Header */}
                            <div className="chat-header">
                                <div className="active-contact">
                                    {renderAvatar(activeChat)}
                                    <div className="contact-info">
                                        <h3>{activeChat.name}</h3>
                                        <span className={`contact-status ${activeChat.online ? 'online' : 'offline'}`}>
                                            {activeChat.online ? 'Online' : 'Offline'}
                                        </span>
                                    </div>
                                </div>
                                <div className="chat-actions">
                                    <button className="chat-action-text-btn">Files</button>
                                    <button className="chat-action-text-btn">Photos</button>
                                    <button className="chat-action-icon-btn" onClick={() => handleCall('video')} title="Video Call">
                                        <Video size={18} />
                                    </button>
                                    <button className="chat-action-icon-btn" onClick={() => handleCall('voice')} title="Voice Call">
                                        <Phone size={18} />
                                    </button>
                                    <div className="more-menu-wrapper" ref={menuRef}>
                                        <button className="chat-action-icon-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                                            <MoreHorizontal size={18} />
                                        </button>
                                        {isMenuOpen && (
                                            <div className="chat-dropdown-menu">
                                                <button className="dropdown-item" onClick={handleMarkUnread}>Mark as unread</button>
                                                <button className="dropdown-item delete-option" onClick={handleDeleteChat}>Delete chat</button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Messages Area */}
                            <div className="chat-messages-area">
                                {messages.map(msg => (
                                    <div key={msg.id} className={`message-wrapper ${msg.isMe ? 'message-mine' : 'message-theirs'}`}>
                                        {!msg.isMe && activeChat.isInitials && (
                                            <div className="chat-avatar initials small">{activeChat.avatar}</div>
                                        )}
                                        {!msg.isMe && !activeChat.isInitials && (
                                            <img src={activeChat.avatar} alt="avatar" className="chat-avatar small" />
                                        )}
                                        <div className="message-bubble">
                                            <p>{msg.text}</p>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input Area */}
                            <div className="chat-input-area">
                                <button className="input-icon-btn">
                                    <Paperclip size={20} />
                                </button>
                                <button className="input-icon-btn">
                                    <Smile size={20} />
                                </button>
                                <form className="chat-input-form" onSubmit={handleSendMessage}>
                                    <input
                                        type="text"
                                        placeholder="Type your message..."
                                        value={newMessage}
                                        onChange={e => setNewMessage(e.target.value)}
                                    />
                                    <button type="submit" className="send-btn" disabled={!newMessage.trim()}>
                                        <Send size={18} />
                                    </button>
                                </form>
                            </div>
                        </>
                    ) : (
                        <div className="no-chat-selected">
                            <p>Select a chat to start messaging</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InboxView;
