import { MoreHorizontal, Mail, Phone } from 'lucide-react';
import './ClientCard.css';

interface ClientCardProps {
    name: string;
    industry: string;
    status: 'ACTIVE' | 'INACTIVE';
    lastInteraction: string;
    employeeRange: string;
    location: string;
    email: string;
    phone: string;
    logoUrl?: string; // Optional logo
}

const ClientCard = ({
    name,
    industry,
    status,
    lastInteraction,
    employeeRange,
    location,
    email,
    phone,
    logoUrl
}: ClientCardProps) => {
    return (
        <div className="client-card">
            <div className="client-header">
                <div className="client-logo-info">
                    <div className="client-logo">
                        {logoUrl ? <img src={logoUrl} alt={name} /> : <div className="placeholder-logo"></div>}
                    </div>
                    <div>
                        <h3 className="client-name">{name}</h3>
                        <p className="client-industry-sub">{industry}</p>
                    </div>
                </div>
                <div className="client-actions-status">
                    <button className="more-options"><MoreHorizontal size={20} /></button>
                    <div className={`client-status ${status.toLowerCase()}`}>
                        {status}
                    </div>
                </div>
            </div>

            <div className="client-details-grid">
                <div className="detail-item">
                    <span className="detail-label">Industry</span>
                    <span className="detail-value">{industry}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Last Interaction</span>
                    <span className="detail-value">{lastInteraction}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Employee Range</span>
                    <span className="employee-badge">{employeeRange}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Location</span>
                    <span className="detail-value">{location}</span>
                </div>
            </div>

            <div className="client-footer">
                <div className="contact-item">
                    <Mail size={14} className="contact-icon" />
                    <span>{email}</span>
                </div>
                <div className="contact-item">
                    <Phone size={14} className="contact-icon" />
                    <span>{phone}</span>
                </div>
            </div>
        </div>
    );
};

export default ClientCard;
