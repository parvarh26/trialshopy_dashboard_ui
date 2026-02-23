import { MoreHorizontal, User, Briefcase, Coins } from 'lucide-react';
import './ProjectCard.css';

interface ProjectCardProps {
    title: string;
    status: 'COMPLETED' | 'INACTIVE' | 'ONGOING' | 'CANCELLED';
    client: string;
    founderType?: string;
    budget?: number;
    progress: number;
    started: string;
    deadline: string;
    tasks: number;
}

const ProjectCard = ({
    title,
    status,
    client,
    founderType,
    budget,
    progress,
    started,
    deadline,
    tasks
}: ProjectCardProps) => {
    const getStatusColor = () => {
        switch (status) {
            case 'COMPLETED': return 'status-completed';
            case 'INACTIVE': return 'status-inactive';
            case 'CANCELLED': return 'status-cancelled';
            case 'ONGOING': return 'status-ongoing';
            default: return '';
        }
    };

    return (
        <div className="project-card">
            <div className="card-header">
                <h3 className="card-title">{title}</h3>
                <button className="more-options"><MoreHorizontal size={20} /></button>
            </div>

            <div className={`status-badge ${getStatusColor()}`}>
                {status}
            </div>

            <div className="card-details">
                <div className="detail-row">
                    <span className="detail-icon"><User size={16} /></span>
                    <span className="detail-label">Client : </span>
                    <a href="#" className="detail-value client-link">{client}</a>
                </div>
                {founderType ? (
                    <div className="detail-row">
                        <span className="detail-icon"><Briefcase size={16} /></span>
                        <span className="detail-label">Founder Type : </span>
                        <span className="detail-value">{founderType}</span>
                    </div>
                ) : (
                    <div className="detail-row">
                        <span className="detail-icon"><Coins size={16} /></span>
                        <span className="detail-label">Budget : </span>
                        <span className="detail-value">${budget?.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                    </div>
                )}
            </div>

            <div className="progress-section">
                <div className="progress-header">
                    <span className="progress-label">Progress</span>
                    <span className="progress-value">{progress}%</span>
                </div>
                <div className="progress-bar-container">
                    <div
                        className={`progress-bar-fill ${getStatusColor()}-bg`}
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </div>

            <div className="dates-section">
                <div className="date-row">
                    <span className="date-label">Started : </span>
                    <span className="date-value">{started}</span>
                </div>
                <div className="date-row">
                    <span className="date-label">Deadline : </span>
                    <span className="date-value">{deadline}</span>
                </div>
            </div>

            <div className="card-footer">
                <div className="avatars-group">
                    <img src="https://i.pravatar.cc/150?img=12" alt="team" className="team-avatar" />
                    <img src="https://i.pravatar.cc/150?img=13" alt="team" className="team-avatar" />
                    <img src="https://i.pravatar.cc/150?img=14" alt="team" className="team-avatar" />
                    <div className="team-avatar more-avatar">+5</div>
                </div>
                <div className="tasks-count">
                    <span className="count-number">{tasks}</span> tasks
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
