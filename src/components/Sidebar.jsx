import React from 'react';
import './Sidebar.css';

function Sidebar({ onHomeClick, onShowsClick, onMoviesClick, onTrendingClick, onMyListClick, onSearchClick, showToast }) {
    return (
        <div className="sidebar">
            <div className="sidebar__icons">
                {/* Search */}
                <div className="sidebar__icon" onClick={onSearchClick}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </div>
                {/* Home */}
                <div className="sidebar__icon sidebar__icon--active" onClick={onHomeClick}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                </div>
                {/* TV / Shows */}
                <div className="sidebar__icon" onClick={onShowsClick}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect><polyline points="17 2 12 7 7 2"></polyline></svg>
                </div>
                {/* Plus / My List */}
                <div className="sidebar__icon" onClick={onMyListClick}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                </div>
                {/* Trending / Arrow */}
                <div className="sidebar__icon" onClick={onTrendingClick}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 21l2-2 2 2"></path><path d="M12 3v16"></path><path d="M5 11l7-7 7 7"></path></svg>
                </div>
            </div>
            <div className="sidebar__bottom">
                {/* Profile Manage */}
                <div className="sidebar__icon" onClick={() => showToast("Manage profiles feature coming soon!")}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;
