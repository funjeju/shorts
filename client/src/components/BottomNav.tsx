import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const BottomNav: React.FC = () => {
    const location = useLocation();

    const navItems = [
        { path: '/', icon: '🏠', label: '피드' },
        { path: '/contests', icon: '🏆', label: '콘테스트' },
        { path: '/results', icon: '📊', label: '결과' },
        { path: '/profile', icon: '👤', label: '프로필' },
    ];

    return (
        <nav className="bottom-nav">
            <div className="bottom-nav-content">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span>{item.label}</span>
                    </Link>
                ))}
            </div>
        </nav>
    );
};

export default BottomNav;
