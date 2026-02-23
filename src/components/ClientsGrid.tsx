import { Search, ChevronDown, Plus } from 'lucide-react';
import './ClientsGrid.css';
import ClientCard from './ClientCard';

// Mock Logos
const beatsLogo = "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Beats_Electronics_logo.svg/1024px-Beats_Electronics_logo.svg.png";
const pepsiLogo = "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Pepsi_logo_2014.svg/800px-Pepsi_logo_2014.svg.png";
const northFaceLogo = "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/The_North_Face_logo.svg/1200px-The_North_Face_logo.svg.png";
const ecologyLogo = "https://cdn-icons-png.flaticon.com/512/3061/3061341.png"; // Placeholder leaf
const dominosLogo = "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Domino%27s_pizza_logo.svg/1200px-Domino%27s_pizza_logo.svg.png";
const nasaLogo = "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/NASA_logo.svg/1200px-NASA_logo.svg.png";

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
    return (
        <div className="clients-section">
            <div className="clients-controls">
                <div className="search-box client-search">
                    <span className="search-icon"><Search size={16} /></span>
                    <input type="text" placeholder="Search client..." />
                </div>

                <div className="clients-actions">
                    <div className="clients-dropdown">
                        <span className="clients-dropdown-label">All Status :</span>
                        <ChevronDown size={14} className="dropdown-chevron" />
                    </div>
                    <div className="clients-dropdown">
                        <span className="clients-dropdown-label">Sort By :</span>
                        <ChevronDown size={14} className="dropdown-chevron" />
                    </div>
                    <button className="add-btn">
                        <Plus size={16} className="add-icon" /> Add new Client
                    </button>
                </div>
            </div>

            <div className="clients-grid-container">
                {CLIENTS.map(client => (
                    <ClientCard key={client.id} {...client} />
                ))}
            </div>
        </div>
    );
};

export default ClientsGrid;
