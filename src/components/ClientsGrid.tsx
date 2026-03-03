"use client";

import { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, Plus } from 'lucide-react';
import './ClientsGrid.css';
import ClientCard from './ClientCard';

// Mock Logos
const beatsLogo = "https://upload.wikimedia.org/wikipedia/commons/1/1b/Beats_Electronics_logo.svg";
const pepsiLogo = "https://upload.wikimedia.org/wikipedia/commons/0/0f/Pepsi_logo_2014.svg";
const northFaceLogo = "https://upload.wikimedia.org/wikipedia/commons/c/c5/The_North_Face_logo.svg";
const ecologyLogo = "https://cdn-icons-png.flaticon.com/512/3061/3061341.png"; // Placeholder leaf
const dominosLogo = "https://upload.wikimedia.org/wikipedia/commons/3/3e/Domino%27s_pizza_logo.svg";
const nasaLogo = "https://upload.wikimedia.org/wikipedia/commons/e/e5/NASA_logo.svg";

const CLIENTS = [
    {
        id: 1,
        name: 'Capital Flow',
        industry: 'Technology',
        status: 'ACTIVE' as const,
        lastInteraction: 'About 2 hours ago',
        employeeRange: '100+',
        location: 'UK (United Kingdom)',
        email: 'contact@techcorp.com',
        phone: '+44 20 7123 4567',
        logoUrl: beatsLogo
    },
    {
        id: 2,
        name: 'Market Hive',
        industry: 'Technology',
        status: 'ACTIVE' as const,
        lastInteraction: 'About 2 hours ago',
        employeeRange: '1000+',
        location: 'UK (United Kingdom)',
        email: 'contact@techcorp.com',
        phone: '+44 20 7123 4567',
        logoUrl: pepsiLogo
    },
    {
        id: 3,
        name: 'Trend Haven',
        industry: 'Technology',
        status: 'ACTIVE' as const,
        lastInteraction: 'About 2 hours ago',
        employeeRange: '500+',
        location: 'UK (United Kingdom)',
        email: 'contact@techcorp.com',
        phone: '+44 20 7123 4567',
        logoUrl: northFaceLogo
    },
    {
        id: 4,
        name: 'Capital Flow',
        industry: 'Technology',
        status: 'ACTIVE' as const,
        lastInteraction: 'About 2 hours ago',
        employeeRange: '100+',
        location: 'UK (United Kingdom)',
        email: 'contact@techcorp.com',
        phone: '+44 20 7123 4567',
        logoUrl: ecologyLogo
    },
    {
        id: 5,
        name: 'Market Hive',
        industry: 'Technology',
        status: 'ACTIVE' as const,
        lastInteraction: 'About 2 hours ago',
        employeeRange: '1000+',
        location: 'UK (United Kingdom)',
        email: 'contact@techcorp.com',
        phone: '+44 20 7123 4567',
        logoUrl: dominosLogo
    },
    {
        id: 6,
        name: 'Trend Haven',
        industry: 'Technology',
        status: 'ACTIVE' as const,
        lastInteraction: 'About 2 hours ago',
        employeeRange: '500+',
        location: 'UK (United Kingdom)',
        email: 'contact@techcorp.com',
        phone: '+44 20 7123 4567',
        logoUrl: nasaLogo
    }
];

const ClientsGrid = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All Status');
    const [sortBy, setSortBy] = useState('Date Created/A');

    const [isStatusOpen, setIsStatusOpen] = useState(false);
    const [isSortOpen, setIsSortOpen] = useState(false);
    const [isAddOpen, setIsAddOpen] = useState(false);

    const statusRef = useRef<HTMLDivElement>(null);
    const sortRef = useRef<HTMLDivElement>(null);
    const addRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (statusRef.current && !statusRef.current.contains(event.target as Node)) setIsStatusOpen(false);
            if (sortRef.current && !sortRef.current.contains(event.target as Node)) setIsSortOpen(false);
            if (addRef.current && !addRef.current.contains(event.target as Node)) setIsAddOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    let result = CLIENTS.filter(client => {
        const searchMatch = client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            client.industry.toLowerCase().includes(searchQuery.toLowerCase());

        const statusMatch = statusFilter === 'All Status' ? true : client.status.toLowerCase() === statusFilter.toLowerCase();

        return searchMatch && statusMatch;
    });

    if (sortBy === 'Name') {
        result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'Ascending') {
        result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'Descending') {
        result.sort((a, b) => b.name.localeCompare(a.name));
    }

    const filteredClients = result;

    return (
        <div className="clients-section">
            <div className="clients-controls">
                <div className="search-box client-search">
                    <span className="search-icon"><Search size={16} /></span>
                    <input
                        type="text"
                        placeholder="Search client..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="clients-actions">
                    <div className="clients-dropdown-wrapper" ref={statusRef}>
                        <div className="clients-dropdown" onClick={() => setIsStatusOpen(!isStatusOpen)}>
                            <span className="clients-dropdown-label">All Status : <span style={{ color: '#10b981', fontWeight: 600 }}>{statusFilter === 'All Status' ? '' : statusFilter}</span></span>
                            <ChevronDown size={14} className="dropdown-chevron" />
                        </div>
                        {isStatusOpen && (
                            <div className="clients-dropdown-menu">
                                {['All Status', 'Active', 'Pending', 'Inactive', 'Closed'].map(opt => (
                                    <button
                                        key={opt}
                                        className={`dropdown-menu-item ${statusFilter === opt ? 'selected' : ''}`}
                                        onClick={() => { setStatusFilter(opt); setIsStatusOpen(false); }}
                                    >
                                        {statusFilter === opt && opt !== 'All Status' && <span className="dot"></span>}
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="clients-dropdown-wrapper" ref={sortRef}>
                        <div className="clients-dropdown" onClick={() => setIsSortOpen(!isSortOpen)}>
                            <span className="clients-dropdown-label">Sort By : <span style={{ fontWeight: 600 }}>{sortBy}</span></span>
                            <ChevronDown size={14} className="dropdown-chevron" />
                        </div>
                        {isSortOpen && (
                            <div className="clients-dropdown-menu">
                                {['Name', 'Date Created', 'Ascending', 'Descending'].map(opt => (
                                    <button
                                        key={opt}
                                        className={`dropdown-menu-item ${sortBy.includes(opt) ? 'selected' : ''}`}
                                        onClick={() => { setSortBy(opt); setIsSortOpen(false); }}
                                    >
                                        {sortBy.includes(opt) && <span className="dot" style={{ backgroundColor: '#f97316' }}></span>}
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="clients-dropdown-wrapper" ref={addRef}>
                        <button className="add-btn" onClick={() => setIsAddOpen(!isAddOpen)}>
                            <Plus size={16} className="add-icon" /> Add new Client
                        </button>
                        {isAddOpen && (
                            <div className="clients-dropdown-menu">
                                <button className="dropdown-menu-item" onClick={() => setIsAddOpen(false)}>Create Blank Client</button>
                                <button className="dropdown-menu-item" onClick={() => setIsAddOpen(false)}>Import from CRM</button>
                                <button className="dropdown-menu-item" onClick={() => setIsAddOpen(false)}>Import CSV</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="clients-grid-container">
                {filteredClients.map(client => (
                    <ClientCard key={client.id} {...client} />
                ))}
                {filteredClients.length === 0 && (
                    <div style={{ padding: '40px', color: 'var(--text-secondary)', gridColumn: '1 / -1', textAlign: 'center' }}>
                        No clients found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClientsGrid;
